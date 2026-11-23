<div align="center">

<img src="assets/shellgremlin-banner.svg" alt="ShellGremlin — your terminal, your rules. Neon blue and cyan branding with the Cyber Gremlin mascot." width="100%" />

**A local-first engineering assistant in the making. Built for your terminal. Designed around your control.**

`TypeScript` · `Node.js 26` · `pnpm` · `OpenTUI` · `Fastify` · `Security-first development`

**Current state:** Working terminal UI, authenticated in-process gateway, read-only feature catalog, and a non-executing Guard policy evaluator · **59 passing tests**

</div>

---

## Current development status

<div align="center">
  <img src="assets/progress.svg" alt="ShellGremlin status: Phase 1 and Phase 2 milestone scopes complete; Phase 3 security and feature-registry foundations in progress. The historical 22% overall estimate is not a measured completion score." width="100%" />
</div>

> **Verified locally: November 23, 2026.** `pnpm typecheck` passes and `pnpm test` reports **59 passing / 0 failing / 0 skipped**. Phase 1 and Phase 2 refer to their defined milestone scopes, not production readiness. The **22% overall** figure shown in the graphic is a historical planning estimate, not a measured completion score.

## What works today

| Area | Current capability |
| :-- | :-- |
| **Terminal app** | Launches an OpenTUI dashboard with the Cyber Gremlin mascot, color, emoji status indicators, and responsive layouts. |
| **Command-line interface** | `shellgremlin tui` launches the dashboard in a Codespace where the local command has been registered. `Q` exits. |
| **Local gateway** | Fastify runs **in process** using its request-injection interface. **No HTTP listener is started.** |
| **Authentication** | Cryptographically generated 256-bit bearer token; unauthorized health checks are rejected. Tokens are held in process memory for the session. |
| **Feature catalog** | Authenticated, read-only `GET /v1/features` returns 34 roadmap records; every feature remains disabled. |
| **Gremlin Guard** | Pure policy evaluator with fail-closed input checks and typed immutable principal/workspace permission contracts. Decisions do not authorize or execute operations. |
| **Request validation** | Agent request endpoint rejects malformed input and unexpected fields. Valid requests return **501 Not Implemented**; no agent work is executed. |
| **Session lifecycle** | Authenticated gateway startup and explicit shutdown, including keyboard-driven cleanup. |
| **Testing** | **59 automated tests passing**; strict TypeScript typecheck passes. |

### Not implemented yet

Persistent identity and workspace authorization, Safe Mode storage, approval records, audit logging, Guard enforcement at an execution boundary, AI model/agent execution, MCP tool execution, credential-vault integration, WebSocket transport, and a networked gateway are **not implemented**. The Guard evaluator is a foundation only: it is not connected to trusted persistent identity or an execution path. All 34 catalog features remain disabled.

## Quick start

**Prerequisites:** Node.js **26.4.0+** and **pnpm 12.16.1**. The project uses TypeScript **5.9.3** and OpenTUI **0.9.7**.

```bash
# In a local clone or GitHub Codespace:
nvm use             # Uses .nvmrc (Node.js 26); requires nvm
pnpm install --frozen-lockfile

# Launch the terminal dashboard
pnpm dev
```

Inside the dashboard, press **Q** to exit.

If the command has been registered in your development environment, you can launch it from any directory:

```bash
shellgremlin tui
shellgremlin --help
```

> `shellgremlin` was registered as a development command in the original Codespace; a fresh clone does **not** automatically install it globally. **`pnpm dev` is the supported repository-local launch command for now.** No npm package has been published.

## Current architecture

```text
┌────────────────────────────────────────────────────────────┐
│                     shellgremlin tui                      │
│           OpenTUI dashboard + responsive layout           │
└───────────────────────────────┬────────────────────────────┘
                                │
                     CLI session manager
                                │
                     Fresh 256-bit token
                                │
                                ▼
┌────────────────────────────────────────────────────────────┐
│                 Fastify gateway (in-process)               │
│            Internal request injection; no port            │
│                                                            │
│  Bearer authentication → validated requests                │
│          │                    │                    │        │
│      GET /health       GET /v1/features    POST /v1/agent/requests
│          │                    │                    │        │
│        200 OK          34 disabled records   501 Not Implemented
└────────────────────────────────────────────────────────────┘

  Core: read-only registry · Guard policy evaluator (no execution)
  NOT IMPLEMENTED: approvals · persistent identity · agent · memory · MCP
```

