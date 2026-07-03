# NEXORA OS™ Architecture

**Enterprise Humanoid Robotics Operating System**
Project Owner: Neil AI Global Solutions · Chief Architect: Albert O'Neil Saunders Jr.

## Mission

NEXORA OS is not a chatbot bolted onto one robot. It is a modular
intelligence layer designed to run on multiple humanoid robot platforms —
today TP-01, tomorrow other manufacturers, eventually Neil AI's own
hardware — without rewriting the Brain every time the body changes.

```
                 NEXORA OS™
        ┌────────────────────────────┐
        │        Nexora Brain        │
        │  LLM · Memory · Personality│
        │  Knowledge · Vision · Voice│
        │  Learning · Safety         │
        └────────────────────────────┘
                    │
      ┌─────────────┼──────────────┐
      │             │              │
 Robot Adapter  Robot Adapter  Robot Adapter
    TP-01          KONKA          Future
      │             │              │
      ▼             ▼              ▼
 Native SDK     Native SDK     Native SDK
```

**The rule that governs every decision in this repo:** Nexora never
replaces a manufacturer's native SDK. It sits on top of it. Every native
capability — dance, follow, group formation, display, diagnostics, manual
handoff — must stay reachable through the bridge below. If Nexora errors,
the robot's own controls still work.

```
Robot SDK → Robot Adapter → NEXORA OS → Nexora Brain
```

## Status of the eight systems

| # | System | Status | Where |
|---|--------|--------|-------|
| 1 | AI Brain | **Implemented (v0.1)** | `packages/brain` |
| 2 | Robot Body Controller (adapter bridge) | **Implemented (v0.1)** | `packages/adapters/*` |
| 3 | Motion Engine + Movement Safety Engine | **Implemented (v0.1)** | `packages/motion-safety` |
| 4 | Voice System | **Implemented (v0.1)** | `packages/voice-pipeline` |
| 5 | Vision System | Contract only — roadmap | see below |
| 6 | Screen System | Contract only — roadmap | see below |
| 7 | Enterprise Cloud | Roadmap | see below |
| 8 | Marketplace | Roadmap | see below |

Systems 1–4 are the technical core that everything else depends on, so
they're built with working code and tests. Systems 5–8 are genuinely
cloud/fleet/UI products in their own right — building "production-ready,
enterprise-grade" versions of a vision-recognition pipeline, a multi-tenant
fleet cloud, and a public app marketplace is not a single-session scaffold;
each deserves its own project. What's below is the typed contract each
should implement against, so System 1–4 code never needs to change when
they land.

## System 1 — AI Brain (`packages/brain`)

