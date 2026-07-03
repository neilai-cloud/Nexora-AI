export interface AuditEntry {
  timestamp: string;
  actor: "brain" | "dashboard" | "developer_cli" | "api";
  robotId: string;
  action: string;
  outcome: "ok" | "blocked" | "error";
  detail?: string;
}

/**
 * Every command that crosses the Nexora -> native SDK boundary must be
 * logged here (function-preservation requirement #10). In-memory by
 * default; swap the `sink` for one that ships to the enterprise cloud.
 */
export class AuditLogger {
  private readonly entries: AuditEntry[] = [];

  constructor(private readonly sink: (entry: AuditEntry) => void = () => {}) {}

  record(entry: Omit<AuditEntry, "timestamp">): AuditEntry {
    const full: AuditEntry = { ...entry, timestamp: new Date().toISOString() };
    this.entries.push(full);
    this.sink(full);
    return full;
  }

  history(): readonly AuditEntry[] {
    return this.entries;
  }
}
