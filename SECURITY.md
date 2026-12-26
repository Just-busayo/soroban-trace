# Security Policy

## Reporting a Vulnerability

Report security issues privately via [GitHub Private Vulnerability Reporting](https://github.com/soroban-relay-labs/soroban-trace/security/advisories/new). Expect an initial reply within **5 business days**.

## Supply-Chain Safety

- Every PR runs [malware-guard.yml](.github/workflows/malware-guard.yml) and [security.yml](.github/workflows/security.yml).
- PRs adding `.vscode/tasks.json`, auto-run settings, npm lifecycle hooks (`preinstall`, `install`, `postinstall`, `prepare`), external symlinks, or whitespace-hidden payloads fail CI and are closed.
- Keep PRs strictly scoped to the files needed by the claimed issue.
