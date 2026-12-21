---
title: Inference Runtime
description: Local model server, API endpoints, context management, events and multimodal inputs.
---

Default local API: `http://127.0.0.1:7842/v1/`.

The Runtime loads the configured GGUF model, renders model-native prompts, counts tokens, serializes generation, streams text/reasoning/tool calls, enforces context/output budgets, and exposes Runtime resource/event APIs. It supports native image input with a compatible projector, registered audio/video adapters, local STT fallback, video frame extraction, TTS, embeddings and bounded content processing.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/v1` | API root |
| GET | `/v1/runtime/version` | Version |
| POST | `/v1/chat/completions` | OpenAI-compatible chat |
| POST | `/v1/completions` | Completion |
| POST | `/v1/embeddings` | Embeddings |
| POST | `/v1/tokenize` | Tokenization |
| POST | `/v1/context/inspect` | Rendered context inspection |
| POST | `/v1/content/process` | Content processing |
| GET | `/v1/runtime/content/processors` | Processor list |
| GET | `/v1/runtime/capabilities` | Capability metadata |
| GET | `/v1/runtime/status` | Runtime status |
| GET | `/v1/runtime/memory` | Resource status |
| POST | `/v1/runtime/cache/clear` | Clear context/cache state |
| GET | `/v1/models`, `/v1/model` | Model metadata |
| GET | `/v1/runtime/events` | Events |
| GET | `/v1/runtime/events/status` | Event channel status |
| POST | `/v1/runtime/tool-code/validate` | Validate Python tool program |
| POST | `/v1/runtime/contexts` | Create retained context |
| GET/DELETE | `/v1/runtime/contexts/{context_id}` | Inspect/release context |
| POST | `/v1/runtime/contexts/{context_id}/suspend` | Suspend/snapshot |
| POST | `/v1/runtime/contexts/{context_id}/resume` | Restore/rebuild |
| POST | `/v1/audio/transcriptions` | Transcription |
| POST | `/v1/audio/speech` | TTS |
| GET | `/v1/runtime/audio/providers` | Audio provider status |

See the [OpenAPI schema](https://github.com/ARC-V2-AI/inference-runtime/blob/main/openapi.json) for exact request/response definitions.

Retained contexts are opt-in, use client/context correlation headers, and store bounded process-RAM KV snapshots. They do not survive Runtime restart and are not the durable transcript. The Client must archive messages and rehydrate when needed. The current implementation rejects retained-context multimodal requests; use stateless multimodal chat.

Runtime validation is not a shell sandbox: the Client owns tool execution and its permission/resource boundary.

The current package metadata declares NVIDIA CUDA libraries required. See the [Runtime README](https://github.com/ARC-V2-AI/inference-runtime) for configuration and supported deployment details.
