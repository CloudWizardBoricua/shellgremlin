# ShellGremlin Blueprint v2

**Architecture scaffold only — NOT working features.**

This blueprint captures roadmap decisions **1–34**, the approved curated Extension Center (**#36**), and two newly discussed **proposals**: Developer Guides and Gremlin Commons. **#35 is deferred; #37 is unapproved.** No implementation or security hardening is implied.

- No npm/pip dependencies, Docker images, AI models, SDKs, background services, or network calls.
- Does not modify existing ShellGremlin source files, configuration, README, or Git state.
- All generated content stays inside `shellgremlin-blueprint-v2/`.
- The CLI/TUI/dashboard are proposed consumers of shared contracts, not newly implemented interfaces.

## Suggested sequence

1. Review this blueprint against the existing backend before integrating anything.
2. Implement permission enforcement, emergency stop, storage protections, and diagnostics first.
3. Add feature implementations individually with tests and explicit approval.
4. Publish reviewed Markdown guides independently of installing development tools.
5. Treat Gremlin Commons as a separate future hosted service, not a Codespace-hosted public server.

## Security note

The manifest, TypeScript contracts, and JSON policy files are documentation and placeholders. They do not enforce permissions, quotas, encryption, isolation, backups, or authentication.
