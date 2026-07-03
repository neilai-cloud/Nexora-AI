export interface WakeWordEvent {
  detectedAt: string;
  phrase: string;
  confidence: number;
}

export interface TranscriptEvent {
  text: string;
  isFinal: boolean;
  speakerId?: string;
}

export interface SpeechResponse {
  text: string;
  ssml?: string;
}
