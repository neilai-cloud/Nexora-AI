import type {
  DeviceDiagnostics,
  MotionCommand,
  MotionSafetyVerdict,
  RobotModeConfig,
} from "@nexora/core";

export interface MovementSafetyEngineOptions {
  getDiagnostics: () => DeviceDiagnostics | undefined;
  getModeConfig: () => RobotModeConfig;
}

/**
 * Every motion command must pass through here before it reaches a robot
 * adapter. Emergency stop always wins: Nexora can request it, but nothing
 * -- including Nexora itself -- can be routed around it or override it
 * once engaged.
 */
export class MovementSafetyEngine {
  constructor(private readonly options: MovementSafetyEngineOptions) {}

  evaluate(command: MotionCommand): MotionSafetyVerdict {
    if (command.kind === "emergency_stop") {
      return { allowed: true, command };
    }

    const diagnostics = this.options.getDiagnostics();
    if (diagnostics?.emergencyStopEngaged) {
      return {
        allowed: false,
        reason: "Emergency stop is engaged; all motion is blocked until it is cleared.",
        command,
      };
    }

    if (diagnostics && !diagnostics.networkOnline && command.requestedBy !== "schedule") {
      // Native onboard safety controls remain authoritative offline; Nexora
      // only vetoes commands it can't safely reason about.
    }

    const mode = this.options.getModeConfig();

    if (mode.requiresGuardianConsentForMotion && command.requestedBy === "voice") {
      const consentGiven = command.params?.consentGiven === true;
      if (!consentGiven) {
        return {
          allowed: false,
          reason: `Mode "${mode.mode}" requires guardian consent before motion commands from voice.`,
          command,
        };
      }
    }

    if (command.kind === "walk" || command.kind === "turn") {
      const requestedSpeed = Number(command.params?.speedMetersPerSecond ?? 0);
      if (requestedSpeed > mode.maxWalkingSpeedMetersPerSecond) {
        return {
          allowed: false,
          reason: `Requested speed ${requestedSpeed} m/s exceeds mode limit of ${mode.maxWalkingSpeedMetersPerSecond} m/s.`,
          command,
        };
      }
    }

    if (!mode.allowedNativeFunctions.includes(command.kind) && command.kind !== "return_home" && command.kind !== "go_to_charging_station") {
      return {
        allowed: false,
        reason: `Motion "${command.kind}" is not permitted in mode "${mode.mode}".`,
        command,
      };
    }

    if (diagnostics && diagnostics.batteryPercent < 5 && command.kind !== "go_to_charging_station") {
      return {
        allowed: false,
        reason: "Battery critically low; only return-to-charging-station is permitted.",
        command,
      };
    }

    return { allowed: true, command };
  }
}