`NexoraBrain` (`src/nexora-brain.ts`) is the orchestrator: it takes an
utterance, runs it through the `AiSafetyGuard` (blocks requests to disable
safety systems, blocks the Brain from ever claiming to be human), classifies
intent, and either calls through the `NativeRobotFunctionBridge`, routes a
`MotionCommand` through the `MovementSafetyEngine`, or answers
conversationally. Every native-function call is audit-logged
(`@nexora/core`'s `AuditLogger`) and any failure degrades to "use the
robot's native controls" rather than crashing the interaction.

- `memory/short-term-memory.ts` — rolling conversation window
- `memory/long-term-memory.ts` — per-user profile store (swap for a real DB)
- `personality/personality-engine.ts` — tone/greeting driven by `RobotModeConfig`
- `safety/ai-safety-guard.ts` — rule-based backstop, in addition to whatever the underlying LLM already enforces
- `nlu/intent-parser.ts` — **placeholder** keyword matcher standing in for a real LLM/NLU classifier; swap before production

## System 2 — Robot Body Controller (`packages/adapters/*`)

`NativeRobotFunctionBridge` (`packages/core/src/types/robot-adapter.ts`) is
the contract every platform adapter implements:

```typescript
interface NativeRobotFunctionBridge {
  startDanceRoutine(routineId: string): Promise<void>;
  startFormationParade(groupId: string): Promise<void>;
  enableFollowMode(targetId?: string): Promise<void>;
  disableFollowMode(): Promise<void>;
  displayNativeContent(contentId: string): Promise<void>;
  runEmotionRecognition(): Promise<EmotionResult>;
  openNativeApp(appId: string): Promise<void>;
  getNativeDiagnostics(): Promise<DeviceDiagnostics>;
  handoffToManualController(): Promise<void>;
  returnToChargingStation(): Promise<void>;
  emergencyStop(): Promise<void>;
  executeMotion(command: MotionCommand): Promise<void>;
}
```

- `adapters/adapter-core` — `BaseRobotAdapter` wraps every call with audit
  logging and normalizes native SDK failures into
  `NativeFunctionUnavailableError`; `RobotAdapterRegistry` looks up the
  right adapter per robot in a mixed fleet.
- `adapters/adapter-tp01` — real integration point for TP-01. `Tp01SdkClient`
  is the contract the actual `@tp01/robot-sdk` must satisfy; wire it up and
  nothing outside this package changes. See `CAPABILITIES.md` in that
  package for the full native-function audit and voice-command mapping
  table (function-preservation requirement #3).
- `adapters/adapter-mock` — "Mock Robot" used by the simulator and every
  test in this repo; no hardware required.

**No hardware-specific code exists outside `packages/adapters/*`.** Adding
KONKA or a future Neil AI humanoid means adding
`packages/adapters/adapter-<platform>` — Brain, Motion Safety, and Voice
Pipeline don't change.

## System 3 — Motion Engine + Movement Safety Engine (`packages/motion-safety`)

The Brain's `nlu/intent-parser.ts` recognizes the full motion vocabulary --
wave, sit, stand, look at me, turn left/right, walk, dance, follow, return
home, and go to the charging station -- and every one of them is built as a
`MotionCommand` and evaluated by `MovementSafetyEngine.evaluate()` before it
reaches an adapter. Non-negotiables encoded in `movement-safety-engine.ts`
(with tests in the same directory):

- `emergency_stop` is always allowed, even if e-stop is already engaged.
- If e-stop is engaged, every other motion is blocked until cleared.
- Motions must be in the current `RobotModeConfig.allowedNativeFunctions`.
- Walking/turning speed is capped per mode.
- Modes that require guardian consent (e.g. `kids`) block voice-triggered
  motion without explicit consent.
- Battery below 5% blocks everything except returning to the charging
  station.

## System 4 — Voice System (`packages/voice-pipeline`)

`VoicePipeline` implements the wake-word → noise-reduction → streaming ASR
→ Brain → TTS → speaker flow as pluggable stage interfaces
(`stages.ts`), with mock implementations (`mock-stages.ts`) used for the
simulator and tests. The orchestrator supports:

- **Wake word gating** — "Hey Nexora" — no response is generated without it.
- **Multi-turn conversation** — after Nexora finishes speaking, the next
  turn doesn't need the wake word repeated (configurable window).
- **Barge-in / natural interruption** — speech detected mid-playback
  interrupts the speaker and starts listening immediately.
- **Streaming** — partial transcripts don't trigger a response; only a
  final transcript does.

Swap `MockWakeWordDetector` / `MockSpeechRecognizer` / `MockSpeechSynthesizer`
/ `MockSpeakerOutput` for real wake-word (e.g. Porcupine), ASR, and TTS
engines — the orchestrator contract doesn't change.

## System 5 — Vision System (roadmap)

Contract to implement against once vision hardware/SDKs are in scope:

```typescript
interface VisionSystem {
  detectObjects(): Promise<DetectedObject[]>;
  detectPeople(): Promise<DetectedPerson[]>;
  recognizeFace(personId?: string): Promise<FaceMatch | null>;
  recognizeGesture(): Promise<GestureResult | null>;
  scanCode(kind: "qr" | "barcode"): Promise<string | null>;
  assessRoom(): Promise<RoomAwareness>;
  detectObstacles(): Promise<Obstacle[]>;
}
```

`runEmotionRecognition` already exists on `NativeRobotFunctionBridge`
because TP-01 supports it natively today; the rest of vision is
manufacturer-dependent and should land as its own adapter-backed system
once a concrete SDK is targeted.

## System 6 — Screen System (roadmap)

The robot display as a full OS: Home, Business/Education/Church/Healthcare/
Family/Smart-Home/Developer/Admin dashboards, Settings, Robot Health,
Software Updates, Camera View, Notifications. This is a real frontend
application (per-mode dashboard, admin controls to trigger native functions,
permission-gated toggles per function-preservation requirements #5–#6) and
belongs in its own package (e.g. `apps/screen-os`) once a target UI stack
(React Native / native embedded UI) is chosen.

## System 7 — Enterprise Cloud (roadmap)

Fleet management, OTA updates, diagnostics, subscriptions, analytics, logs,
backups, alerts, billing, licensing, multi-tenant org/user management. This
is a multi-tenant backend + data platform, not a library — needs its own
service architecture, auth model (SOC 2 / GDPR-ready, device certificates,
customer isolation), and database design before code is written.
`AuditLogger`'s `sink` callback in `packages/core` is the seam: point it at
this cloud's ingestion endpoint once it exists, and every native-function
call already flowing through the Brain and adapters is captured.

## System 8 — Marketplace (roadmap)

Third-party apps (Church, Hotel, Restaurant, Hospital, Real Estate,
Education, Retail, Home Assistant, Manufacturing) launched via
`openNativeApp(appId)` (already on the bridge) plus a Plugin SDK for apps
that need to call into the Brain/adapters directly. Needs a package/app
manifest format and a review/signing pipeline before third parties can
publish.

## Robot Modes

`RobotModeConfig` (`packages/core/src/types/modes.ts`) is the seam every
mode-dependent behavior reads from: tone, allowed native functions, walking
speed, guardian-consent requirement, dashboard, knowledge domains. The 14
modes (business, church, education, healthcare, hospitality, retail,
manufacturing, senior_care, family, kids, home, developer, demo,
trade_show) are typed but each needs its own populated `RobotModeConfig` —
that's a content/policy exercise per deployment vertical, not more
plumbing.

## Function preservation

This is the rule the whole architecture protects:

1. Every native SDK function gets audited and mapped (see each adapter's
   `CAPABILITIES.md`).
2. Nexora triggers native functions by voice (`NexoraBrain` → bridge).
3. Admin dashboard triggering native functions directly is a System 6/7
   concern once those exist — the bridge already supports it.
4. Emergency stop and safety-critical movement are never overridable by
   Nexora (`MovementSafetyEngine`, `BaseRobotAdapter.emergencyStop`).
5. Every Nexora → native-function call is logged (`AuditLogger`).
6. If Nexora errors, the fallback message tells the user to use native
   controls directly — Nexora is never a single point of failure for a
   capability the manufacturer already shipped.

## Security posture (current vs. roadmap)

Implemented today: audit logging of every native-function call,
rule-based safety guard against disabling safety systems or claiming to be
human, motion command validation independent of the Brain's own judgment.

Roadmap (System 7 territory): encryption at rest/in transit, role-based
access control, device certificates, secure boot, signed OTA updates,
customer isolation, GDPR/SOC 2 controls, offline mode, hardware
emergency-stop integration beyond the software bridge.

## Developer tools

- `pnpm demo` — runs `packages/simulator/src/run-demo.ts`: a mock TP-01,
  business mode, wired through the full Brain → Motion Safety → Voice
  Pipeline stack, printing every response, native call, and audit entry.
- `pnpm test` — the test suite (Vitest, 57 tests) covering Motion Safety,
  the Brain (including intent parsing and the emergency-stop fallback
  path), Voice Pipeline, and both adapter-core and adapter-tp01.
- `pnpm typecheck` / `pnpm build` — TypeScript project references across
  all packages.
- `.github/workflows/ci.yml` — runs install, typecheck, test, and the demo
  on every push/PR to `main`.

CLI, REST/WebSocket API, Plugin SDK, and a standalone Robot Simulator UI
are roadmap items that build on top of `packages/simulator` and
`packages/adapters/adapter-mock`.
