import type { SpeechResponse, TranscriptEvent, WakeWordEvent } from "@nexora/core";

/**
 * Opaque audio buffer. Real implementations carry PCM samples; this
 * package's mock stages carry test-only metadata instead so the
 * orchestrator (streaming, barge-in, multi-turn) can be exercised without
 * a real wake-word/ASR/TTS stack wired in.
 */
export interface AudioFrame {
  sampleRate: number;
  data: unknown;
}

export interface WakeWordDetector {
  detect(frame: AudioFrame): WakeWordEvent | null;
}

export interface NoiseReducer {
  clean(frame: AudioFrame): AudioFrame;
}

/** Streaming ASR: feed frames in, get partial/final transcripts out as they become available. */
export interface SpeechRecognizer {
  pushFrame(frame: AudioFrame): TranscriptEvent | null;
  reset(): void;
}

export interface SpeechSynthesizer {
  synthesize(response: SpeechResponse): AudioFrame;
}

export interface SpeakerOutput {
  play(frame: AudioFrame): Promise<void>;
  /** Cuts off playback immediately -- required for natural interruptions (barge-in). */
  interrupt(): Promise<void>;
}
