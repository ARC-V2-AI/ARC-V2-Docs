---
title: Architecture
description: Component responsibilities and service flow across ARC V2.
---

ARC V2 is a local-first, Linux-native, service-oriented system. Repositories are separated by responsibility and connected through package, service, HTTP and IPC contracts.

```mermaid
flowchart TD
    Installer[ARCI Installer] --> Core[ARC Core]
    Registry[Official Registry] --> Forge[Forge / installation]
    Core --> Forge
    Core --> Pulse[Pulse / supervision]
    Forge --> RuntimeEnv[Service runtime environment]
    Pulse --> Runner[Service Runner processes]
    Runner --> Inference[Inference Runtime]
    Runner --> Memory[ARC Memory]
    Client[Inference Client / Agent] --> Inference
    Client --> Memory
    Util[ARC-V2-Util] -. helpers .-> Core
    Util -. helpers .-> Runtime
```

| Component | Responsibility |
|---|---|
| ARCI Installer | Initial Core setup, prerequisite checks and bootstrap handoff |
| Registry | Service IDs, repository refs and declared metadata |
| Forge (Core) | Source resolution, metadata validation, package install, service config and lock |
| Pulse (Core) | Startup order, readiness, health, restart/stop and shutdown |
| Service Runner | Service API/context, process execution and status/result IPC |
| Inference Runtime | Model load, prompt rendering, generation, OpenAI-compatible API, multimodal and Runtime events |
| Inference Client | SDK transport, Agent orchestration, tool execution, sessions, files and sandbox abstractions |
| ARC Memory | Persistent identity/directives, scoped facts/episodes, retrieval and context assembly |
| Util | Small reusable constants, errors and retry helpers |

**Forge** answers what is installed. **Pulse** answers what should be running and whether it is healthy. **Service Runner** defines how an individual service executes. A service implements the actual capability.

Python package dependencies are resolved by uv; ARC-service dependencies are declared through `depends` and control install planning/startup order; system dependencies declare OS libraries/commands and are checked separately.

The Client owns durable Agent/session state. Runtime retained contexts and KV snapshots are bounded process-local inference accelerators, not transcript storage. Memory is a separate persistent database/service and does not generate inference.

Each managed service is a separate process, helping contain process failures but not guaranteeing host, hardware or shared-resource fault isolation.

Repositories: [Core](https://github.com/ARC-V2-AI/core), [Runner](https://github.com/ARC-V2-AI/service-runner), [Runtime](https://github.com/ARC-V2-AI/inference-runtime), [Client](https://github.com/ARC-V2-AI/inference-client), [Memory](https://github.com/ARC-V2-AI/memory), [Registry](https://github.com/ARC-V2-AI/registry), [Installer](https://github.com/ARC-V2-AI/installer), [Util](https://github.com/ARC-V2-AI/util).
