export interface DeviceDiagnostics {
  robotId: string;
  firmwareVersion: string;
  batteryPercent: number;
  isCharging: boolean;
  temperatureCelsius: number;
  jointHealth: Record<string, "ok" | "degraded" | "fault">;
  networkOnline: boolean;
  lastSelfTestAt: string;
  emergencyStopEngaged: boolean;
}

export interface EmotionResult {
  personId?: string;
  emotion:
    | "happy"
    | "sad"
    | "angry"
    | "surprised"
    | "neutral"
    | "confused"
    | "fearful"
    | "disgusted";
  confidence: number;
}
