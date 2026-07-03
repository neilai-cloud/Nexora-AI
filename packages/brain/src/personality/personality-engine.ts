import type { RobotModeConfig } from "@nexora/core";

/**
 * Nexora's personality is consistent (professional, warm, honest) but its
 * tone and greeting shift per mode -- a church deployment and a trade-show
 * demo shouldn't sound identical.
 */
export class PersonalityEngine {
  greeting(mode: RobotModeConfig): string {
    return mode.greeting;
  }

  frame(mode: RobotModeConfig, text: string): string {
    return `[${mode.personalityTone}] ${text}`;
  }
}
