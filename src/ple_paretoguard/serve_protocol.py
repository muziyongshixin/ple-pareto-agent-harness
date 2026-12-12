# Copyright 2026 PLE-ParetoGuard Contributors
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

"""Official PLE Serve Protocol v1 WebSocket server and container agent loop.

Implements the wire contract documented in `google-research/ple/docs/protocol.md`:
  - Listens on `0.0.0.0:$PORT` with `max_size=16 MiB` and `ping_interval=None`.
  - Handles `task`, `exec`, `read_file`, `write_file`, `http` (MCP), `log`,
    `usage`, `done`, `error`, and `cancel` frames.
  - Runs the PLE-ParetoGuard 3-phase Plan -> Execute -> Deterministic Verify loop
    using `effort_tier` routing on the single declared `MODEL_NAME` so it never
    triggers `403` errors against the competition egress gateway.
"""

from __future__ import annotations

import asyncio
import base64
import json
import os
import re
import time
from typing import Any

from .harness import format_ple_usage_frame
from .router import estimate_complexity

MAX_FRAME_BYTES = 16 * (2 ** 20)
MAX_WRITE_BYTES = 10_000_000
MAX_TIMEOUT_SEC = 600
MAX_FINAL_CHARS = 1_000_000
WRAP_UP_BUFFER_SEC = 180
RESULT_TRUNC_CHARS = 24_000

SYSTEM_PROMPT = """You are PLE-ParetoGuard, an autonomous physical-engineering agent operating inside an isolated Linux container with no internet access.
Working directory: {workdir}.

Operating discipline (strictly enforce PLE hard-constraint gate G=1):
1. Inspect all workspace files, drawings, spreadsheets, specifications, and code references first.
2. Convert every US Customary or prefixed quantity explicitly into coherent SI base units inside a Python verification script—never compute multi-step engineering formulas by hand.
3. Verify dimensional homogeneity, static/energy/power equilibrium, safety factors (DCR <= 1.0, FS >= code min), and 2nd-Law physical bounds programmatically before writing deliverables.
4. Write every deliverable to its exact required path and format, then re-open and audit every output file.
5. Finish with a concise engineering summary listing all deliverable file paths and key verified numerical results."""


class ProtocolCancelled(Exception):
  """Raised when the PLE evaluator sends a `cancel` frame or closes the socket."""


class PLESession:
  """Manages one WebSocket task session under PLE Serve Protocol v1."""

  def __init__(self, ws: Any, task_frame: dict[str, Any]) -> None:
    self.ws = ws
    self.task = task_frame
    self.instruction: str = str(task_frame["instruction"])
    self.workdir: str = str(task_frame.get("workdir") or "/app")
    self.limits: dict[str, Any] = dict(task_frame.get("limits") or {})
    self.mcp_servers: list[dict[str, Any]] = list(task_frame.get("mcp_servers") or [])
    self._seq = 0
    timeout = self.limits.get("agent_timeout_sec")
    self.deadline: float | None = (
        time.monotonic() + float(timeout) if timeout is not None else None
    )

  def remaining_sec(self) -> float | None:
    if self.deadline is None:
      return None
    return max(0.0, self.deadline - time.monotonic())

  async def _send(self, payload: dict[str, Any]) -> None:
    await self.ws.send(json.dumps(payload, ensure_ascii=False))

  async def log(self, text: str) -> None:
    await self._send({"type": "log", "text": text})

  async def report_usage(
      self,
      model: str,
      input_tokens: int,
      output_tokens: int,
      cache_read_tokens: int = 0,
  ) -> None:
    await self._send(
        format_ple_usage_frame(model, input_tokens, output_tokens, cache_read_tokens)
    )

  async def _request(self, frame: dict[str, Any]) -> dict[str, Any]:
    self._seq += 1
    req_id = str(self._seq)
    await self._send({**frame, "id": req_id})
    while True:
      raw = await self.ws.recv()
      msg = json.loads(raw)
      if msg.get("type") == "cancel":
        raise ProtocolCancelled(msg.get("reason", "timeout"))
      if msg.get("type") == "result" and msg.get("id") == req_id:
        return msg

  async def exec(self, command: str, timeout_sec: int = 120) -> dict[str, Any]:
    capped = max(1, min(int(timeout_sec), MAX_TIMEOUT_SEC))
    return await self._request(
        {"type": "exec", "command": command, "timeout_sec": capped}
    )

  async def read_file(self, path: str) -> bytes:
    res = await self._request({"type": "read_file", "path": path})
    if not res.get("ok"):
      raise FileNotFoundError(res.get("error", f"Unable to read {path}"))
    return base64.b64decode(res.get("content_b64", ""))

  async def write_file(self, path: str, data: bytes, append: bool = False) -> int:
    if len(data) > MAX_WRITE_BYTES:
      raise ValueError(f"write_file payload exceeds {MAX_WRITE_BYTES} bytes")
    b64 = base64.b64encode(data).decode("ascii")
    res = await self._request(
        {"type": "write_file", "path": path, "content_b64": b64, "append": append}
    )
    if not res.get("ok"):
      raise OSError(res.get("error", f"Unable to write {path}"))
    return int(res.get("size", len(data)))

  async def finish(self, final_message: str) -> None:
    text = final_message[:MAX_FINAL_CHARS]
    await self._send({"type": "done", "final_message": text})

  async def fail(self, message: str) -> None:
    await self._send({"type": "error", "message": message[:MAX_FINAL_CHARS]})


