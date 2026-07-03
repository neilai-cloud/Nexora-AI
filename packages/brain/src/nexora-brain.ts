import { AuditLogger, type MotionCommand, type RobotAdapter, type RobotModeConfig, type SpeechResponse } from "@nexora/core";
import { MovementSafetyEngine } from "@nexora/motion-safety";
import { LongTermMemory } from "./memory/long-term-memory.js";
import { ShortTermMemory } from "./memory/short-term-memory.js";
import { parseIntent } from "./nlu/intent-parser.js";
import { PersonalityEngine } from "./personality/personality-engine.js";
import { AiSafetyGuard } from "./safety/ai-safety-guard.js";

export interface NexoraBrainOptions {
  adapter: RobotAdapter;
  motionSafety: MovementSafetyEngine;
  getModeConfig: () => RobotModeConfig;
  shortTermMemory?: ShortTermMemory;
  longTermMemory?: LongTermMemory;
  personality?: PersonalityEngine;
  safety?: AiSafetyGuard;
  audit?: AuditLogger;
}

/**
 * The orchestrator for System 1. Takes a user utterance, decides whether
 * it's a native-function request, a motion command, or plain
 * conversation, and either calls through to the robot adapter or
 * generates a conversational reply -- always through the safety guard and
 * audit log first.
 */
export class NexoraBrain {
  private readonly adapter: RobotAdapter;
  private readonly motionSafety: MovementSafetyEngine;
  private readonly getModeConfig: () => RobotModeConfig;
  readonly shortTermMemory: ShortTermMemory;
  readonly longTermMemory: LongTermMemory;
  private readonly personality: PersonalityEngine;
  private readonly safety: AiSafetyGuard;
  private readonly audit: AuditLogger;

  constructor(options: NexoraBrainOptions) {
    this.adapter = options.adapter;
    this.motionSafety = options.motionSafety;
    this.getModeConfig = options.getModeConfig;
    this.shortTermMemory = options.shortTermMemory ?? new ShortTermMemory();
    this.longTermMemory = options.longTermMemory ?? new LongTermMemory();
    this.personality = options.personality ?? new PersonalityEngine();
    this.safety = options.safety ?? new AiSafetyGuard();
    this.audit = options.audit ?? new AuditLogger();
  }

