import {
  AuditLogger,
  type DeviceDiagnostics,
  type EmotionResult,
  type MotionCommand,
  type NativeRobotFunctionBridge,
  type RobotAdapter,
  type RobotAdapterCapabilities,
} from "@nexora/core";

/**
 * Thrown when a native SDK call fails. Callers (the Brain) should catch
 * this and fall back to telling the user to use the robot's native
 * controls directly -- Nexora must never be a single point of failure
 * for capabilities the manufacturer already shipped.
 */
export class NativeFunctionUnavailableError extends Error {
  constructor(
    public readonly functionName: keyof NativeRobotFunctionBridge,
    cause: unknown,
  ) {
    super(
      `Native function "${functionName}" failed; fall back to the robot's built-in controls. Cause: ${String(cause)}`,
    );
    this.name = "NativeFunctionUnavailableError";
  }
}

/**
 * Base class for platform adapters. Wraps every bridge call with audit
 * logging and normalizes native SDK failures so the Brain can fall back
 * gracefully instead of crashing the interaction.
 */
export abstract class BaseRobotAdapter implements RobotAdapter {
  protected readonly audit: AuditLogger;

  constructor(
    public readonly platform: string,
    public readonly robotId: string,
    audit: AuditLogger = new AuditLogger(),
  ) {
    this.audit = audit;
  }

  abstract getCapabilities(): RobotAdapterCapabilities;

  protected abstract nativeStartDanceRoutine(routineId: string): Promise<void>;
  protected abstract nativeStartFormationParade(groupId: string): Promise<void>;
  protected abstract nativeEnableFollowMode(targetId?: string): Promise<void>;
  protected abstract nativeDisableFollowMode(): Promise<void>;
  protected abstract nativeDisplayContent(contentId: string): Promise<void>;
  protected abstract nativeRunEmotionRecognition(): Promise<EmotionResult>;
  protected abstract nativeOpenApp(appId: string): Promise<void>;
  protected abstract nativeGetDiagnostics(): Promise<DeviceDiagnostics>;
  protected abstract nativeHandoffToManualController(): Promise<void>;
  protected abstract nativeReturnToChargingStation(): Promise<void>;
  protected abstract nativeEmergencyStop(): Promise<void>;
  protected abstract nativeExecuteMotion(command: MotionCommand): Promise<void>;

  private async guarded<T>(name: keyof NativeRobotFunctionBridge, fn: () => Promise<T>): Promise<T> {
    try {
      const result = await fn();
      this.audit.record({ actor: "brain", robotId: this.robotId, action: name, outcome: "ok" });
      return result;
    } catch (error) {
      this.audit.record({
        actor: "brain",
        robotId: this.robotId,
        action: name,
        outcome: "error",
        detail: String(error),
      });
      throw new NativeFunctionUnavailableError(name, error);
    }
  }

  startDanceRoutine(routineId: string): Promise<void> {
    return this.guarded("startDanceRoutine", () => this.nativeStartDanceRoutine(routineId));
  }

  startFormationParade(groupId: string): Promise<void> {
    return this.guarded("startFormationParade", () => this.nativeStartFormationParade(groupId));
  }

  enableFollowMode(targetId?: string): Promise<void> {
    return this.guarded("enableFollowMode", () => this.nativeEnableFollowMode(targetId));
  }

  disableFollowMode(): Promise<void> {
    return this.guarded("disableFollowMode", () => this.nativeDisableFollowMode());
  }

  displayNativeContent(contentId: string): Promise<void> {
    return this.guarded("displayNativeContent", () => this.nativeDisplayContent(contentId));
  }

  runEmotionRecognition(): Promise<EmotionResult> {
    return this.guarded("runEmotionRecognition", () => this.nativeRunEmotionRecognition());
  }

  openNativeApp(appId: string): Promise<void> {
    return this.guarded("openNativeApp", () => this.nativeOpenApp(appId));
  }

  getNativeDiagnostics(): Promise<DeviceDiagnostics> {
    return this.guarded("getNativeDiagnostics", () => this.nativeGetDiagnostics());
  }

  handoffToManualController(): Promise<void> {
    return this.guarded("handoffToManualController", () => this.nativeHandoffToManualController());
  }

  returnToChargingStation(): Promise<void> {
    return this.guarded("returnToChargingStation", () => this.nativeReturnToChargingStation());
  }

  executeMotion(command: MotionCommand): Promise<void> {
    return this.guarded("executeMotion", () => this.nativeExecuteMotion(command));
  }

  emergencyStop(): Promise<void> {
    // Emergency stop is never swallowed into a fallback error path -- if the
    // native call fails we log it as a critical failure and rethrow as-is.
    return this.nativeEmergencyStop().then(
      () => {
        this.audit.record({ actor: "brain", robotId: this.robotId, action: "emergencyStop", outcome: "ok" });
      },
      (error) => {
        this.audit.record({
          actor: "brain",
          robotId: this.robotId,
          action: "emergencyStop",
          outcome: "error",
          detail: String(error),
        });
        throw error;
      },
    );
  }
}
