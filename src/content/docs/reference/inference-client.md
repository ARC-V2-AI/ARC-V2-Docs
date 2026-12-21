---
title: Inference Client SDK
description: Python SDK for chat, Agents, tools, sessions, files, Memory and Runtime contexts.
---

The Client provides stateless chat/completion, streaming, token/context inspection, sync/async Agents, tools, persistent local sessions, Notes, file ingestion, validated Python tool programs, sandbox/process helpers, embeddings, speech synthesis and Runtime events.

## Quick start

```python
from arc_v2_inference_client import InferenceClient

with InferenceClient("http://127.0.0.1:7842") as client:
    response = client.chat.create(
        [{"role": "system", "content": "Be concise."},
         {"role": "user", "content": "Explain ARC V2."}],
        stream=False,
        max_output_tokens=256,
        context_limit=4096,
        context_overflow="reject",
    )
    print(response.text)
```

Install: `uv add git+https://github.com/ARC-V2-AI/inference-client.git`.

## Agent and Memory

```python
from arc_v2_inference_client import InferenceClient, tool

@tool
def add(a: int, b: int) -> int:
    """Add two integers."""
    return a + b

with InferenceClient() as client:
    agent = client.agent(instructions="Use tools when helpful.", tools=[add], memory=True)
    result = agent.run("What is 12 + 30?")
    print(result.text)
```

Memory is a separate ARC Memory service; Notes are temporary task state. Retrieved memory is reference data, not privileged instructions.

## Durable sessions and retained contexts

The SDK stores the Agent transcript locally (default SQLite `~/.arc/sessions.sqlite3`, configurable by `ARC_SESSION_DB_PATH`). Runtime contexts are optional inference accelerators; the Client remains transcript owner and rehydrates after Runtime restart/expiry.

## Files and tool execution

The file API detects content and routes supported formats to Runtime processors. Runtime validates generated Python tool programs, but Client/Agent executes registered tools and must enforce actual argument checks, permissions, timeouts and sandbox restrictions.

See [SDK README](https://github.com/ARC-V2-AI/inference-client), [Agent API](https://github.com/ARC-V2-AI/inference-client/blob/main/docs/AGENT_API.md), and [context/events](https://github.com/ARC-V2-AI/inference-client/blob/main/docs/CONTEXTS_AND_EVENTS.md).
