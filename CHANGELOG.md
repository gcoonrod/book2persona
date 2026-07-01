# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial pnpm + Turborepo TypeScript monorepo scaffolding (strict, ESM).
- `@b2p/core` package: `loadConfig()` (zod-validated environment), a minimal
  structured logger, and shared type primitives.
- Toolchain: Biome (lint + format), Vitest, tsup, TypeScript.
- pnpm supply-chain hardening (`minimumReleaseAge`, `blockExoticSubdeps`,
  `trustPolicy`).
- OpenSpec project context and `CLAUDE.md` guidance for future sessions.
- MIT license.
