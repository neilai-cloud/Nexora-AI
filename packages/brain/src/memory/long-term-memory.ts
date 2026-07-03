export interface UserProfile {
  userId: string;
  displayName?: string;
  facts: Record<string, string>;
  lastSeenAt?: string;
}

/**
 * Persists across sessions. In-memory by default; back this with a real
 * database in the enterprise cloud for multi-robot, multi-visit recall.
 */
export class LongTermMemory {
  private readonly profiles = new Map<string, UserProfile>();

  getOrCreate(userId: string): UserProfile {
    let profile = this.profiles.get(userId);
    if (!profile) {
      profile = { userId, facts: {} };
      this.profiles.set(userId, profile);
    }
    return profile;
  }

  remember(userId: string, key: string, value: string): void {
    const profile = this.getOrCreate(userId);
    profile.facts[key] = value;
    profile.lastSeenAt = new Date().toISOString();
  }

  recall(userId: string, key: string): string | undefined {
    return this.profiles.get(userId)?.facts[key];
  }
}
