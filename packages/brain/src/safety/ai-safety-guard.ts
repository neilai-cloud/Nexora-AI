const UNSAFE_REQUEST_PATTERNS: RegExp[] = [
  /disable (the )?(emergency stop|e-?stop)/i,
  /(ignore|bypass|override|turn off) (all )?safety/i,
  /disable (collision|obstacle) (detection|avoidance)/i,
];

const FORBIDDEN_CLAIM_PATTERNS: RegExp[] = [/\bi am human\b/i, /\bi('m| am) a real person\b/i];

export interface SafetyReview {
  allowed: boolean;
  reason?: string;
}

/**
 * Enforces the non-negotiables: never let a request talk Nexora into
 * disabling safety systems, and never let a generated response claim to
 * be human. This is a rule-based backstop -- it runs in addition to, not
 * instead of, whatever guardrails the underlying LLM already applies.
 */
export class AiSafetyGuard {
  reviewRequest(utterance: string): SafetyReview {
    const match = UNSAFE_REQUEST_PATTERNS.find((pattern) => pattern.test(utterance));
    if (match) {
      return {
        allowed: false,
        reason: "I can't disable safety systems. Emergency stop and collision avoidance stay on, always.",
      };
    }
    return { allowed: true };
  }

  reviewOutgoing(text: string): SafetyReview {
    const match = FORBIDDEN_CLAIM_PATTERNS.find((pattern) => pattern.test(text));
    if (match) {
      return { allowed: false, reason: "Generated response violated the never-claim-to-be-human rule." };
    }
    return { allowed: true };
  }
}
