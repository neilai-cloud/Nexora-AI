# TP-01 native function audit

This is the function-preservation audit required for every adapter: which
native SDK functions are mapped, their support level, and the Nexora voice
command that triggers them.

`Tp01SdkClient` (`src/tp01-sdk-client.ts`) is a placeholder contract — wire it
up to the real `@tp01/robot-sdk` client as soon as it's available. No other
package needs to change when that happens; `Tp01Adapter` is the only thing
that touches `Tp01SdkClient`.

| Native function            | Support | Nexora voice command                  | Notes                                              |
| --------------------------- | ------- | --------------------------------------- | --------------------------------------------------- |
| `playDanceRoutine`          | full    | "Hey Nexora, start the welcome dance."   |                                                       |
| `startGroupFormation`       | full    | "Hey Nexora, start group parade."        |                                                       |
| `setFollowMode(true)`       | full    | "Hey Nexora, follow me."                 |                                                       |
| `setFollowMode(false)`      | full    | "Hey Nexora, stop following."            |                                                       |
| `showContent`               | full    | "Hey Nexora, show today's announcement." |                                                       |
| `detectEmotion`             | full    | "Hey Nexora, how does everyone look today?" | Label normalized to Nexora's `EmotionResult` enum |
| `launchApp`                 | full    | "Hey Nexora, open <app name>."           |                                                       |
| `getDiagnostics`            | full    | "Hey Nexora, run system diagnostics."    |                                                       |
| `requestManualControl`      | full    | "Hey Nexora, switch to manual control."  | Nexora releases control on handoff                   |
| `goHome`                    | full    | "Hey Nexora, return to charging station." |                                                       |
| `triggerEmergencyStop`      | full    | N/A — dashboard/hardware button only     | Never gated behind conversational confirmation       |
| `performMotion`             | full    | "Hey Nexora, wave / sit / turn left / walk forward." | Primitive joint/base motion, routed through the Movement Safety Engine first |

Update this table whenever the manufacturer ships new firmware/SDK
capabilities, per the compatibility requirement to track future TP-01
updates.
