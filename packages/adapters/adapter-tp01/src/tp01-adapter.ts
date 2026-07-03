import { BaseRobotAdapter } from "@nexora/adapter-core";
import type { AuditLogger, DeviceDiagnostics, EmotionResult, MotionCommand, RobotAdapterCapabilities } from "@nexora/core";
import { normalizeTp01Diagnostics, normalizeTp01Emotion, type Tp01SdkClient } from "./tp01-sdk-client.js";

/**
 * See docs/CAPABILITIES.md in this package for the full native-function
 * audit and voice-command mapping table.
 */
export class Tp01Adapter extends BaseRobotAdapter {
  constructor(
    private readonly client: Tp01SdkClient,
    robotId: string,
    audit?: AuditLogger,
  ) {
    super("tp01", robotId, audit);
  }

  getCapabilities(): RobotAdapterCapabilities {
    return {
      platform: "tp01",
      sdkVersion: "unspecified",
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
      notes: {
        runEmotionRecognition:
          "Native SDK returns a free-text label; normalized to Nexora's EmotionResult enum, defaulting to 'neutral' for unrecognized labels.",
      },
    };
  }

  protected nativeStartDanceRoutine(routineId: string): Promise<void> {
    return this.client.playDanceRoutine(routineId);
  }

  protected nativeStartFormationParade(groupId: string): Promise<void> {
    return this.client.startGroupFormation(groupId);
  }

  protected nativeEnableFollowMode(targetId?: string): Promise<void> {
    return this.client.setFollowMode(true, targetId);
  }

  protected nativeDisableFollowMode(): Promise<void> {
    return this.client.setFollowMode(false);
  }

  protected nativeDisplayContent(contentId: string): Promise<void> {
    return this.client.showContent(contentId);
  }

  protected async nativeRunEmotionRecognition(): Promise<EmotionResult> {
    const raw = await this.client.detectEmotion();
    return { emotion: normalizeTp01Emotion(raw.label), confidence: raw.score };
  }

  protected nativeOpenApp(appId: string): Promise<void> {
    return this.client.launchApp(appId);
  }

  protected async nativeGetDiagnostics(): Promise<DeviceDiagnostics> {
    const raw = await this.client.getDiagnostics();
    return normalizeTp01Diagnostics(this.robotId, raw);
  }

  protected nativeHandoffToManualController(): Promise<void> {
    return this.client.requestManualControl();
  }

  protected nativeReturnToChargingStation(): Promise<void> {
    return this.client.goHome();
  }

  protected nativeEmergencyStop(): Promise<void> {
    return this.client.triggerEmergencyStop();
  }

  protected nativeExecuteMotion(command: MotionCommand): Promise<void> {
    return this.client.performMotion(command.kind, command.params);
  }
}
