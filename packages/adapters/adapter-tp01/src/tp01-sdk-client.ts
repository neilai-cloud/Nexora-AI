import type { DeviceDiagnostics, EmotionResult, MotionCommand } from "@nexora/core";

/**
 * Shape of the real TP-01 manufacturer SDK, as seen from this adapter.
 * This file has no implementation -- it's the contract the real
 * `@tp01/robot-sdk` client must satisfy. Swap in the real client in
 * `createTp01Adapter` once it's available; nothing outside this package
 * needs to change.
 */
export interface Tp01SdkClient {
  playDanceRoutine(routineId: string): Promise<void>;
  startGroupFormation(groupId: string): Promise<void>;
  setFollowMode(enabled: boolean, targetId?: string): Promise<void>;
  showContent(contentId: string): Promise<void>;
  detectEmotion(): Promise<{ label: string; score: number }>;
  launchApp(appId: string): Promise<void>;
  getDiagnostics(): Promise<{
    firmware: string;
    batteryPct: number;
    charging: boolean;
    tempC: number;
    joints: Record<string, "ok" | "degraded" | "fault">;
    online: boolean;
    lastSelfTest: string;
    estopEngaged: boolean;
  }>;
  requestManualControl(): Promise<void>;
  goHome(): Promise<void>;
  triggerEmergencyStop(): Promise<void>;
  performMotion(kind: MotionCommand["kind"], params?: Record<string, unknown>): Promise<void>;
}

const SUPPORTED_EMOTIONS: EmotionResult["emotion"][] = [
  "happy",
  "sad",
  "angry",
  "surprised",
  "neutral",
  "confused",
  "fearful",
  "disgusted",
];

export function normalizeTp01Emotion(label: string): EmotionResult["emotion"] {
  const match = SUPPORTED_EMOTIONS.find((e) => e === label.toLowerCase());
  return match ?? "neutral";
}

export function normalizeTp01Diagnostics(
  robotId: string,
  raw: Awaited<ReturnType<Tp01SdkClient["getDiagnostics"]>>,
): DeviceDiagnostics {
  return {
    robotId,
    firmwareVersion: raw.firmware,
    batteryPercent: raw.batteryPct,
    isCharging: raw.charging,
    temperatureCelsius: raw.tempC,
    jointHealth: raw.joints,
    networkOnline: raw.online,
    lastSelfTestAt: raw.lastSelfTest,
    emergencyStopEngaged: raw.estopEngaged,
  };
}
