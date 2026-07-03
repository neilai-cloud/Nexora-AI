import { describe, expect, it } from "vitest";
import { normalizeTp01Diagnostics, normalizeTp01Emotion } from "./tp01-sdk-client.js";

describe("normalizeTp01Emotion", () => {
  it("maps a recognized label case-insensitively", () => {
    expect(normalizeTp01Emotion("Happy")).toBe("happy");
    expect(normalizeTp01Emotion("ANGRY")).toBe("angry");
  });

  it("defaults unrecognized labels to neutral instead of throwing", () => {
    expect(normalizeTp01Emotion("ecstatic")).toBe("neutral");
    expect(normalizeTp01Emotion("")).toBe("neutral");
  });
});

describe("normalizeTp01Diagnostics", () => {
  it("maps every raw TP-01 diagnostics field to the Nexora shape", () => {
    const result = normalizeTp01Diagnostics("tp01-1", {
      firmware: "2.3.1",
      batteryPct: 42,
      charging: true,
      tempC: 31,
      joints: { shoulder: "ok", knee: "degraded" },
      online: true,
      lastSelfTest: "2026-01-01T00:00:00.000Z",
      estopEngaged: false,
    });

    expect(result).toEqual({
      robotId: "tp01-1",
      firmwareVersion: "2.3.1",
      batteryPercent: 42,
      isCharging: true,
      temperatureCelsius: 31,
      jointHealth: { shoulder: "ok", knee: "degraded" },
      networkOnline: true,
      lastSelfTestAt: "2026-01-01T00:00:00.000Z",
      emergencyStopEngaged: false,
    });
  });
});
