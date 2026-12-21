---
title: Getting Started
description: Install ARC Core, select Registry services, configure inference and start the system.
---

## Requirements

Linux is the currently supported Core/installer platform. ARC Core requires Python 3.11+. Install Git and [uv](https://docs.astral.sh/uv/). Inference requires a compatible model file and Runtime build; the current Runtime package metadata declares NVIDIA CUDA libraries as required.

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/ARC-V2-AI/installer/main/install.sh | bash
```

For a more inspectable setup, download and review the script first:

```bash
curl -fsSLo install.sh https://raw.githubusercontent.com/ARC-V2-AI/installer/main/install.sh
less install.sh
bash install.sh
```

ARCI installs Core as a uv tool or creates a development checkout. It then delegates service discovery to Core's Registry-backed Forge.

## Select services

```bash
arc list --native
arc install inference-runtime
arc install memory
```

Forge validates Registry metadata against the service's `[tool.arc.service]` declaration, resolves missing ARC-service dependencies, asks before installing those dependencies, and records resolved source commits in `~/arc/arc.lock`.

## Configure and start

Create `~/arc/.env` and set a model path and Runtime options. Example:

```dotenv
ARC_RUNTIME_MODEL_PATH=/absolute/path/to/model.gguf
ARC_RUNTIME_PORT=7842
ARC_RUNTIME_N_CTX=8192
ARC_RUNTIME_N_GPU_LAYERS=auto
```

Check the [Runtime reference](/reference/inference-runtime/) for the full current configuration and model/projector constraints.

```bash
arc --autofix
arc status
arc list
arc logs --level ERROR
```

Default local APIs: Runtime `http://127.0.0.1:7842/v1/`, Memory `http://127.0.0.1:7843`.

## Update and stop

```bash
arc stop
arc update
arc
```

Stop Core before updating service packages so managed processes do not keep already-imported code active.

## Further reading

- [Architecture](/architecture/)
- [Environment variables](/configuration/environment-variables/)
- [Operation](/operation/)
- [Building a service](/guides/building-a-service/)
