import type { RobotAdapter } from "@nexora/core";

/** Looks up the right adapter instance per robot, for fleets that mix platforms. */
export class RobotAdapterRegistry {
  private readonly adapters = new Map<string, RobotAdapter>();

  register(adapter: RobotAdapter): void {
    this.adapters.set(adapter.robotId, adapter);
  }

  get(robotId: string): RobotAdapter {
    const adapter = this.adapters.get(robotId);
    if (!adapter) {
      throw new Error(`No adapter registered for robot "${robotId}".`);
    }
    return adapter;
  }

  list(): RobotAdapter[] {
    return [...this.adapters.values()];
  }
}
