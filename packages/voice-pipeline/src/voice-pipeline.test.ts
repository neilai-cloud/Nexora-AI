import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  MockNoiseReducer,
  MockSpeakerOutput,
  MockSpeechRecognizer,
  MockSpeechSynthesizer,
  MockWakeWordDetector,
  mockFrame,
} from "./mock-stages.js";
import { VoicePipeline } from "./voice-pipeline.js";

describe("VoicePipeline", () => {
  let speaker: MockSpeakerOutput;
  let onUtterance: ReturnType<typeof vi.fn>;
  let pipeline: VoicePipeline;

  beforeEach(() => {
    speaker = new MockSpeakerOutput();
    onUtterance = vi.fn(async (text: string) => ({ text: `you said: ${text}` }));
    pipeline = new VoicePipeline({
      wakeWordDetector: new MockWakeWordDetector(),
      noiseReducer: new MockNoiseReducer(),
      speechRecognizer: new MockSpeechRecognizer(),
      speechSynthesizer: new MockSpeechSynthesizer(),
      speakerOutput: speaker,
      onUtterance,
      multiTurnWindowFrames: 3,
    });
  });

  it("ignores speech before the wake word", async () => {
    const result = await pipeline.processFrame(mockFrame({ transcriptChunk: "hello", isFinal: true }));
    expect(result).toBeNull();
    expect(onUtterance).not.toHaveBeenCalled();
  });

  it("wakes on 'hey nexora' then responds once the transcript is final", async () => {
    await pipeline.processFrame(mockFrame({ wakePhrase: "hey nexora" }));
    expect(pipeline.currentState).toBe("listening");

    const partial = await pipeline.processFrame(mockFrame({ transcriptChunk: "start the ", isFinal: false }));
    expect(partial).toBeNull();
    expect(onUtterance).not.toHaveBeenCalled();

    const final = await pipeline.processFrame(mockFrame({ transcriptChunk: "welcome dance", isFinal: true }));
    expect(onUtterance).toHaveBeenCalledWith("start the welcome dance");
    expect(final?.text).toBe("you said: start the welcome dance");
  });

  it("supports multi-turn conversation without repeating the wake word", async () => {
    await pipeline.processFrame(mockFrame({ wakePhrase: "hey nexora" }));
    await pipeline.processFrame(mockFrame({ transcriptChunk: "hello", isFinal: true }));
    expect(pipeline.currentState).toBe("responding");

    // Once playback finishes, no wake word is required for the next turn.
    speaker.finishPlayback();
    await Promise.resolve();
    expect(pipeline.currentState).toBe("listening");

    const followUp = await pipeline.processFrame(mockFrame({ transcriptChunk: "how are you", isFinal: true }));
    expect(onUtterance).toHaveBeenCalledWith("how are you");
    expect(followUp).not.toBeNull();
  });

  it("goes back to sleeping after enough silence with no wake word", async () => {
    await pipeline.processFrame(mockFrame({ wakePhrase: "hey nexora" }));
    for (let i = 0; i < 5; i += 1) {
      await pipeline.processFrame(mockFrame({}));
    }
    expect(pipeline.currentState).toBe("sleeping");
  });

  it("interrupts playback on barge-in and starts listening again", async () => {
    await pipeline.processFrame(mockFrame({ wakePhrase: "hey nexora" }));
    await pipeline.processFrame(mockFrame({ transcriptChunk: "tell me a long story", isFinal: true }));
    expect(pipeline.currentState).toBe("responding");

    await pipeline.processFrame(mockFrame({ transcriptChunk: "actually stop", isFinal: false }));
    expect(pipeline.currentState).toBe("listening");
  });
});
