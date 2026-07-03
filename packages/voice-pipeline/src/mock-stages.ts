import type { SpeechResponse, TranscriptEvent, WakeWordEvent } from "@nexora/core";
import type { AudioFrame, NoiseReducer, SpeakerOutput, SpeechRecognizer, SpeechSynthesizer, WakeWordDetector } from "./stages.js";

interface MockFrameData {
  wakePhrase?: string;
  transcriptChunk?: string;
  isFinal?: boolean;
}

export function mockFrame(data: MockFrameData): AudioFrame {
  return { sampleRate: 16000, data };
}

export class MockWakeWordDetector implements WakeWordDetector {
  constructor(private readonly phrase = "hey nexora") {}

  detect(frame: AudioFrame): WakeWordEvent | null {
    const data = frame.data as MockFrameData;
    if (data.wakePhrase && data.wakePhrase.toLowerCase() === this.phrase) {
      return { detectedAt: new Date().toISOString(), phrase: data.wakePhrase, confidence: 0.99 };
    }
    return null;
  }
}

export class MockNoiseReducer implements NoiseReducer {
  clean(frame: AudioFrame): AudioFrame {
    return frame;
  }
}

export class MockSpeechRecognizer implements SpeechRecognizer {
  private buffer = "";

  pushFrame(frame: AudioFrame): TranscriptEvent | null {
    const data = frame.data as MockFrameData;
    if (!data.transcriptChunk) return null;
    // Don't trim the accumulating buffer -- trimming an intermediate chunk
    // (e.g. "start the ") would eat the trailing space the next chunk
    // needs to join words on. Only the emitted event text is trimmed.
    this.buffer = `${this.buffer}${data.transcriptChunk}`;
    const isFinal = Boolean(data.isFinal);
    const event: TranscriptEvent = { text: this.buffer.trim(), isFinal };
    if (isFinal) this.buffer = "";
    return event;
  }

  reset(): void {
    this.buffer = "";
  }
}

export class MockSpeechSynthesizer implements SpeechSynthesizer {
  synthesize(response: SpeechResponse): AudioFrame {
    return { sampleRate: 16000, data: { spoken: response.text } };
  }
}

/**
 * `play()` deliberately does not auto-resolve -- like real audio
 * playback, it stays "in progress" until `finishPlayback()` is called
 * (or `interrupt()` cuts it short). That gives tests a deterministic
 * window to exercise barge-in instead of racing microtask timing.
 */
export class MockSpeakerOutput implements SpeakerOutput {
  playing = false;
  readonly played: AudioFrame[] = [];
  interruptedCount = 0;
  private pendingResolve: (() => void) | null = null;

  play(frame: AudioFrame): Promise<void> {
    this.playing = true;
    this.played.push(frame);
    return new Promise((resolve) => {
      this.pendingResolve = () => {
        this.playing = false;
        this.pendingResolve = null;
        resolve();
      };
    });
  }

  finishPlayback(): void {
    this.pendingResolve?.();
  }

  async interrupt(): Promise<void> {
    if (this.playing) this.interruptedCount += 1;
    this.playing = false;
    this.pendingResolve = null;
  }
}