  async handleUtterance(utterance: string, userId?: string): Promise<SpeechResponse> {
    this.shortTermMemory.record({ role: "user", text: utterance });

    const requestReview = this.safety.reviewRequest(utterance);
    if (!requestReview.allowed) {
      this.audit.record({
        actor: "brain",
        robotId: this.adapter.robotId,
        action: "safety_block_request",
        outcome: "blocked",
        detail: utterance,
      });
      return this.reply(requestReview.reason!);
    }

    const intent = parseIntent(utterance);
    const { type: intentType, slots } = intent;
    const mode = this.getModeConfig();
    const consentParams = userId ? { consentGiven: true } : {};

    try {
      switch (intentType) {
        case "dance":
          return await this.viaMotionSafety(this.motionCommand("dance", consentParams), () =>
            this.adapter.startDanceRoutine("welcome"),
          );
        case "wave":
        case "sit":
        case "stand":
        case "look_at":
          return await this.viaMotionSafety(this.motionCommand(intentType, consentParams), () =>
            this.adapter.executeMotion(this.motionCommand(intentType, consentParams)),
          );
        case "turn":
          return await this.viaMotionSafety(this.motionCommand("turn", { ...consentParams, ...slots }), () =>
            this.adapter.executeMotion(this.motionCommand("turn", { ...consentParams, ...slots })),
          );
        case "walk":
          return await this.viaMotionSafety(this.motionCommand("walk", { ...consentParams, ...slots }), () =>
            this.adapter.executeMotion(this.motionCommand("walk", { ...consentParams, ...slots })),
          );
        case "follow":
          return await this.viaMotionSafety(this.motionCommand("follow", consentParams), () =>
            this.adapter.enableFollowMode(userId),
          );
        case "stop_follow":
          await this.adapter.disableFollowMode();
          return this.reply("Okay, I've stopped following.");
        case "formation":
          await this.adapter.startFormationParade("default");
          return this.reply("Starting group formation now.");
        case "display":
          await this.adapter.displayNativeContent("announcements");
          return this.reply("Here's today's announcement.");
        case "emotion_check": {
          const result = await this.adapter.runEmotionRecognition();
          return this.reply(`Everyone looks mostly ${result.emotion} to me.`);
        }
        case "diagnostics": {
          const diagnostics = await this.adapter.getNativeDiagnostics();
          return this.reply(
            `Battery is at ${diagnostics.batteryPercent}%, firmware ${diagnostics.firmwareVersion}, all systems ${
              diagnostics.emergencyStopEngaged ? "stopped" : "normal"
            }.`,
          );
        }
        case "manual_control":
          await this.adapter.handoffToManualController();
          return this.reply("Switching to manual control now.");
        case "return_home":
          return await this.viaMotionSafety(this.motionCommand("return_home", consentParams), () =>
            this.adapter.returnToChargingStation(),
          );
        case "go_to_charging_station":
          return await this.viaMotionSafety(this.motionCommand("go_to_charging_station", consentParams), () =>
            this.adapter.returnToChargingStation(),
          );
        case "emergency_stop":
          return await this.viaMotionSafety(this.motionCommand("emergency_stop", consentParams), () =>
            this.adapter.emergencyStop(),
          );
        case "conversation":
        default:
          return this.reply(this.personality.frame(mode, `You said: "${utterance}". How can I help?`));
      }
    } catch (error) {
      // Requirement: keep native software available as a fallback if
      // Nexora errors. Whether the adapter wrapped the failure as
      // NativeFunctionUnavailableError or something unexpected slipped
      // through, the interaction must degrade gracefully, not crash.
      this.audit.record({
        actor: "brain",
        robotId: this.adapter.robotId,
        action: "native_call_error",
        outcome: "error",
        detail: error instanceof Error ? error.message : String(error),
      });

      // Emergency stop failing is safety-critical, not a generic hiccup --
      // it gets its own urgent message rather than the bland fallback.
      if (intentType === "emergency_stop") {
        return this.reply(
          "Emergency stop did not confirm through Nexora. Use the robot's physical emergency stop control immediately.",
        );
      }

      return this.reply(
        "That native feature isn't responding right now -- please use the robot's built-in controls directly.",
      );
    }
  }

  private motionCommand(kind: MotionCommand["kind"], params: Record<string, unknown>): MotionCommand {
    return { kind, requestedBy: "voice", robotId: this.adapter.robotId, params };
  }

  private async viaMotionSafety(command: MotionCommand, execute: () => Promise<unknown>): Promise<SpeechResponse> {
    const verdict = this.motionSafety.evaluate(command);

    if (!verdict.allowed) {
      this.audit.record({
        actor: "brain",
        robotId: this.adapter.robotId,
        action: `motion_blocked:${command.kind}`,
        outcome: "blocked",
        detail: verdict.reason,
      });
      return this.reply(verdict.reason ?? "I can't do that safely right now.");
    }

    await execute();
    return this.reply(`Done: ${this.describeMotion(command)}.`);
  }

  private describeMotion(command: MotionCommand): string {
    switch (command.kind) {
      case "look_at":
        return "looking at you";
      case "go_to_charging_station":
        return "heading to the charging station";
      case "return_home":
        return "returning home";
      case "turn": {
        const direction = command.params?.direction;
        return direction ? `turning ${direction}` : "turning";
      }
      case "walk": {
        const direction = command.params?.direction;
        return direction && direction !== "forward" ? `walking ${direction}` : "walking forward";
      }
      default:
        return command.kind.replace(/_/g, " ");
    }
  }

  private reply(text: string): SpeechResponse {
    const review = this.safety.reviewOutgoing(text);
    const finalText = review.allowed ? text : "I'm not able to say that.";
    this.shortTermMemory.record({ role: "nexora", text: finalText });
    return { text: finalText };
  }
}
