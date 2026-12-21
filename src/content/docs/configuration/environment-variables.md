---
title: Environment Variables
description: Core configuration precedence and settings owned by Runtime and Memory.
---

Core reads OS environment variables and `~/arc/.env`. The loader uses `override=False`: OS values take precedence, the file fills missing values, and constants provide defaults.

## Core

| Variable | Default | Purpose |
|---|---|---|
| `ARC_DIR` | `~/arc` | Installation/state root |
| `SERVICE_RUNTIME_DIR` | `~/arc/runtime` | Managed service Python environment |
| `SERVICE_LOCK` | `~/arc/arc.lock` | Resolved installation state |
| `SERVICE_CONFIG` | `~/arc/services.arc.yaml` | Service configuration for Pulse |
| `WAIT_ON_DEPENDENCIES` | `1` | Wait for required dependencies to be ready |
| `MAX_UNHEALTHY_SERVICE_CHECKS` | `3` | Health failure threshold |
| `STRICT_ERRORS` | `1` | Strict lifecycle error behavior |
| `LOG_LEVEL` | `INFO` | Logging verbosity |
| `LOG_FILE` | `~/arc/arc.log` | Core log path |
| `LOG_CONSOLE` | `1` | Console logging |
| `LOG_JSON` | `0` | JSON logging |
| `LOG_ROTATE` | `1` | Log rotation |
| `LOG_MAX_BYTES` | `10485760` | Maximum log file size |
| `LOG_BACKUP_COUNT` | `2` | Rotated log count |

Full source-owned reference: [Core CONSTANTS.md](https://github.com/ARC-V2-AI/core/blob/main/docs/CONSTANTS.md).

## Runtime

Common Runtime settings: `ARC_RUNTIME_MODEL_PATH`, `ARC_RUNTIME_PORT` (7842), `ARC_RUNTIME_N_CTX`, `ARC_RUNTIME_N_GPU_LAYERS`, `ARC_RUNTIME_N_BATCH`, `ARC_RUNTIME_N_THREADS`, `ARC_RUNTIME_MMPROJ_PATH`, audio language/provider, media limits, output budgets and retained context snapshot limits.

The Runtime owns model settings; Core does not. Consult [Runtime README](https://github.com/ARC-V2-AI/inference-runtime#configuration) for complete current options. The published package currently declares NVIDIA CUDA libraries as required; this page does not claim CPU-only or other accelerator support.

## Memory

| Variable | Default | Purpose |
|---|---|---|
| `ARC_MEMORY_HOST` | `127.0.0.1` | HTTP bind address |
| `ARC_MEMORY_PORT` | `7843` | HTTP port |
| `ARC_MEMORY_DB_PATH` | `~/arc/memory.arc.db` | SQLite storage |
| `ARC_MEMORY_NAMESPACE` | `default` | Default namespace |
| `ARC_MEMORY_API_TOKEN` | unset | Required when binding off loopback |
| `ARC_MEMORY_EMBEDDINGS_ENABLED` | `0` | Optional Runtime embeddings |
| `ARC_MEMORY_INFERENCE_URL` | `http://127.0.0.1:7842` | Embedding Runtime URL |
| `ARC_MEMORY_EMBEDDING_MODEL` | `arc-runtime-embedding` | Embedding space identifier |
| `ARC_MEMORY_LOG_LEVEL` | `info` | Uvicorn log level |

Memory refuses non-loopback binding without a token. See the [Memory service docs](https://github.com/ARC-V2-AI/memory#arc-managed-memory-service).

Keep secrets out of Git and do not expose local service ports to untrusted networks.
