---
title: Core CLI Reference
description: Commands for startup, service installation, status, logs, updates and ARC Code.
---

| Command | Purpose |
|---|---|
| `arc` | Start Core/Pulse |
| `arc --autofix` | Start with setup/repair behavior |
| `arc status` | Inspect Core and service state |
| `arc list` | List installed services |
| `arc list --native` | Registry catalog and interactive install selection |
| `arc install <source-or-id>` | Install local path, Git source or Registry ID |
| `arc update` | Update locked services as a set |
| `arc remove <service-id>` | Remove service package and registration |
| `arc info <service-id>` | Inspect installed service metadata |
| `arc stop` | Shutdown Core and wait for Pulse exit |
| `arc stop <service-id>` | Stop one service if no active dependants require it |
| `arc logs` | Show recent logs |
| `arc logs --follow` | Follow logs |
| `arc code` | Launch ARC Code in current workspace |
| `arc code <workspace>` | Launch ARC Code in selected workspace |

Use the installed version's `arc --help` and `arc logs --help` for exact optional flags. Stop Core before `arc update`; service processes may have already imported package code.

Forge asks before installing missing Registry service dependencies. In non-interactive CLI use, dependency installation must be explicitly approved by the caller; it is not silently accepted.

ARC Code is a workspace coding agent using the Inference Client SDK. Consult the Core README for current execution modes, sandbox, attachment, voice, tool strategies and optional browser configuration. Workspace boundaries are security controls, not a guarantee against all model-driven risk.
