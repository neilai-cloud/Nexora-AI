export interface ConversationTurn {
  role: "user" | "nexora";
  text: string;
  at: string;
}

/** Rolling window of the current conversation, per robot. Cleared on session end. */
export class ShortTermMemory {
  private readonly turns: ConversationTurn[] = [];

  constructor(private readonly maxTurns = 20) {}

  record(turn: Omit<ConversationTurn, "at">): void {
    this.turns.push({ ...turn, at: new Date().toISOString() });
    if (this.turns.length > this.maxTurns) {
      this.turns.shift();
    }
  }

  recent(count = this.maxTurns): ConversationTurn[] {
    return this.turns.slice(-count);
  }

  clear(): void {
    this.turns.length = 0;
  }
}
