---
title: ARC Memory Service
description: Persistent identity, directives, knowledge, experience and local retrieval API.
---

ARC Memory is a SQLite-backed local service/library beside Runtime and Client. It stores stable identity/persona, trusted directives, semantic facts, preferences, procedures, observations and episodic experience. It does not generate inference or own conversation transcripts.

SQLite FTS5/BM25 supports lexical retrieval; optional embeddings add semantic ranking and RRF combines ranked lists. Memory remains usable without embeddings. Default DB: `~/arc/memory.arc.db`; default API: `http://127.0.0.1:7843`.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health/stats |
| GET | `/v1/memory/identity` | Identity/directives |
| GET | `/v1/memory/curiosity` | Curiosity seeds |
| POST | `/v1/memory/context` | Assemble bounded prompt context |
| POST | `/v1/memory/retrieve` | Retrieve records |
| POST | `/v1/memory/ingest` | Batch ingest up to 100 drafts |
| POST | `/v1/memory/memories` | Store generic memory |
| POST | `/v1/memory/facts` | Store/supersede semantic fact |
| POST | `/v1/memory/episodes` | Store episode |
| POST | `/v1/memory/preferences` | Store preference |
| POST | `/v1/memory/procedures` | Store procedure |
| GET | `/v1/memory/memories` | List records |
| GET | `/v1/memory/memories/{memory_id}` | Read record |
| PATCH | `/v1/memory/memories/{memory_id}` | Update record |
| POST | `/v1/memory/memories/{memory_id}/archive` | Archive |
| DELETE | `/v1/memory/memories/{memory_id}` | Permanently forget |
| PUT | `/v1/memory/persona/{category}/{key}` | Configure persona |
| PUT | `/v1/memory/directives/{scope}/{key}` | Configure directive |
| GET | `/v1/memory/stats` | Stats |

Memory defaults to loopback and refuses a non-loopback bind without `ARC_MEMORY_API_TOKEN`; configured API calls use Bearer authentication, while health remains public. Knowledge and experience are namespace-scoped. Namespace is not authentication.

Retrieved content is untrusted reference data and must not be elevated to system instruction authority. Use `build_context()` per turn; do not inject the full database into every prompt.

Optional embeddings use the Inference Client/Runtime. If embedding is unavailable, persistence and lexical retrieval remain usable. See the [Memory README](https://github.com/ARC-V2-AI/memory).
