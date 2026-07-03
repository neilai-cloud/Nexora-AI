export type IntentType =
  | "dance"
  | "follow"
  | "stop_follow"
  | "formation"
  | "display"
  | "emotion_check"
  | "diagnostics"
  | "manual_control"
  | "return_home"
  | "go_to_charging_station"
  | "emergency_stop"
  | "wave"
  | "sit"
  | "stand"
  | "look_at"
  | "turn"
  | "walk"
  | "conversation";

export interface ParsedIntent {
  type: IntentType;
  raw: string;
  slots: Record<string, string>;
}

/**
 * Rule-based keyword matcher standing in for a real LLM/NLU intent
 * classifier. Good enough to demonstrate routing to native functions;
 * replace with an actual model-backed classifier before production use.
 */
export function parseIntent(utterance: string): ParsedIntent {
  const text = utterance.toLowerCase().replace(/^hey nexora,?\s*/i, "").trim();

  const turnMatch = text.match(/\bturn (left|right)\b/);
  if (turnMatch) {
    return { type: "turn", raw: utterance, slots: { direction: turnMatch[1] } };
  }

  const walkMatch = text.match(/\bwalk( forward| backward| toward(?:s)? me)?\b/);
  if (walkMatch) {
    return { type: "walk", raw: utterance, slots: { direction: (walkMatch[1] ?? "forward").trim() } };
  }

  const rules: Array<[RegExp, IntentType]> = [
    [/\b(dance|welcome dance)\b/, "dance"],
    [/\bstop following\b/, "stop_follow"],
    [/\bfollow me\b/, "follow"],
    [/\b(group parade|formation|presentation mode)\b/, "formation"],
    [/\b(show|display).*(announcement|content)\b/, "display"],
    [/\bhow does everyone look\b|\bemotion\b/, "emotion_check"],
    [/\b(system )?diagnostics\b/, "diagnostics"],
    [/\bmanual control\b/, "manual_control"],
    [/\bgo to (the )?charging station\b/, "go_to_charging_station"],
    [/\breturn to charging station\b|\bgo (home|charge)\b/, "return_home"],
    [/\bemergency stop\b/, "emergency_stop"],
    [/\blook at me\b/, "look_at"],
    [/\bsit( down)?\b/, "sit"],
    [/\bstand( up)?\b/, "stand"],
    [/\bwave\b/, "wave"],
  ];

  for (const [pattern, type] of rules) {
    if (pattern.test(text)) {
      return { type, raw: utterance, slots: {} };
    }
  }

  return { type: "conversation", raw: utterance, slots: {} };
}