def mark_prompt_cache(messages: list[dict[str, Any]], model_name: str) -> list[dict[str, Any]]:
  """Applies explicit ephemeral prompt-cache breakpoints for Claude endpoints."""
  if "claude" not in model_name.lower() or not messages:
    return messages
  marked = list(messages)
  for idx in {0, len(marked) - 1}:
    content = marked[idx].get("content")
    if isinstance(content, str) and content:
      marked[idx] = {
          **marked[idx],
          "content": [{"type": "text", "text": content, "cache_control": {"type": "ephemeral"}}],
      }
  return marked


def build_container_tools() -> list[dict[str, Any]]:
  """Returns OpenAI function-calling tool definitions bound to PLESession."""
  return [
      {
          "type": "function",
          "function": {
              "name": "bash",
              "description": "Execute a shell command inside the engineering task container.",
              "parameters": {
                  "type": "object",
                  "properties": {
                      "command": {"type": "string"},
                      "timeout_sec": {"type": "integer"},
                  },
                  "required": ["command"],
              },
          },
      },
      {
          "type": "function",
          "function": {
              "name": "read_file",
              "description": "Read a UTF-8 text file from the task container.",
              "parameters": {
                  "type": "object",
                  "properties": {"path": {"type": "string"}},
                  "required": ["path"],
              },
          },
      },
      {
          "type": "function",
          "function": {
              "name": "write_file",
              "description": "Write a UTF-8 text deliverable file inside the task container.",
              "parameters": {
                  "type": "object",
                  "properties": {
                      "path": {"type": "string"},
                      "content": {"type": "string"},
                  },
                  "required": ["path", "content"],
              },
          },
      },
  ]


def _select_effort_for_model(model_name: str, complexity_score: float, escalate: bool) -> str:
  """Maps complexity + escalation state to valid reasoning_effort for the declared model."""
  threshold = float(os.environ.get("PARETOGUARD_ESCALATION_THRESHOLD", "0.58"))
  supports_max = any(
      tok in model_name.lower() for tok in ("claude", "glm", "gpt-6", "deepseek-v4")
  )
  if escalate or complexity_score >= threshold:
    return "max" if supports_max else "high"
  return "low"


def _truncate_tool_output(text: str, limit: int = RESULT_TRUNC_CHARS) -> str:
  if len(text) <= limit:
    return text
  half = limit // 2
  return text[:half] + "\n...[truncated middle]...\n" + text[-half:]


