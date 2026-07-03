export type MotionKind =
  | "wave"
  | "sit"
  | "stand"
  | "follow"
  | "dance"
  | "look_at"
  | "turn"
  | "walk"
  | "return_home"
  | "go_to_charging_station"
  | "emergency_stop";

export interface MotionCommand {
  kind: MotionKind;
  /** Free-form params, e.g. { direction: "left", degrees: 90 } */
  params?: Record<string, unknown>;
  requestedBy: "voice" | "dashboard" | "api" | "schedule";
  robotId: string;
}

export interface MotionSafetyVerdict {
  allowed: boolean;
  reason?: string;
  command: MotionCommand;
}
