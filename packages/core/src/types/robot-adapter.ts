import type { DeviceDiagnostics, EmotionResult } from "./diagnostics.js";
import type { MotionCommand } from "./motion.js";

/**
 * Bridge between Nexora and a manufacturer's native robot SDK.
 *
 * Rule: Nexora never replaces the manufacturer's SDK. Every native capability
 * (dance, follow, group formation, display, diagnostics, manual handoff...)
 * must remain reachable through this bridge. Adapters implement this
 * interface once per robot platform (TP-01, KONKA, future Neil AI hardware)
 * and translate calls into that platform's native SDK.
 */
export interface NativeRobotFunctionBridge {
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
  /** Primitive joint/base motion (wave, sit, stand, turn, walk, look_at) that has no dedicated bridge method. */
  executeMotion(command: MotionCommand): Promise<void>;
}

export type NativeFunctionSupport = "full" | "partial" | "unavailable";

/**
 * Per-platform audit of which native functions the adapter actually backs
 * with real SDK calls, as required by the function-preservation audit.
 */
export interface RobotAdapterCapabilities {
  platform: string;
  sdkVersion: string;
  support: Record<keyof NativeRobotFunctionBridge, NativeFunctionSupport>;
  notes?: Partial<Record<keyof NativeRobotFunctionBridge, string>>;
}

/**
 * Full contract a robot adapter must satisfy: the native bridge plus
 * platform identity/capability metadata used by the fleet dashboard.
 */
export interface RobotAdapter extends NativeRobotFunctionBridge {
  readonly platform: string;
  readonly robotId: string;
  getCapabilities(): RobotAdapterCapabilities;
}
