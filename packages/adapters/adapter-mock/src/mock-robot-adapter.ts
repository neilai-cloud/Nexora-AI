import { BaseRobotAdapter } from "@nexora/adapter-core";
import type { AuditLogger, DeviceDiagnostics, EmotionResult, MotionCommand, RobotAdapterCapabilities } from "@nexora/core";

/**
 * "Mock Robot" for the developer simulator and tests. No real hardware,
 * no real SDK -- just enough behavior to exercise the Brain, the Motion
 * Safety Engine, and the Voice Pipeline end to end.
 */
export class MockRobotAdapter extends BaseRobotAdapter {
  emergencyStopEngaged = false;
  batteryPercent = 90;
  followModeTarget: string | undefined;
  readonly calls: string[] = [];
  readonly motionCalls: MotionCommand[] = [];

  constructor(robotId = "mock-001", audit?: AuditLogger) {
    super("mock", robotId, audit);
  }

  getAuditLogger(): AuditLogger {
    return this.audit;
  }

  getCapabilities(): RobotAdapterCapabilities {
    return {
      platform: "mock",
      sdkVersion: "0.0.0-simulated",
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

  protected async nativeStartDanceRoutine(routineId: string): Promise<void> {
    this.calls.push(`dance:${routineId}`);
  }

  protected async nativeStartFormationParade(groupId: string): Promise<void> {
    this.calls.push(`formation:${groupId}`);
  }

  protected async nativeEnableFollowMode(targetId?: string): Promise<void> {
    this.followModeTarget = targetId ?? "nearest_person";
    this.calls.push(`follow:${this.followModeTarget}`);
  }

  protected async nativeDisableFollowMode(): Promise<void> {
    this.followModeTarget = undefined;
    this.calls.push("follow:disabled");
  }

  protected async nativeDisplayContent(contentId: string): Promise<void> {
    this.calls.push(`display:${contentId}`);
  }

  protected async nativeRunEmotionRecognition(): Promise<EmotionResult> {
    this.calls.push("emotion_recognition");
    return { emotion: "happy", confidence: 0.87 };
  }

  protected async nativeOpenApp(appId: string): Promise<void> {
    this.calls.push(`open_app:${appId}`);
  }

  protected async nativeGetDiagnostics(): Promise<DeviceDiagnostics> {
    return {
      robotId: this.robotId,
      firmwareVersion: "0.0.0-simulated",
      batteryPercent: this.batteryPercent,
      isCharging: false,
      temperatureCelsius: 30,
      jointHealth: {},
      networkOnline: true,
      lastSelfTestAt: new Date().toISOString(),
      emergencyStopEngaged: this.emergencyStopEngaged,
    };
  }

  protected async nativeHandoffToManualController(): Promise<void> {
    this.calls.push("manual_handoff");
  }

  protected async nativeReturnToChargingStation(): Promise<void> {
    this.calls.push("return_to_charging_station");
  }

  protected async nativeEmergencyStop(): Promise<void> {
    this.emergencyStopEngaged = true;
    this.calls.push("emergency_stop");
  }

  protected async nativeExecuteMotion(command: MotionCommand): Promise<void> {
    this.calls.push(`motion:${command.kind}`);
    this.motionCalls.push(command);
  }
}
