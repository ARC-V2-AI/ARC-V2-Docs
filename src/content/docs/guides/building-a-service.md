---
title: Building an ARC Service
description: Package a service with Runner metadata, readiness/health methods and Registry registration.
---

ARC services are Python packages installed by Forge, supervised by Pulse and executed through Service Runner.

## Package metadata

```toml
[project]
name = "my-arc-service"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["arc-v2-service-runner"]

[tool.uv.sources]
arc-v2-service-runner = { git = "https://github.com/ARC-V2-AI/service-runner.git" }

[tool.arc.service]
id = "my-service"
module = "my_arc_service.service"
name = "My ARC Service"
description = "Example capability"
restart = "on-failure"
health = "restart"
depends = []
system_dependencies = []
```

The Python distribution name and ARC service ID are distinct. `depends` uses ARC service IDs, not Python package names.

## Implement the contract

```python
import asyncio
from arc_service import Service

class MyService(Service):
    def __init__(self) -> None:
        super().__init__(name="My ARC Service", version="0.1.0")
        self._stop = asyncio.Event()
        self._ready = False

    async def run(self) -> None:
        assert self.ctx is not None
        self.ctx.logger.info("Starting %s", self.ctx.service_name)
        self._ready = True
        try:
            while not self._stop.is_set():
                await asyncio.sleep(1)
        finally:
            self.ctx.logger.info("Stopped")

    async def ready(self) -> tuple[bool, str | None]:
        return (True, None) if self._ready else (False, "initializing")

    async def healthy(self) -> tuple[bool, str | None]:
        return True, None

    async def stop(self) -> None:
        self._stop.set()
```

Runner provides `start(ctx)`; service implementations normally implement `run()`, `ready()`, `healthy()` and `stop()`. Use `ctx.logger` and `ctx.env`; keep status checks lightweight.

## Dependency types

- `depends`: other ARC service IDs resolved from Registry and used by Pulse startup ordering.
- `system_dependencies`: OS shared libraries or commands checked by Core.
- `project.dependencies`: Python packages installed by uv.

## Test and register

```bash
uv sync
uv run pytest
uv build
```

Add the service to [Registry](https://github.com/ARC-V2-AI/registry) with repository URL, release ref and mirrored metadata. Forge rejects mismatched IDs or metadata. Prefer release tags for stable catalog entries.

Install and inspect:

```bash
arc list --native
arc install my-service
arc info my-service
arc status
arc logs --service my-service
```

Further references: [Runner](https://github.com/ARC-V2-AI/service-runner), [Core services](https://github.com/ARC-V2-AI/core/blob/main/docs/SERVICES.md), [Registry schemas](https://github.com/ARC-V2-AI/registry/tree/main/schemas).
