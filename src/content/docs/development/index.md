---
title: Development
description: Repository ownership, CI, contracts and release coordination.
---

## Repository ownership

| Repository | Responsibility |
|---|---|
| `core` | Boot, Forge, Pulse, CLI, config and ARC Code |
| `service-runner` | Service contract, context, runner and lifecycle IPC |
| `inference-runtime` | Model API, multimodal processing, events and resources |
| `inference-client` | SDK, Agent, tools, sessions, files, sandbox and Memory integration |
| `memory` | Persistent memory library and HTTP service |
| `registry` | Official service catalog and JSON schemas |
| `installer` | Linux bootstrap and Core setup handoff |
| `util` | Lightweight shared helpers |
| `ARC-V2-Docs` | Astro/Starlight documentation |
| `ARC-V2-AI.github.io` | Project overview website |
| `.github` | Organization templates, policy and service authoring guide |

## Checks

Follow each repository's CI exactly. Python projects generally run tests and build distributions; Core/Runtime/Client/Memory use pytest suites, Service Runner currently uses unittest discovery. Docs site:

```bash
npm ci
npm run build
```

## Contracts

- Runtime owns HTTP/OpenAPI and event contracts; Client consumes them.
- Service Runner owns service API/status/result types; Core and managed services consume them.
- Registry metadata must match service repository `pyproject.toml`.
- Core release is coupled to the Service Runner tag it expects.
- Client owns durable Agent/session state; Runtime contexts are process-local; Memory owns long-term records.

Add contract tests for changed interfaces and preserve existing public behavior where possible.

## Release coordination

1. Implement changes and run tests in a PR.
2. Bump package version when publishing a release.
3. Merge to the primary branch and verify the release workflow's `vX.Y.Z` tag/artifacts.
4. For Registry services, update the Registry ref only after the release tag exists.
5. For Core/Runner, publish the Runner version expected by Core before releasing Core against it.
6. For Runtime service updates, update Registry ref and run `arc update` after stopping Core.

Do not move an existing release tag. Confirm package version, tag commit and artifact refer to the same revision.

## Docs standard

Use guides for task steps, reference pages for APIs/flags/config, architecture pages for boundaries, and operation pages for maintenance. Mark planned features as planned and document platform/hardware constraints explicitly.
