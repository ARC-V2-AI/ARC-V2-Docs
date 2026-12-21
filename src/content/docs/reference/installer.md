---
title: Installer Reference
description: ARCI bootstrap behavior, installation modes, options, trust boundary and Registry handoff.
---

import { Aside, Badge, Steps } from '@astrojs/starlight/components';

<Badge text="Linux installer" variant="note" />

ARCI bootstraps ARC Core and then delegates optional service discovery to Core's Registry-backed Forge. It does not maintain a second service catalog and does not download model weights.

## Installation modes

| Mode | Behavior |
|---|---|
| User / Production | Installs ARC Core as a uv tool. |
| Development | Clones Core into the current working directory and installs its development dependencies. |

## Options

| Option | Purpose |
|---|---|
| `--development` | Select development checkout mode. |
| `--automatic-deps` | Install missing supported system prerequisites. May require administrator privileges. |
| `--yes` | Skip interactive confirmations. |
| `--no-color` | Disable terminal colors. |
| `--help` | Display installer options. |

Automatic prerequisite handling supports `apt-get`, `dnf`, `pacman` and `zypper`.

## Inspectable bootstrap

<Steps>
  1. Download the shell bootstrap.
  2. Review it locally.
  3. Execute it only after inspection.
</Steps>

```bash
curl -fsSLo install.sh https://raw.githubusercontent.com/ARC-V2-AI/installer/main/install.sh
less install.sh
bash install.sh
```

The bootstrap downloads the Python installer over HTTPS with TLS 1.2 minimum, retries and a non-empty-file check.

<Aside type="caution" title="Transport protection is not a signature">
  The bootstrap does not currently verify a cryptographic signature or checksum for the downloaded Python installer. Reviewing the script and using a trusted repository revision reduces risk, but it is not equivalent to signed release verification.
</Aside>

## Registry service selection

After installing Core, ARCI opens the official catalog through:

```bash
arc list --native
arc install <service-id>
```

Forge validates the catalog entry against the service's `[tool.arc.service]` metadata, resolves declared ARC-service dependencies, asks before installing missing dependencies and records resolved source commits in `~/arc/arc.lock`.

In a non-interactive terminal, optional service selection is skipped. Install services later with `arc list --native`.

## What ARCI does not do

- It does not download GGUF model weights.
- It does not configure model-specific projector files or inference parameters.
- It does not replace Core's service supervision.
- It does not guarantee that all optional service dependencies are present on every host.

## Related pages

- [Getting started](../getting-started/)
- [Registry](./registry/)
- [Core CLI](./core-cli/)
- [Runtime configuration](../configuration/environment-variables/)
