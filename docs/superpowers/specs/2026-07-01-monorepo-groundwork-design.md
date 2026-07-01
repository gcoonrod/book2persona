# book2persona — Monorepo Groundwork Design

- **Date:** 2026-07-01
- **Status:** Implemented 2026-07-01 — scaffold verified (build/typecheck/lint/test green)
- **Scope:** Bootstrap the pnpm + Turborepo TypeScript monorepo skeleton and one shared `@b2p/core` package. No pipeline features — those are added later via OpenSpec.

## Goal & context

book2persona is a pipeline that ingests EPUB books and builds conversational AI
personas from their characters. The long-term objective is to combine characters
and settings and use their interactions/responses as an aid for developing
fan-fiction stories.

This design covers **only the initial groundwork**: repository structure,
toolchain, and a shared core package. Feature work (ingestion, persona
extraction, conversation) is driven later through OpenSpec
(`openspec/config.yaml`, `schema: spec-driven`).

## Decisions (locked)

| Area | Choice |
|---|---|
| Language | TypeScript, `strict`, ESM (`"type": "module"`) |
| Runtime | Node 24 LTS (pnpm pinned via `packageManager` + `engines`) |
| Workspaces | pnpm workspaces — `packages/*`, `apps/*` |
| Task orchestration | Turborepo |
| Lint + format | Biome (single tool for both) |
| Test | Vitest |
| Build | tsup (esbuild) → ESM + `.d.ts`; `tsc --noEmit` for typecheck |
| Config validation | zod |
| Package scope | `@b2p/*` |
| LLM stack (planned) | LangChain + LiteLLM proxy — **deferred until after a working prototype** |

## Repository layout

```
book2persona/
├── package.json              # root, private; workspace + turbo scripts
├── pnpm-workspace.yaml        # packages/*, apps/*
├── turbo.json                # build / typecheck / lint / test / dev
├── tsconfig.base.json        # shared strict compiler options
├── biome.json                # lint + format
├── .nvmrc                     # 24
├── .env.example
├── .gitignore
├── LICENSE                    # MIT (© Greg Coonrod)
├── CHANGELOG.md               # Keep a Changelog format
├── CLAUDE.md
├── README.md
├── openspec/                  # exists — populate config.yaml `context:`
├── packages/
│   └── core/                  # @b2p/core — shared infra ONLY
│       ├── package.json
│       ├── tsconfig.json
│       ├── tsup.config.ts
│       ├── src/
│       │   ├── index.ts       # public surface
│       │   ├── config.ts      # zod-validated env loader
│       │   ├── types.ts       # shared, design-neutral types
│       │   └── logger.ts      # minimal structured logger
│       └── src/config.test.ts
└── apps/                      # empty (.gitkeep) — cli/api added later
```

## `@b2p/core` — types + config only

Foundation package every future package imports. Deliberately holds **no pipeline
domain models** (those are decided per-feature via OpenSpec) and **no model
factory** (LangChain/LiteLLM deferred).

- **`config.ts`** — `loadConfig()`: zod-validated environment loader, fail-fast on
  invalid config. Starts with generic vars (`NODE_ENV`, `LOG_LEVEL`).
  Model/provider settings are added when LangChain/LiteLLM is integrated
  post-prototype.
- **`types.ts`** — shared, design-neutral types; grows as OpenSpec features define
  domain models. Minimal now.
- **`logger.ts`** — minimal structured logger honoring `LOG_LEVEL`.
- **`index.ts`** — public surface (re-exports).

Only runtime dependency: `zod`.

## LLM access architecture (planned — NOT built now)

Documented so the seam is designed even though unbuilt. Post-prototype:

```
pipeline / app code
     │  LangChain ChatModel interface
     ▼
core.createChatModel()  →  ChatOpenAI(baseURL = LITELLM_BASE_URL)
     │  OpenAI-compatible HTTP
     ▼
LiteLLM proxy  ──routes to──▶  Anthropic · OpenAI · local · …
```

All model calls will route through a single factory in `core`, so swapping models
becomes a LiteLLM config change rather than an application code change.

## OpenSpec integration

Populate `openspec/config.yaml` `context:` with the locked stack + conventions so
`/opsx:propose` generates code that fits the monorepo and places feature packages
under `packages/`.

## Turborepo tasks

- `build` — `dependsOn: ["^build"]`, outputs `dist/**`
- `typecheck` — `dependsOn: ["^build"]`
- `lint`
- `test` — `dependsOn: ["build"]`
- `dev` — `persistent: true`, `cache: false`

## Git / GitHub

Repo currently has **0 commits**. Make an initial commit of the groundwork once
approved. Defer `gh repo create` until requested.

## Non-goals (YAGNI)

- No ingestion / persona / chat packages yet — OpenSpec-driven later.
- No domain types beyond what `core` needs today.
- No LangChain / LiteLLM wiring until after a working prototype.
- No CI until the GitHub repo exists.

## Verification

- `pnpm install` completes cleanly.
- `pnpm turbo run build typecheck lint test` is green.
- `@b2p/core` is importable from a sibling package.
- `loadConfig()` validates and fails fast on bad env.
