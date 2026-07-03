export type RobotMode =
  | "business"
  | "church"
  | "education"
  | "healthcare"
  | "hospitality"
  | "retail"
  | "manufacturing"
  | "senior_care"
  | "family"
  | "kids"
  | "home"
  | "developer"
  | "demo"
  | "trade_show";

/**
 * Each mode reconfigures the whole experience: tone, allowed native
 * functions, knowledge scope, dashboard, and movement/safety limits.
 */
export interface RobotModeConfig {
  mode: RobotMode;
  greeting: string;
  personalityTone: string;
  knowledgeDomains: string[];
  allowedNativeFunctions: string[];
  maxWalkingSpeedMetersPerSecond: number;
  requiresGuardianConsentForMotion: boolean;
  dashboardId: string;
}
