# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

book2persona ingests EPUB books and builds conversational AI personas from their
characters, to aid fan-fiction writing. The repo is currently **groundwork only** —
a pnpm + Turborepo TypeScript monorepo with one shared package (`@b2p/core`). The
ingestion → persona → conversation pipeline is built incrementally via OpenSpec.

## Commands

Run from the repo root (Turborepo fans tasks across packages, respecting the
dependency graph and caching unchanged work):

- `pnpm build` — build all packages (tsup → ESM + `.d.ts`)
- `pnpm typecheck` — `tsc --noEmit` per package
- `pnpm lint` — `biome check` per package
- `pnpm test` — Vitest per package
- `pnpm dev` — watch mode
- `pnpm format` / `pnpm check` — Biome format / check-and-fix across the repo

Scoped / single-target:

- One package: `pnpm turbo run test --filter=@b2p/core`
- One test file: `pnpm --filter @b2p/core exec vitest run src/config.test.ts`
- One test by name: `pnpm --filter @b2p/core exec vitest run -t "applies defaults"`
- Add a runtime dep to a package: `pnpm add --filter @b2p/core <pkg>`
- Add shared dev tooling: `pnpm add -D -w <pkg>`

## Architecture

### Monorepo shape
- `packages/core` (`@b2p/core`) — the shared foundation every other package imports:
  `loadConfig()` (zod-validated env, fail-fast), a minimal JSON logger, and
  design-neutral type primitives. It holds **no pipeline domain models** — those are
  defined per feature.
- `packages/*` — pipeline stages (ingestion, persona, chat, …), added as OpenSpec
  changes; each depends on `@b2p/core`.
- `apps/*` — runnable apps (CLI, etc.), added later.

Shared tooling (turbo, biome, typescript, tsup, vitest) lives at the **root**;
packages find these binaries via pnpm's ancestor-`.bin` PATH resolution. Runtime
deps go in the specific package that imports them — pnpm's strict linking forbids
phantom (undeclared) dependencies.

### The model-access seam (planned — NOT built yet)
The long-term design routes **all** LLM calls through a single factory in
`@b2p/core`: LangChain `ChatOpenAI` → a **LiteLLM proxy** (OpenAI-compatible) → the
provider the proxy is configured for. That makes "try various models" a proxy-config
change, not a code change. **Do not scaffold LangChain/LiteLLM until there is a
working prototype** — this deferral is intentional. When model calls are added, add
and use the `core` factory; never construct a model directly in app code (that leaks
the seam).

## Workflow

Feature development is **spec-driven via OpenSpec**, not ad hoc:

- `openspec/config.yaml` holds the canonical project context handed to OpenSpec's AI;
  keep it in sync when the stack changes.
- `/opsx:propose` creates a change, `/opsx:apply` implements it, `/opsx:archive`
  finalizes it.
- Design docs from brainstorming sessions live in `docs/superpowers/specs/`.

## Conventions & gotchas

- **ESM everywhere**, `moduleResolution: "Bundler"` — relative imports are
  extensionless; tsup produces the published `.js` / `.d.ts`.
- **TypeScript 6.0**: `tsconfig.base.json` sets `ignoreDeprecations: "6.0"` so
  tooling that still emits a `baseUrl` (tsup's dts pass) doesn't fail with `TS5101`.
  Revisit before upgrading to TS 7.0.
- **pnpm supply-chain settings** (`pnpm-workspace.yaml`): `minimumReleaseAge` is a
  7-day quarantine — freshly published versions won't install until aged, so installs
  picking a slightly "older" version is expected. `trustPolicy: no-downgrade` blocks
  provenance downgrades (audited exceptions go in `trustPolicyExclude`); `allowBuilds`
  makes dependency build scripts opt-in (`esbuild` is approved).
- Node 24 (`.nvmrc`); pnpm pinned via `packageManager`.
- Record notable changes in `CHANGELOG.md` (Keep a Changelog format).
