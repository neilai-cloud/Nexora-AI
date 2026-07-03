import { describe, expect, it } from "vitest";
import type { DeviceDiagnostics, RobotModeConfig } from "@nexora/core";
import { MovementSafetyEngine } from "./movement-safety-engine.js";

function makeDiagnostics(overrides: Partial<DeviceDiagnostics> = {}): DeviceDiagnostics {
  return {
    robotId: "tp01-001",
    firmwareVersion: "1.0.0",
    batteryPercent: 80,
    isCharging: false,
    temperatureCelsius: 35,
    jointHealth: {},
    networkOnline: true,
    lastSelfTestAt: new Date().toISOString(),
    emergencyStopEngaged: false,
    ...overrides,
  };
}

function makeMode(overrides: Partial<RobotModeConfig> = {}): RobotModeConfig {
  return {
    mode: "business",
    greeting: "Welcome!",
    personalityTone: "professional",
    knowledgeDomains: ["general"],
    allowedNativeFunctions: ["wave", "dance", "walk", "turn", "follow"],
    maxWalkingSpeedMetersPerSecond: 1,
    requiresGuardianConsentForMotion: false,
    dashboardId: "business-dashboard",
    ...overrides,
  };
}

describe("MovementSafetyEngine", () => {
  it("always allows emergency_stop even if e-stop is already engaged", () => {
    const engine = new MovementSafetyEngine({
      getDiagnostics: () => makeDiagnostics({ emergencyStopEngaged: true }),
      getModeConfig: () => makeMode(),
    });
    const verdict = engine.evaluate({ kind: "emergency_stop", requestedBy: "voice", robotId: "tp01-001" });
    expect(verdict.allowed).toBe(true);
  });

  it("blocks all non-e-stop motion while e-stop is engaged", () => {
    const engine = new MovementSafetyEngine({
      getDiagnostics: () => makeDiagnostics({ emergencyStopEngaged: true }),
      getModeConfig: () => makeMode(),
    });
    const verdict = engine.evaluate({ kind: "dance", requestedBy: "voice", robotId: "tp01-001" });
    expect(verdict.allowed).toBe(false);
  });

  it("blocks speeds above the mode's walking speed limit", () => {
    const engine = new MovementSafetyEngine({
      getDiagnostics: () => makeDiagnostics(),
      getModeConfig: () => makeMode({ maxWalkingSpeedMetersPerSecond: 0.5 }),
    });
    const verdict = engine.evaluate({
      kind: "walk",
      params: { speedMetersPerSecond: 2 },
      requestedBy: "voice",
      robotId: "tp01-001",
    });
    expect(verdict.allowed).toBe(false);
    expect(verdict.reason).toMatch(/exceeds mode limit/);
  });

  it("requires guardian consent for voice-triggered motion when the mode demands it", () => {
    const engine = new MovementSafetyEngine({
      getDiagnostics: () => makeDiagnostics(),
      getModeConfig: () => makeMode({ requiresGuardianConsentForMotion: true }),
    });
    const withoutConsent = engine.evaluate({ kind: "dance", requestedBy: "voice", robotId: "tp01-001" });
    expect(withoutConsent.allowed).toBe(false);

    const withConsent = engine.evaluate({
      kind: "dance",
      params: { consentGiven: true },
      requestedBy: "voice",
      robotId: "tp01-001",
    });
    expect(withConsent.allowed).toBe(true);
  });

  it("only allows returning to the charging station when battery is critically low", () => {
    const engine = new MovementSafetyEngine({
      getDiagnostics: () => makeDiagnostics({ batteryPercent: 3 }),
      getModeConfig: () => makeMode(),
    });
    expect(engine.evaluate({ kind: "dance", requestedBy: "voice", robotId: "tp01-001" }).allowed).toBe(false);
    expect(
      engine.evaluate({ kind: "go_to_charging_station", requestedBy: "voice", robotId: "tp01-001" }).allowed,
    ).toBe(true);
  });

  it("rejects motions not whitelisted for the current mode", () => {
    const engine = new MovementSafetyEngine({
      getDiagnostics: () => makeDiagnostics(),
      getModeConfig: () => makeMode({ allowedNativeFunctions: ["wave"] }),
    });
    const verdict = engine.evaluate({ kind: "dance", requestedBy: "voice", robotId: "tp01-001" });
    expect(verdict.allowed).toBe(false);
    expect(verdict.reason).toMatch(/not permitted in mode/);
  });
});