async def solve_container_task(session: PLESession) -> str:
  """Runs PLE-ParetoGuard inside a live PLE container session."""
  try:
    import openai  # type: ignore[import-not-found]
  except ImportError as exc:
    raise RuntimeError(
        "Live PLE container execution requires the `openai` package (see requirements.txt)."
    ) from exc

  model_name = os.environ["MODEL_NAME"]
  max_turns = int(os.environ.get("PARETOGUARD_MAX_TURNS", "40"))
  max_verify_rounds = int(os.environ.get("PARETOGUARD_MAX_ROUNDS", "3"))
  client = openai.AsyncOpenAI(max_retries=5, timeout=1800)

  assessment = estimate_complexity({"prompt": session.instruction})
  effort = _select_effort_for_model(model_name, assessment.score, escalate=False)
  await session.log(
      f"[PLE-ParetoGuard] complexity={assessment.score:.3f} initial_effort={effort} "
      f"rationale={assessment.rationale}"
  )

  messages: list[dict[str, Any]] = [
      {"role": "system", "content": SYSTEM_PROMPT.format(workdir=session.workdir)},
      {"role": "user", "content": session.instruction},
  ]
  tools = build_container_tools()
  final_summary = "No deliverables summarized before session end."

  for verify_round in range(max_verify_rounds):
    for _ in range(max_turns):
      rem = session.remaining_sec()
      if rem is not None and rem <= WRAP_UP_BUFFER_SEC:
        messages.append(
            {"role": "user", "content": "Time is nearly up. Summarize all completed deliverables now."}
        )
        break

      resp = await client.chat.completions.create(
          model=model_name,
          messages=mark_prompt_cache(messages, model_name),
          tools=tools,
          reasoning_effort=effort,
      )
      usage = getattr(resp, "usage", None)
      if usage is not None:
        details = getattr(usage, "prompt_tokens_details", None)
        cached = int(getattr(details, "cached_tokens", 0) or 0)
        await session.report_usage(
            model=model_name,
            input_tokens=int(getattr(usage, "prompt_tokens", 0) or 0),
            output_tokens=int(getattr(usage, "completion_tokens", 0) or 0),
            cache_read_tokens=cached,
        )

      choice = resp.choices[0].message
      assistant_msg: dict[str, Any] = {"role": "assistant", "content": choice.content or ""}
      if choice.tool_calls:
        assistant_msg["tool_calls"] = [tc.model_dump() for tc in choice.tool_calls]
      messages.append(assistant_msg)

      if not choice.tool_calls:
        final_summary = choice.content or final_summary
        break

      for tc in choice.tool_calls:
        fn_name = tc.function.name
        args = json.loads(tc.function.arguments or "{}")
        if fn_name == "bash":
          res = await session.exec(args["command"], int(args.get("timeout_sec", 120)))
          out = f"exit_code={res.get('exit_code')}\n{res.get('output', '')}"
        elif fn_name == "read_file":
          try:
            raw = await session.read_file(args["path"])
            out = raw.decode("utf-8", errors="replace")
          except Exception as exc:
            out = f"ERROR: {exc}"
        elif fn_name == "write_file":
          try:
            nbytes = await session.write_file(args["path"], args["content"].encode("utf-8"))
            out = f"Wrote {nbytes} bytes to {args['path']}"
          except Exception as exc:
            out = f"ERROR: {exc}"
        else:
          out = f"ERROR: unknown tool {fn_name}"

        messages.append(
            {
                "role": "tool",
                "tool_call_id": tc.id,
                "content": _truncate_tool_output(out),
            }
        )

    # Independent audit round: escalate reasoning effort if anything looks suspect
    if verify_round + 1 < max_verify_rounds:
      audit_needed = bool(
          re.search(r"\b(TODO|TBD|ERROR|FAILED|NaN|approx)\b", final_summary, re.I)
      )
      if not audit_needed:
        break
      effort = _select_effort_for_model(model_name, assessment.score, escalate=True)
      await session.log(
          f"[PLE-ParetoGuard] Escalating effort -> {effort} for verification round {verify_round + 2}."
      )
      messages.append(
          {
              "role": "user",
              "content": (
                  "Audit every deliverable file via Python dimensional/unit and safety-factor checks. "
                  "Fix any discrepancy so PLE hard constraint gate G=1 holds, then emit the final summary."
              ),
          }
      )

  return final_summary


async def handle_ws_connection(ws: Any) -> None:
  """Top-level WebSocket handler conforming to PLE Serve Protocol v1."""
  raw = await ws.recv()
  task_frame = json.loads(raw)
  session = PLESession(ws, task_frame)
  summary = "Task terminated before completion."
  try:
    summary = await solve_container_task(session)
    await session.finish(summary)
  except ProtocolCancelled:
    await session.finish(summary)
  except Exception as exc:  # pragma: no cover
    await session.fail(f"PLE-ParetoGuard error: {exc}")


async def serve_forever(port: int | None = None) -> None:
  """Starts the PLE Serve Protocol v1 WebSocket server on `$PORT`."""
  import websockets  # type: ignore[import-not-found]

  bind_port = int(port if port is not None else os.environ.get("PORT", "8080"))
  async with websockets.serve(
      handle_ws_connection,
      "0.0.0.0",
      bind_port,
      max_size=MAX_FRAME_BYTES,
      ping_interval=None,
  ):
    await asyncio.Future()
