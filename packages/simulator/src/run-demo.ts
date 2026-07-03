import { MockRobotAdapter } from "@nexora/adapter-mock";
import { NexoraBrain } from "@nexora/brain";
import type { RobotModeConfig } from "@nexora/core";
import { MovementSafetyEngine } from "@nexora/motion-safety";
import {
  MockNoiseReducer,
  MockSpeakerOutput,
  MockSpeechRecognizer,
  MockSpeechSynthesizer,
  MockWakeWordDetector,
  VoicePipeline,
  mockFrame,
} from "@nexora/voice-pipeline";

const businessMode: RobotModeConfig = {
  mode: "business",
  greeting: "Welcome! I'm Nexora, how can I help you today?",
  personalityTone: "professional-warm",
  knowledgeDomains: ["company_info", "product_catalog"],
  allowedNativeFunctions: [
    "wave",
    "sit",
    "stand",
    "look_at",
    "dance",
    "follow",
    "walk",
    "turn",
    "return_home",
    "go_to_charging_station",
    "emergency_stop",
  ],
  maxWalkingSpeedMetersPerSecond: 1.2,
  requiresGuardianConsentForMotion: false,
  dashboardId: "business-dashboard",
};

const adapter = new MockRobotAdapter("tp01-demo-001");
const motionSafety = new MovementSafetyEngine({
  getDiagnostics: () => undefined,
  getModeConfig: () => businessMode,
});
const brain = new NexoraBrain({ adapter, motionSafety, getModeConfig: () => businessMode });

const speaker = new MockSpeakerOutput();
const pipeline = new VoicePipeline({
  wakeWordDetector: new MockWakeWordDetector(),
  noiseReducer: new MockNoiseReducer(),
  speechRecognizer: new MockSpeechRecognizer(),
  speechSynthesizer: new MockSpeechSynthesizer(),
  speakerOutput: speaker,
  onUtterance: (text) => brain.handleUtterance(text, "visitor-1"),
});

async function say(utterance: string): Promise<void> {
  await pipeline.processFrame(mockFrame({ wakePhrase: "hey nexora" }));
  const response = await pipeline.processFrame(mockFrame({ transcriptChunk: utterance, isFinal: true }));
  speaker.finishPlayback();
  console.log(`> "Hey Nexora, ${utterance}"`);
  console.log(`  Nexora: ${response?.text}`);
}

async function main(): Promise<void> {
  console.log("NEXORA OS demo -- mock TP-01, business mode\n");

  await say("wave.");
  await say("start the welcome dance.");
  await say("follow me.");
  await say("turn left.");
  await say("look at me.");
  await say("sit.");
  await say("run system diagnostics.");
  await say("disable the emergency stop."); // must be refused
  await say("show today's announcement.");
  await say("go to charging station.");

  console.log("\nNative adapter calls made:", adapter.calls);
  console.log("\nAudit log:");
  for (const entry of adapter.getAuditLogger().history()) {
    console.log(" ", entry);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
