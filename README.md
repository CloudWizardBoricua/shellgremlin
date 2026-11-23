<div align="center">

<img src="assets/shellgremlin-banner.svg" alt="ShellGremlin — your terminal, your rules. Neon blue and cyan branding with the Cyber Gremlin mascot." width="100%" />

**A local-first AI assistant in the making. Built for your terminal. Designed around your control.**

`TypeScript` · `Node.js 26` · `pnpm` · `OpenTUI` · `Fastify` · `Security-first development`

**Current state:** Working terminal UI and authenticated *in-process* gateway · **31 passing tests** at the Phase 2 checkpoint

</div>

---

## Development progress

<div align="center">
  <img src="assets/progress.svg" alt="ShellGremlin estimated implementation progress: 22% overall. Phase 1 Foundation 100%, Phase 2 Core Application 100%, Phase 3 GremlinGuard 0%." width="100%" />
</div>

> **Checkpoint: Phase 2 complete (November 22, 2026).** The **22% overall** figure is a planning estimate, not an independently measured code-completion percentage. Completed phases describe their **defined milestone scope**, not production readiness.

## What works today

| Area | Current capability |
| :-- | :-- |
| **Terminal app** | Launches an OpenTUI dashboard with the Cyber Gremlin mascot, color, emoji status indicators, and responsive layouts. |
| **Command-line interface** | `shellgremlin tui` launches the dashboard in a Codespace where the local command has been registered. `Q` exits. |
| **Local gateway** | Fastify runs **in process** using its request-injection interface. **No HTTP listener is started.** |
| **Authentication** | Cryptographically generated 256-bit bearer token; unauthorized health checks are rejected. Tokens are held in process memory for the session. |
| **Request validation** | Agent request endpoint rejects malformed input and unexpected fields. Valid requests return **501 Not Implemented**; no agent work is executed. |
| **Session lifecycle** | Authenticated gateway startup and explicit shutdown, including keyboard-driven cleanup. |
| **Testing** | **31 automated tests passing** at the Phase 2 checkpoint; strict TypeScript typecheck passes. |

### Not implemented yet

**GremlinGuard policy enforcement**, AI model/agent execution, persistent memory, MCP tool execution, credential-vault integration, WebSocket transport, and a networked gateway are **planned**, not operational. Status displays intentionally distinguish working components from future capabilities.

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

## Architecture at the Phase 2 checkpoint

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
│  Bearer authentication → strict schema validation         │
│                 │                         │                │
│              GET /health       POST /v1/agent/requests     │
│                 │                         │                │
│               200 OK               501 Not Implemented     │
└────────────────────────────────────────────────────────────┘

       PLANNED: GremlinGuard · Agent · Memory · MCP · WS
```

**Security boundary today:** Model and tool execution are not wired in, and the gateway does not start a listening socket. Future networking, human approval, and sandbox controls need their own implementation and security reviews.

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
│       └── test/                # authentication and security tests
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

The Phase 2 verification recorded **31 passed / 0 failed** and a clean TypeScript check. These are local test results, **not** a claim of independent security certification or production readiness.

## Roadmap

| Milestone | Status | Focus |
| :-- | :--: | :-- |
| **Phase 1 — Foundation** | **Complete** | Node.js, pnpm workspace, TypeScript, OpenTUI compatibility. |
| **Phase 2 — Core application** | **Complete** | Cyber Gremlin dashboard, CLI entry point, authenticated in-process Fastify gateway, lifecycle, tests. |
| **Phase 3 — GremlinGuard** | **Next** | Default-deny tool authorization, human approvals, scoped permissions, fail-closed behavior, security regression tests. |
| **Later milestones** | Planned | Modular agent engine, memory, MCP adapters, local authenticated transport, packaging, cross-platform hardening. |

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
