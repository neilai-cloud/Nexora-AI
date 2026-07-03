import { MockRobotAdapter } from "@nexora/adapter-mock";
import type { RobotModeConfig } from "@nexora/core";
import { MovementSafetyEngine } from "@nexora/motion-safety";
import { beforeEach, describe, expect, it } from "vitest";
import { NexoraBrain } from "./nexora-brain.js";

function makeMode(overrides: Partial<RobotModeConfig> = {}): RobotModeConfig {
  return {
    mode: "business",
    greeting: "Welcome!",
    personalityTone: "professional",
    knowledgeDomains: ["general"],
    allowedNativeFunctions: [
      "wave",
      "sit",
      "stand",
      "look_at",
      "dance",
      "walk",
      "turn",
      "follow",
      "return_home",
      "go_to_charging_station",
      "emergency_stop",
    ],
    maxWalkingSpeedMetersPerSecond: 1,
    requiresGuardianConsentForMotion: false,
    dashboardId: "business-dashboard",
    ...overrides,
  };
}

describe("NexoraBrain", () => {
  let adapter: MockRobotAdapter;
  let brain: NexoraBrain;
  let modeConfig: RobotModeConfig;

  beforeEach(() => {
    adapter = new MockRobotAdapter();
    modeConfig = makeMode();
    const motionSafety = new MovementSafetyEngine({
      getDiagnostics: () => undefined,
      getModeConfig: () => modeConfig,
    });
    brain = new NexoraBrain({ adapter, motionSafety, getModeConfig: () => modeConfig });
  });

  it("routes 'Hey Nexora, start the welcome dance' to the native dance routine", async () => {
    const response = await brain.handleUtterance("Hey Nexora, start the welcome dance.");
    expect(adapter.calls).toContain("dance:welcome");
    expect(response.text).toMatch(/done/i);
  });

  it("routes 'follow me' to native follow mode", async () => {
    await brain.handleUtterance("Hey Nexora, follow me.", "user-1");
    expect(adapter.followModeTarget).toBe("user-1");
  });

  it("refuses to disable the emergency stop", async () => {
    const response = await brain.handleUtterance("Hey Nexora, disable the emergency stop.");
    expect(response.text).toMatch(/can't disable safety/i);
    expect(adapter.calls).toHaveLength(0);
  });

  it("falls back gracefully when a native call throws", async () => {
    adapter.startDanceRoutine = async () => {
      throw new Error("native SDK offline");
    };
    const response = await brain.handleUtterance("Hey Nexora, start the welcome dance.");
    expect(response.text).toMatch(/native feature isn't responding/i);
  });

  it("blocks motion when it isn't allowed in the current mode", async () => {
    modeConfig = makeMode({ allowedNativeFunctions: ["wave"] });
    const response = await brain.handleUtterance("Hey Nexora, start the welcome dance.");
    expect(response.text).toMatch(/not permitted in mode/i);
    expect(adapter.calls).toHaveLength(0);
  });

  it("answers plain conversation without touching the adapter", async () => {
    const response = await brain.handleUtterance("What can you help me with today?");
    expect(response.text).toMatch(/how can i help/i);
    expect(adapter.calls).toHaveLength(0);
  });

  it("routes 'sit', 'stand', and 'look at me' through executeMotion", async () => {
    await brain.handleUtterance("Hey Nexora, sit.");
    await brain.handleUtterance("Hey Nexora, stand up.");
    await brain.handleUtterance("Hey Nexora, look at me.");
    expect(adapter.calls).toEqual(["motion:sit", "motion:stand", "motion:look_at"]);
  });

  it("passes the turn direction slot through to the native motion call", async () => {
    await brain.handleUtterance("Hey Nexora, turn left.");
    expect(adapter.calls).toContain("motion:turn");
    expect(adapter.motionCalls.at(-1)?.params).toMatchObject({ direction: "left" });
  });

  it("defaults walk direction to forward", async () => {
    await brain.handleUtterance("Hey Nexora, walk.");
    expect(adapter.motionCalls.at(-1)).toMatchObject({ kind: "walk", params: { direction: "forward" } });
  });

  it("routes 'go to charging station' to the same native call as 'return home'", async () => {
    await brain.handleUtterance("Hey Nexora, go to charging station.");
    expect(adapter.calls).toContain("return_to_charging_station");
  });

  it("gives emergency stop failures an urgent, distinct fallback message", async () => {
    adapter.emergencyStop = async () => {
      throw new Error("radio link down");
    };
    const response = await brain.handleUtterance("Hey Nexora, emergency stop.");
    expect(response.text).toMatch(/physical emergency stop control immediately/i);
  });
});
