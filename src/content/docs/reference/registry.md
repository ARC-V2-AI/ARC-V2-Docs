---
title: Registry
description: Official service catalog format, metadata validation and release/ref policy.
---

The Registry is a catalog consumed by Core Forge. It stores service IDs, repository URLs, selected Git refs and mirrored ARC metadata. It does not install or supervise services.

Schema version 1 uses `services` as a map keyed by each repository's `[tool.arc.service].id`. Entries declare an HTTPS ARC-V2-AI GitHub repository, `ref`, and metadata: module, name, description, restart/health policy, ARC dependencies and system dependencies.

Forge validates repository ownership, service ID and metadata against the source `pyproject.toml`. Missing ARC-service dependencies are resolved recursively and installed dependency-first after approval. Resolved source commit SHA is recorded in `~/arc/arc.lock`.

Prefer immutable release tags for stable entries. Current catalog: Runtime pinned to `v0.5.2`; Memory currently tracks `main` until a tagged service release exists.

The Registry currently has both `main` and `master` pointing to the same tree; default is `master`. New consumer URLs and development should use `main` consistently. Retire the duplicate branch only via deliberate repository migration.

See [Registry repo](https://github.com/ARC-V2-AI/registry) and [schemas](https://github.com/ARC-V2-AI/registry/tree/main/schemas).
