---
title: Registry
description: Official ARC service catalog structure, metadata validation and release/ref policy.
---

import { Aside, Badge } from '@astrojs/starlight/components';

<Badge text="Catalog source of truth" variant="success" />

The Registry is a catalog consumed by Core Forge. It stores service IDs, repository URLs, selected Git refs and mirrored ARC metadata. It does not install or supervise services.

## Entry structure

Schema version 1 uses a `services` map keyed by each repository's `[tool.arc.service].id`. Each entry declares:

| Field | Purpose |
|---|---|
| Service ID | Stable catalog key; must match the service package metadata. |
| Repository | HTTPS GitHub repository under the ARC-V2-AI organization. |
| `ref` | Branch, tag or commit to resolve. |
| Metadata | Module, display name, description, restart/health policy, ARC dependencies and system dependencies. |

## How Forge uses the Registry

1. Fetch the catalog entry.
2. Validate repository ownership and service ID.
3. Compare mirrored metadata with the source `pyproject.toml`.
4. Resolve ARC-service dependencies recursively.
5. Plan installation dependency-first and ask for approval.
6. Record the resolved source commit in `~/arc/arc.lock`.

The lock file makes the installed source revision auditable. It does not replace package versioning or release verification.

## Release refs

<Aside type="tip" title="Prefer immutable release tags">
  Point stable Registry entries at published release tags rather than a moving branch. Update the catalog only after the corresponding release exists and has been verified.
</Aside>

Use branch refs while actively developing a service. Before a stable deployment, switch the Registry entry to the intended release and verify the resolved commit.

## Schemas and source

- [Registry repository](https://github.com/ARC-V2-AI/registry)
- [JSON Schema directory](https://github.com/ARC-V2-AI/registry/tree/main/schemas)
- [Core Forge implementation](https://github.com/ARC-V2-AI/core/tree/main/src/arc/forge)
