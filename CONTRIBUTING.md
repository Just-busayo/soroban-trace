# Contributing to soroban-trace

The codebase is split into five modules so contributors can work in parallel without merge conflicts.

## Module Ownership Map

| Module | Label | Owned Paths |
|---|---|---|
| **1 — XDR Decoder & Footprint** | `module:xdr-decoder` | `src/decoder/**` |
| **2 — RPC Simulation Client** | `module:simulator` | `src/simulator/**` |
| **3 — Budget Rules & Diffing** | `module:budget-rules` | `src/budget/**` |
| **4 — CLI & Formatters** | `module:cli` | `src/cli/**`, `src/index.ts`, `src/types.ts` |
| **5 — Fixtures, Docs & DX** | `module:docs-dx` | `fixtures/**`, `docs/**`, `scripts/**`, `.github/**`, `.devcontainer/**` |

## Local Setup & Tests

```bash
git clone https://github.com/soroban-relay-labs/soroban-trace.git
cd soroban-trace
npm run setup
npm test        # compiles TypeScript and runs node:test offline
npm run lint
npm run docs:check
```

## Claiming an Issue & Submitting PRs

1. Browse [ISSUES.md](ISSUES.md) or [GitHub Issues](https://github.com/soroban-relay-labs/soroban-trace/issues).
2. **Comment on the issue to claim it and wait for assignment** before opening a PR.
3. Check for **overlapping issues** listed in `ISSUES.md` or issue comments before branching.
4. **One issue per PR.** Reference `Closes #N` in your PR description.
5. Add tests for new behavior and bug fixes; unit tests must run offline without live RPC access.
6. Update `docs/` and `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md) for user-facing changes.
7. Never commit `.vscode/tasks.json` or install-time npm scripts. See [SECURITY.md](SECURITY.md).

## License

Contributions are licensed under [Apache-2.0](LICENSE).
