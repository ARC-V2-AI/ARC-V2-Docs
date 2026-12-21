---
title: Core CLI Reference
description: Commands for startup, Registry-backed installation, status, logs, updates and ARC Code.
---

import { Badge, Aside } from '@astrojs/starlight/components';

<Badge text="CLI reference" variant="note" />

## Start and inspect

| Command | Purpose |
|---|---|
| `arc` | Start Core and Pulse. |
| `arc --autofix` | Start with setup/repair behavior. |
| `arc status` | Inspect Core and managed service state. |
| `arc list` | List installed services. |
| `arc list --native` | Browse the Registry catalog and select services. |
| `arc info <service-id>` | Inspect installed service metadata. |

## Install and maintain services

| Command | Purpose |
|---|---|
| `arc install <source-or-id>` | Install a local path, Git source or Registry service ID. |
| `arc update` | Update the locked service set. |
| `arc remove <service-id>` | Remove a service package and its registration. |
| `arc stop` | Shut down Core and wait for Pulse to exit. |
| `arc stop <service-id>` | Stop one service when active dependants do not require it. |

Forge resolves Registry dependencies and asks before installing missing ARC services. In non-interactive use, dependency installation must be explicitly approved; it is not silently accepted.

<Aside type="caution" title="Stop before updating">
  Run `arc stop` before `arc update`. A running service may already have imported the old package code; updating files underneath it does not replace the code in its process.
</Aside>

## Logs

| Command | Purpose |
|---|---|
| `arc logs` | Show recent logs. |
| `arc logs --level ERROR` | Filter by severity. |
| `arc logs --service <service-id>` | Filter to one service. |
| `arc logs --follow` | Follow new entries. |
| `arc logs --lines 100` | Set the output line count. |

Check the installed command's help for optional flags:

```bash
arc --help
arc logs --help
```

## ARC Code

| Command | Purpose |
|---|---|
| `arc code` | Launch ARC Code in the current workspace. |
| `arc code <workspace>` | Launch ARC Code in a selected workspace. |

ARC Code uses the Inference Client Agent layer. Workspace boundaries are security controls, not a guarantee against every model-driven risk. Review the Core README for current execution modes, sandbox, attachment, voice and browser configuration.
