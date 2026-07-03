import { describe, expect, it, vi } from "vitest";
import { Tp01Adapter } from "./tp01-adapter.js";
import type { Tp01SdkClient } from "./tp01-sdk-client.js";

function makeFakeClient(overrides: Partial<Tp01SdkClient> = {}): Tp01SdkClient {
  return {
    playDanceRoutine: vi.fn(async () => {}),
    startGroupFormation: vi.fn(async () => {}),
    setFollowMode: vi.fn(async () => {}),
    showContent: vi.fn(async () => {}),
    detectEmotion: vi.fn(async () => ({ label: "happy", score: 0.9 })),
    launchApp: vi.fn(async () => {}),
    getDiagnostics: vi.fn(async () => ({
      firmware: "1.0.0",
      batteryPct: 77,
      charging: false,
      tempC: 28,
      joints: {},
      online: true,
      lastSelfTest: "2026-01-01T00:00:00.000Z",
      estopEngaged: false,
    })),
    requestManualControl: vi.fn(async () => {}),
    goHome: vi.fn(async () => {}),
    triggerEmergencyStop: vi.fn(async () => {}),
    performMotion: vi.fn(async () => {}),
    ...overrides,
  };
}

describe("Tp01Adapter", () => {
  it("delegates startDanceRoutine to the native SDK client", async () => {
    const client = makeFakeClient();
    const adapter = new Tp01Adapter(client, "tp01-1");
    await adapter.startDanceRoutine("welcome");
    expect(client.playDanceRoutine).toHaveBeenCalledWith("welcome");
  });

  it("normalizes the SDK's free-text emotion label to Nexora's enum", async () => {
    const client = makeFakeClient({ detectEmotion: vi.fn(async () => ({ label: "Surprised", score: 0.5 })) });
    const adapter = new Tp01Adapter(client, "tp01-1");
    const result = await adapter.runEmotionRecognition();
    expect(result).toEqual({ emotion: "surprised", confidence: 0.5 });
  });

  it("normalizes native diagnostics into the shared DeviceDiagnostics shape", async () => {
    const client = makeFakeClient();
    const adapter = new Tp01Adapter(client, "tp01-1");
    const diagnostics = await adapter.getNativeDiagnostics();
    expect(diagnostics).toMatchObject({ robotId: "tp01-1", firmwareVersion: "1.0.0", batteryPercent: 77 });
  });

  it("forwards executeMotion params to the native performMotion call", async () => {
    const client = makeFakeClient();
    const adapter = new Tp01Adapter(client, "tp01-1");
    await adapter.executeMotion({ kind: "turn", requestedBy: "voice", robotId: "tp01-1", params: { direction: "left" } });
    expect(client.performMotion).toHaveBeenCalledWith("turn", { direction: "left" });
  });

  it("wraps a native SDK failure so the Brain can fall back gracefully", async () => {
    const client = makeFakeClient({ setFollowMode: vi.fn(async () => { throw new Error("bluetooth dropped"); }) });
    const adapter = new Tp01Adapter(client, "tp01-1");
    await expect(adapter.enableFollowMode()).rejects.toThrow(/fall back to the robot's built-in controls/);
  });
});
