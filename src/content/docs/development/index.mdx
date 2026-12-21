---
title: Development
description: Repository ownership, CI expectations, cross-project contracts and release coordination.
---

import { Aside, Badge } from '@astrojs/starlight/components';

<Badge text="Contributor reference" variant="note" />

## Repository map

| Repository | Responsibility |
|---|---|
| [core](https://github.com/ARC-V2-AI/core) | Boot, Forge, Pulse, CLI, configuration and ARC Code. |
| [service-runner](https://github.com/ARC-V2-AI/service-runner) | Service contract, context, runner and lifecycle IPC. |
| [inference-runtime](https://github.com/ARC-V2-AI/inference-runtime) | Model API, multimodal processing, events and resources. |
| [inference-client](https://github.com/ARC-V2-AI/inference-client) | SDK, Agent, tools, sessions, files and Memory integration. |
| [memory](https://github.com/ARC-V2-AI/memory) | Persistent memory library and HTTP service. |
| [registry](https://github.com/ARC-V2-AI/registry) | Official service catalog and JSON schemas. |
| [installer](https://github.com/ARC-V2-AI/installer) | Linux bootstrap and Core setup handoff. |
| [util](https://github.com/ARC-V2-AI/util) | Lightweight shared helpers. |
| [ARC-V2-Docs](https://github.com/ARC-V2-AI/ARC-V2-Docs) | Astro/Starlight documentation site. |
| [ARC-V2-AI.github.io](https://github.com/ARC-V2-AI/ARC-V2-AI.github.io) | Separate project overview website. |

## Validation

Run the checks owned by the repository you change. Typical Python project checks:

```bash
uv sync
uv run pytest
uv build
```

The documentation site uses Node 22 and:

```bash
npm ci
npm run build
```

Do not assume every repository uses the same test runner. Check its CI workflow and README before selecting commands.

## Cross-project contracts

- Runtime owns its HTTP/OpenAPI and event contracts; Client consumes them.
- Service Runner owns service API, context, status and result types; Core and managed services consume them.
- Registry metadata must match the service repository's `pyproject.toml`.
- Core owns service installation and supervision; services own their own configuration.
- Client owns durable Agent/session state; Runtime contexts are process-local inference state; Memory owns long-term records.

## Release sequence

1. Implement changes and validate them in a pull request.
2. Update the package version when publishing a release.
3. Merge to the primary branch and confirm the release tag and build assets point to the intended commit.
4. For Registry services, update the Registry ref only after the release tag exists.
5. For Core/Runner changes, publish the Runner version expected by Core before releasing Core against it.
6. For Runtime service updates, update the Registry ref, stop Core, run `arc update`, then restart and verify the loaded Runtime version.

<Aside type="caution" title="Never move an existing release tag">
  A release tag, package version and uploaded artifact must identify the same source revision. Do not reuse a version tag for different code.
</Aside>

## Documentation standard

Use task-oriented guides for procedures, architecture pages for system boundaries, reference pages for APIs and configuration, and operation pages for maintenance. Mark planned behavior as planned; distinguish verified implementation from examples or future work.
