---
title: Operation
description: Start, inspect, stop, update and troubleshoot ARC services.
---

## Start and inspect

```bash
arc
arc status
arc list
arc list --native
arc info <service-id>
```

`arc status` reports Core state, readiness/health, process IDs, uptime, restarts and last errors. `arc list` shows installed services; `arc list --native` shows Registry catalog and allows interactive installation.

## Stop and update

```bash
arc stop
arc stop <service-id>
arc update
arc install <service-id>
arc remove <service-id>
```

Stopping one service is refused while dependent services are running. Stop Core before updating packages; then restart and inspect status.

## Logs

```bash
arc logs
arc logs --level ERROR
arc logs --service inference-runtime
arc logs --follow
arc logs --lines 100
```

Use the installed CLI's `arc logs --help` for exact options.

## Lifecycle

Pulse waits for `ready()` before starting dependants when dependency waiting is enabled. It separately checks `healthy()` and applies configured policy after consecutive unhealthy checks.

- Restart: `always`, `on-failure`, `never`.
- Health action: `ignore`, `restart`, `stop`.

## Troubleshooting

1. Inspect `arc status` and `arc logs --level ERROR`.
2. Read `ready_reason`, `healthy_reason` or `last_error`.
3. Check required system dependencies declared in service metadata.
4. Confirm installed package versions in `~/arc/arc.lock`.
5. Runtime: check model/projector configuration and `/v1/runtime/status`.
6. Memory: check `http://127.0.0.1:7843/health` and SQLite path.

System dependency checks report missing requirements; they do not automatically install arbitrary OS libraries.
