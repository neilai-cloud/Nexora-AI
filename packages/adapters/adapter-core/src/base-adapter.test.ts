import type { AuditEntry, DeviceDiagnostics, EmotionResult, MotionCommand, RobotAdapterCapabilities } from "@nexora/core";
import { AuditLogger } from "@nexora/core";
import { beforeEach, describe, expect, it } from "vitest";
import { BaseRobotAdapter, NativeFunctionUnavailableError } from "./base-adapter.js";

/** Minimal concrete adapter for exercising BaseRobotAdapter's cross-cutting behavior. */
class StubAdapter extends BaseRobotAdapter {
  shouldFail = false;
  emergencyStopShouldFail = false;

  getCapabilities(): RobotAdapterCapabilities {
    return {
      platform: "stub",
      sdkVersion: "0.0.0",
      support: {
        startDanceRoutine: "full",
        startFormationParade: "full",
        enableFollowMode: "full",
        disableFollowMode: "full",
        displayNativeContent: "full",
        runEmotionRecognition: "full",
        openNativeApp: "full",
        getNativeDiagnostics: "full",
        handoffToManualController: "full",
        returnToChargingStation: "full",
        emergencyStop: "full",
        executeMotion: "full",
      },
    };
  }

  protected async nativeStartDanceRoutine(): Promise<void> {
    if (this.shouldFail) throw new Error("sdk offline");
  }
  protected async nativeStartFormationParade(): Promise<void> {}
  protected async nativeEnableFollowMode(): Promise<void> {}
  protected async nativeDisableFollowMode(): Promise<void> {}
  protected async nativeDisplayContent(): Promise<void> {}
  protected async nativeRunEmotionRecognition(): Promise<EmotionResult> {
    return { emotion: "neutral", confidence: 1 };
  }
  protected async nativeOpenApp(): Promise<void> {}
  protected async nativeGetDiagnostics(): Promise<DeviceDiagnostics> {
    return {
      robotId: this.robotId,
      firmwareVersion: "0.0.0",
      batteryPercent: 100,
      isCharging: false,
      temperatureCelsius: 20,
      jointHealth: {},
      networkOnline: true,
      lastSelfTestAt: new Date().toISOString(),
      emergencyStopEngaged: false,
    };
  }
  protected async nativeHandoffToManualController(): Promise<void> {}
  protected async nativeReturnToChargingStation(): Promise<void> {}
  protected async nativeEmergencyStop(): Promise<void> {
    if (this.emergencyStopShouldFail) throw new Error("e-stop relay unresponsive");
  }
  protected async nativeExecuteMotion(): Promise<void> {}
}

describe("BaseRobotAdapter", () => {
  let entries: AuditEntry[];
  let audit: AuditLogger;
  let adapter: StubAdapter;

  beforeEach(() => {
    entries = [];
    audit = new AuditLogger((entry) => entries.push(entry));
    adapter = new StubAdapter("stub", "robot-1", audit);
  });

  it("logs a successful native call as ok", async () => {
    await adapter.startDanceRoutine("welcome");
    expect(entries).toContainEqual(
      expect.objectContaining({ action: "startDanceRoutine", outcome: "ok", robotId: "robot-1" }),
    );
  });

  it("wraps a failing native call in NativeFunctionUnavailableError and logs it", async () => {
    adapter.shouldFail = true;
    await expect(adapter.startDanceRoutine("welcome")).rejects.toBeInstanceOf(NativeFunctionUnavailableError);
    expect(entries).toContainEqual(
      expect.objectContaining({ action: "startDanceRoutine", outcome: "error", robotId: "robot-1" }),
    );
  });

  it("names the failed function on NativeFunctionUnavailableError", async () => {
    adapter.shouldFail = true;
    try {
      await adapter.startDanceRoutine("welcome");
      expect.unreachable("expected startDanceRoutine to throw");
    } catch (error) {
      expect(error).toBeInstanceOf(NativeFunctionUnavailableError);
      expect((error as NativeFunctionUnavailableError).functionName).toBe("startDanceRoutine");
    }
  });

  it("never wraps emergencyStop failures in NativeFunctionUnavailableError -- it rethrows raw", async () => {
    adapter.emergencyStopShouldFail = true;
    await expect(adapter.emergencyStop()).rejects.not.toBeInstanceOf(NativeFunctionUnavailableError);
    await expect(adapter.emergencyStop()).rejects.toThrow("e-stop relay unresponsive");
    expect(entries).toContainEqual(
      expect.objectContaining({ action: "emergencyStop", outcome: "error", robotId: "robot-1" }),
    );
  });

  it("logs successful emergencyStop calls", async () => {
    await adapter.emergencyStop();
    expect(entries).toContainEqual(
      expect.objectContaining({ action: "emergencyStop", outcome: "ok", robotId: "robot-1" }),
    );
  });

  it("passes the full MotionCommand through to executeMotion", async () => {
    const command: MotionCommand = { kind: "wave", requestedBy: "voice", robotId: "robot-1" };
    await expect(adapter.executeMotion(command)).resolves.toBeUndefined();
  });
});
