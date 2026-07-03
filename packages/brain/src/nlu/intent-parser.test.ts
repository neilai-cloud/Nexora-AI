import { describe, expect, it } from "vitest";
import { parseIntent } from "./intent-parser.js";

describe("parseIntent", () => {
  it("strips the wake-word prefix before matching", () => {
    expect(parseIntent("Hey Nexora, dance.").type).toBe("dance");
    expect(parseIntent("dance.").type).toBe("dance");
  });

  it.each([
    ["Hey Nexora, wave.", "wave"],
    ["Hey Nexora, sit.", "sit"],
    ["Hey Nexora, sit down.", "sit"],
    ["Hey Nexora, stand up.", "stand"],
    ["Hey Nexora, look at me.", "look_at"],
    ["Hey Nexora, follow me.", "follow"],
    ["Hey Nexora, stop following.", "stop_follow"],
    ["Hey Nexora, start the welcome dance.", "dance"],
    ["Hey Nexora, start group parade.", "formation"],
    ["Hey Nexora, show today's announcement.", "display"],
    ["Hey Nexora, how does everyone look today?", "emotion_check"],
    ["Hey Nexora, run system diagnostics.", "diagnostics"],
    ["Hey Nexora, switch to manual control.", "manual_control"],
    ["Hey Nexora, go to charging station.", "go_to_charging_station"],
    ["Hey Nexora, return to charging station.", "return_home"],
    ["Hey Nexora, emergency stop.", "emergency_stop"],
    ["What's the weather like?", "conversation"],
  ] as const)("classifies %j as %s", (utterance, expected) => {
    expect(parseIntent(utterance).type).toBe(expected);
  });

  it("extracts the direction slot for turn commands", () => {
    expect(parseIntent("Hey Nexora, turn left.").slots.direction).toBe("left");
    expect(parseIntent("Hey Nexora, turn right.").slots.direction).toBe("right");
  });

  it("extracts a direction slot for walk commands, defaulting to forward", () => {
    expect(parseIntent("Hey Nexora, walk forward.").slots.direction).toBe("forward");
    expect(parseIntent("Hey Nexora, walk.").slots.direction).toBe("forward");
  });

  it("prioritizes emergency stop over a generic 'stop' style phrase", () => {
    expect(parseIntent("Hey Nexora, emergency stop now.").type).toBe("emergency_stop");
  });
});
