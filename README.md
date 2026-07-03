# NEXORA OS™

Enterprise humanoid robotics operating system. Not software for one robot —
a modular intelligence layer (the Nexora Brain) that talks to any humanoid
platform through a per-manufacturer adapter, so native capabilities (dance,
follow, group formation, display, diagnostics...) always keep working
underneath a smarter, branded Nexora experience.

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full design:
the eight systems, the native-function-preservation rule, robot modes, and
what's implemented today versus what's roadmap.

## What's here (v0.1)

| Package | System |
|---|---|
| `packages/core` | Shared types: `NativeRobotFunctionBridge`, motion/voice/mode types, audit logging |
| `packages/brain` | System 1 — AI Brain (memory, personality, safety guard, intent routing) |
| `packages/motion-safety` | System 3 — Movement Safety Engine |
| `packages/voice-pipeline` | System 4 — Voice System (wake word, streaming ASR, barge-in, multi-turn) |
| `packages/adapters/adapter-core` | System 2 — base adapter (audit-wrapped bridge calls, fleet registry) |
| `packages/adapters/adapter-tp01` | TP-01 platform adapter + native-function audit (`CAPABILITIES.md`) |
| `packages/adapters/adapter-mock` | Mock robot for the simulator and test suite |
| `packages/simulator` | End-to-end demo wiring Brain + Motion Safety + Voice Pipeline over the mock adapter |

Systems 5–8 (Vision, Screen dashboards, Enterprise Cloud, Marketplace) are
documented as typed contracts and roadmap in `docs/ARCHITECTURE.md` — each
is a project in its own right, not a stub worth faking here.

## Getting started

```bash
pnpm install
pnpm typecheck   # tsc -b across all packages
pnpm test        # vitest — motion safety, brain, voice pipeline
pnpm demo        # runs the mock TP-01 end-to-end demo
```

`pnpm demo` sends a handful of voice commands ("start the welcome dance",
"follow me", "run system diagnostics", "disable the emergency stop") through
the full stack against a mock robot and prints the responses, the native
calls the mock adapter received, and the audit log — including the
emergency-stop-disable request being refused before it ever reaches the
adapter.
