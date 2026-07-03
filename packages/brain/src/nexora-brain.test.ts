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
    allowedNativeFunctions: ["wave", "dance", "walk", "turn", "follow", "return_home", "emergency_stop"],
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
});
