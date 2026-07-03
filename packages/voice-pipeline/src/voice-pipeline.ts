import type { SpeechResponse } from "@nexora/core";
import type { AudioFrame, NoiseReducer, SpeakerOutput, SpeechRecognizer, SpeechSynthesizer, WakeWordDetector } from "./stages.js";

export type VoicePipelineState = "sleeping" | "listening" | "responding";

export interface VoicePipelineOptions {
  wakeWordDetector: WakeWordDetector;
  noiseReducer: NoiseReducer;
  speechRecognizer: SpeechRecognizer;
  speechSynthesizer: SpeechSynthesizer;
  speakerOutput: SpeakerOutput;
  onUtterance: (text: string) => Promise<SpeechResponse>;
  /** How many silent frames to stay in multi-turn mode (no wake word needed) before sleeping again. */
  multiTurnWindowFrames?: number;
}

/**
 * System 4. Wake word -> noise reduction -> streaming ASR -> Brain ->
 * TTS -> speaker, with support for barge-in (the user interrupting
 * playback) and multi-turn conversation (no repeated wake word needed
 * right after Nexora finishes speaking).
 */
export class VoicePipeline {
  private state: VoicePipelineState = "sleeping";
  private framesSinceActivity = 0;
  private responseGeneration = 0;

  constructor(private readonly options: VoicePipelineOptions) {}

  get currentState(): VoicePipelineState {
    return this.state;
  }

  async processFrame(frame: AudioFrame): Promise<SpeechResponse | null> {
    const cleaned = this.options.noiseReducer.clean(frame);

    if (this.state === "responding") {
      const bargeIn = this.options.wakeWordDetector.detect(cleaned) !== null || this.hasSpeech(cleaned);
      if (!bargeIn) return null;
      await this.options.speakerOutput.interrupt();
      this.responseGeneration += 1;
      this.state = "listening";
      this.options.speechRecognizer.reset();
      this.framesSinceActivity = 0;
    }

    if (this.state === "sleeping") {
      const wake = this.options.wakeWordDetector.detect(cleaned);
      if (wake) {
        this.state = "listening";
        this.framesSinceActivity = 0;
      }
      return null;
    }

    const transcript = this.options.speechRecognizer.pushFrame(cleaned);
    if (!transcript) {
      this.framesSinceActivity += 1;
      const window = this.options.multiTurnWindowFrames ?? 10;
      if (this.framesSinceActivity > window) {
        this.state = "sleeping";
      }
      return null;
    }

    this.framesSinceActivity = 0;
    if (!transcript.isFinal) {
      return null;
    }

    this.state = "responding";
    const generation = ++this.responseGeneration;
    const response = await this.options.onUtterance(transcript.text);
    const audio = this.options.speechSynthesizer.synthesize(response);

    void this.options.speakerOutput.play(audio).then(() => {
      if (this.responseGeneration === generation && this.state === "responding") {
        this.state = "listening";
        this.framesSinceActivity = 0;
      }
    });

    return response;
  }

  private hasSpeech(frame: AudioFrame): boolean {
    const data = frame.data as { transcriptChunk?: string } | undefined;
    return Boolean(data?.transcriptChunk);
  }
}
