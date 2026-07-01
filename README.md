# Leadership Pulse

> AI-powered leadership assistant that collects signals from workplace tools and generates leadership insights, daily digests, and meeting agendas.

---

## Overview

Leadership Pulse connects to your engineering organisation's tools (Slack, Jira, GitHub, Google Calendar, Google Drive), extracts meaningful signals, and uses an LLM (Anthropic Claude or OpenAI GPT-4o) to produce:

- **Daily Digest** — what happened in the last 24 hours: risks, blockers, decisions, achievements.
- **Weekly Leadership Agenda** — synthesised topics for your Monday staff meeting, prioritised by impact.

The system is designed for **multiple isolated organisations (workspaces)** — each with its own credentials, integrations, LLM provider, and storage.

---

## Tech Stack

| Concern | Choice | Reason |
|---------|--------|--------|
| Runtime | Node.js 20+ | Stable LTS, ESM support |
| Language | TypeScript 5 (strict) | Compile-time safety across a large codebase |
| Package manager | pnpm | Fast, disk-efficient, lockfile integrity |
| LLM | Anthropic / OpenAI | Abstracted behind a common interface — swap per workspace |
| Storage (v1) | Filesystem JSON | Zero infra for initial deployment |
| Env validation | Zod | Fail-fast at startup with typed env object |
| Linting | ESLint + typescript-eslint | Typed rules catch async mistakes, unused vars, etc. |
| Formatting | Prettier | Consistent style, no debates |

---

## Project Structure

```
leadership-pulse/
├── src/
│   ├── collectors/          # Data ingestion from external tools
│   │   ├── base/            # ICollector interface
│   │   ├── slack/
│   │   ├── jira/
│   │   ├── github/
│   │   ├── google-calendar/
│   │   └── google-drive/
│   │
│   ├── processors/          # Signal enrichment (LLM-powered)
│   │   ├── base/            # IProcessor interface
│   │   ├── signal.processor.ts
│   │   ├── risk.processor.ts
│   │   ├── decision.processor.ts
│   │   ├── blocker.processor.ts
│   │   └── leadership-topic.processor.ts
│   │
│   ├── llm/                 # Provider-agnostic LLM layer
│   │   ├── base/            # ILLMProvider interface
│   │   ├── anthropic/
│   │   ├── openai/
│   │   └── llm.factory.ts
│   │
│   ├── storage/             # Persistence abstractions
│   │   ├── base/            # IStorage + IVectorStorage interfaces
│   │   ├── file/            # Filesystem implementation
│   │   └── storage.factory.ts
│   │
│   ├── jobs/                # Scheduled pipeline orchestration
│   │   ├── base/            # IJob interface
│   │   ├── daily-digest.job.ts
│   │   └── weekly-agenda.job.ts
│   │
│   ├── config/              # Environment + workspace config
│   │   ├── env.ts           # Zod-validated env object
│   │   └── config.loader.ts # Multi-workspace registry
│   │
│   ├── shared/              # Canonical types + utilities
│   │   ├── types/
│   │   │   ├── common.types.ts
│   │   │   ├── signal.types.ts
│   │   │   └── workspace.types.ts
│   │   ├── logger.ts
│   │   └── errors.ts
│   │
│   └── index.ts             # Application entry point
│
├── workspaces/              # Per-org configuration (gitignore secrets)
│   ├── quizlet/config.ts
│   └── scv/config.ts
│
├── .env.example             # All required env vars documented
├── tsconfig.json            # Strict TypeScript (src/ only)
├── tsconfig.workspaces.json # Includes workspaces/ for type-checking
├── eslint.config.cjs
└── .prettierrc
```

---

## Architecture Decisions

### Collector → Processor → Job pipeline

Every integration produces a normalised `Signal` object. Processors enrich signals using LLM calls (adding category, severity, summary). Jobs orchestrate the pipeline on a schedule and persist the final `DailyDigest` / `WeeklyAgenda` to storage.

**Benefit:** Adding a new integration (e.g. Notion) requires only a new `Collector` class — no changes to processors, jobs, or LLM prompts.

### Provider-agnostic LLM layer

The `ILLMProvider` interface exposes two methods: `complete()` and `prompt()`. Neither processors nor jobs import `@anthropic-ai/sdk` or `openai` directly. The `LLMFactory` reads the workspace config and returns the right implementation.

**Benefit:** Swap Anthropic for OpenAI per workspace via a single config line.

### Multi-workspace registry

Each workspace is a TypeScript file under `workspaces/<id>/config.ts` that calls `registerWorkspace()` as a side-effect on import. The `ConfigLoader` dynamically imports only the workspaces listed in `ENABLED_WORKSPACES`.