**Security boundary today:** The gateway authenticates requests and does not start a listening socket. The Guard classifies requests but does not establish trusted identity, persist approvals, or authorize execution. Model and tool execution are not wired in. Future networking, human approval, and sandbox controls need their own implementation and security reviews.

## Project structure

```text
shellgremlin/
├── apps/
│   ├── cli/
│   │   ├── bin/                 # shellgremlin launcher
│   │   ├── src/
│   │   │   ├── dashboard/       # ASCII branding and responsive layout
│   │   │   ├── gateway/         # in-process gateway session and health client
│   │   │   ├── lifecycle/       # Q-to-quit cleanup
│   │   │   └── index.ts         # OpenTUI application entry
│   │   └── test/
│   └── gateway/
│       ├── src/                 # Fastify, tokens, validation, lifecycle
│       └── test/                # gateway, registry, and Guard tests
├── apps/core/src/               # feature registry and Guard evaluator
├── shellgremlin-blueprint-v2/   # planning manifest and feature descriptors
├── assets/                      # README artwork (add via GitHub)
├── progressnotes.md             # ongoing development debriefs
├── pnpm-workspace.yaml
├── tsconfig.json
└── package.json
```

## Validate the build

```bash
pnpm test
pnpm run typecheck
```

The latest local verification recorded **59 passed / 0 failed / 0 skipped** and a clean TypeScript check. These are local test results, **not** a claim of independent security certification or production readiness.

## Roadmap

| Milestone | Status | Focus |
| :-- | :--: | :-- |
| **Phase 1 — Foundation** | **Complete** | Node.js, pnpm workspace, TypeScript, OpenTUI compatibility. |
| **Phase 2 — Core application** | **Complete** | Cyber Gremlin dashboard, CLI entry point, authenticated in-process Fastify gateway, lifecycle, tests. |
| **Phase 3 — Core foundations** | **In progress** | Read-only feature registry and route; Guard policy evaluator and trusted-context contracts. Persistent identity, approvals, audit, and execution boundary remain future work. |
| **Next — Safe foundations** | Planned | Finalize feature-catalog packaging and Guard trust-boundary contracts; add focused failure/abuse tests. Keep all execution disabled. |
| **Later milestones** | Planned | Local configuration/persistence, onboarding and Identity Forge, then incremental TUI integration. AI, scripts, MCP execution, networking, and automation remain gated on security foundations. |

## The Cyber Gremlin

<details>
<summary>Show the original terminal mascot (ASCII)</summary>

```text
           /\__                       __/\
      ____/   _\_____________________/_   \____
     /   ___ /                         \ ___   \
    /___/   V    .-----------------.    V   \___\
    \           /  [==]     [==]   \           /
     \_________/       ___          \_________/
                 |    / ^ \     |
                 |   /V V V\    |
                  \  \_____/   /
                   \__________/
                ___/  |:::|  \___
               /___\__|:::|__/___\
                    /_/   \_\

             [ SHELLGREMLIN ]
          > ACCESS: LOCAL ONLY
          > MISCHIEF: ENABLED
```

</details>

## Project notes

- **Development journal:** [`progressnotes.md`](progressnotes.md) tracks daily handoffs and decisions.
- **Development environment:** GitHub Codespaces (Ubuntu); current in-process gateway does not expose an HTTP port.
- **Distribution:** The project is early-stage and has **not** been packaged or published for general installation.
- **License:** **Not selected yet.** Until a license is added, do not assume permission to reuse or redistribute this code.

---

<div align="center">

**`YOUR TERMINAL. YOUR RULES.`**

<span>Electric cyan · Neon blue · Gremlin energy</span>

</div>
