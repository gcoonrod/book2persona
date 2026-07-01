# book2persona

Ingest EPUB books and build conversational AI personas from their characters — so
you can "talk" to them, combine characters and settings, and use their
interactions as an aid for writing fan fiction.

> **Status:** early groundwork. The ingestion → persona → conversation pipeline is
> built incrementally via OpenSpec changes (see `openspec/`).

## Stack

- TypeScript (strict, ESM) on Node 24
- pnpm workspaces + Turborepo
- Biome (lint + format), Vitest (test), tsup (build), zod (validation)
- _Planned:_ LangChain + a LiteLLM proxy for model-agnostic conversations

## Layout

```
packages/core   @b2p/core — shared types, config, logger
packages/*      pipeline stages (added per feature)
apps/*          runnable apps (CLI, etc. — added later)
```

## Quickstart

```bash
pnpm install     # Node 24 + pnpm 11 (see .nvmrc / packageManager)
pnpm build       # turbo run build
pnpm test        # turbo run test
pnpm lint        # biome check, per package
pnpm typecheck   # tsc --noEmit, per package
```

Copy `.env.example` to `.env` and adjust; configuration is validated by
`@b2p/core`'s `loadConfig()`.

## Development

Feature work is spec-driven — use the `/opsx:*` commands to propose and apply
changes. Architecture notes and conventions for AI assistants live in
[CLAUDE.md](./CLAUDE.md).

## License

MIT © Greg Coonrod — see [LICENSE](./LICENSE).