**Benefit:** Workspaces are completely isolated — credentials, storage, LLM provider, and integrations are all separate.

### File-first storage

`FileStorage` writes JSON files under `{STORAGE_ROOT}/{workspaceId}/{namespace}/{id}.json`. The `IStorage` interface is identical whether the backend is the filesystem, SQLite, or PostgreSQL.

**Benefit:** Zero infrastructure to get started. Migrate to a database by writing a new adapter and changing the `StorageFactory` — nothing else changes.

### Zod env validation

`src/config/env.ts` parses `process.env` against a Zod schema at import time. If a required variable is missing the process exits immediately with a clear error.

**Benefit:** No cryptic `undefined` errors deep in business logic at runtime.

---

## Getting Started

### Prerequisites

- Node.js ≥ 20
- pnpm ≥ 9

### Installation

```bash
# Clone the repo
git clone git@github.com:ayelen/leadership-pulse.git
cd leadership-pulse

# Install dependencies
pnpm install

# Copy env template
cp .env.example .env
# → Fill in your API keys and workspace settings
```

### Running in development

```bash
pnpm dev
```

`tsx watch` hot-reloads on file changes — ideal for iterating on processors and prompts.

### Building for production

```bash
pnpm build    # Compiles src/ → dist/
pnpm start    # Runs node dist/index.js
```

### Linting & formatting

```bash
pnpm lint          # ESLint with TypeScript typed rules
pnpm lint:fix      # Auto-fix lint issues
pnpm format        # Prettier write
pnpm format:check  # Prettier check (CI)
pnpm typecheck     # tsc --noEmit
```

---

## Environment Variables

See `.env.example` for the full list. Key variables:

| Variable | Description |
|----------|-------------|
| `LLM_PROVIDER` | `anthropic` or `openai` (global default) |
| `ANTHROPIC_API_KEY` | Required when using Anthropic |
| `OPENAI_API_KEY` | Required when using OpenAI |
| `STORAGE_ROOT` | Root directory for all workspace data (default: `./data`) |
| `ENABLED_WORKSPACES` | Comma-separated workspace IDs to load (e.g. `quizlet,scv`) |
| `LOG_LEVEL` | `debug` / `info` / `warn` / `error` (default: `info`) |

Per-workspace credentials are stored in `workspaces/<id>/config.ts` and read from environment variables prefixed with the workspace ID (e.g. `QUIZLET_SLACK_BOT_TOKEN`).

---

## Adding a New Workspace

1. Create `workspaces/<org-name>/config.ts` following the pattern in `workspaces/quizlet/config.ts`.
2. Add the workspace ID to `ENABLED_WORKSPACES` in your `.env`.
3. Set the per-workspace credential env vars.

---

## Adding a New Integration

1. Create `src/collectors/<name>/<name>.collector.ts` implementing `ICollector`.
2. Add the source to the `IntegrationSource` union in `src/shared/types/common.types.ts`.
3. Add credential fields to `IntegrationConfig` in `src/shared/types/workspace.types.ts`.
4. Register the collector in `DailyDigestJob` (and `WeeklyAgendaJob` if relevant).
5. Add example env vars to `.env.example`.

---

## Implementing an LLM Provider

1. `pnpm add @anthropic-ai/sdk` (or `openai`).
2. Implement the `TODO` blocks in `src/llm/anthropic/anthropic.provider.ts` (or `openai.provider.ts`).
3. The rest of the application is unaffected.

---

## Roadmap

### v1 (this release) — Foundation
- [x] Project scaffold (TypeScript, pnpm, ESLint, Prettier)
- [x] Multi-workspace configuration system
- [x] Collector interfaces (Slack, Jira, GitHub, Google Calendar, Google Drive)
- [x] LLM provider abstraction (Anthropic + OpenAI)
- [x] File-based storage with IStorage interface
- [x] Processor stubs (Signal, Risk, Decision, Blocker, LeadershipTopic)
- [x] Job stubs (DailyDigest, WeeklyAgenda)

### v2 — Integrations
- [ ] Implement Slack collector
- [ ] Implement Jira collector
- [ ] Implement GitHub collector
- [ ] Implement Google Calendar collector
- [ ] Implement Google Drive collector
- [ ] Implement LLM provider calls (Anthropic + OpenAI)
- [ ] Implement all processors with real prompts

### v3 — Scheduling & Delivery
- [ ] Add node-cron scheduler
- [ ] Slack digest delivery
- [ ] Google Docs agenda export

### v4 — Memory & Vector Search
- [ ] sqlite-vec for local embeddings
- [ ] Semantic deduplication of signals
- [ ] Long-term leadership pattern tracking

---

## Licence

Private — all rights reserved.
