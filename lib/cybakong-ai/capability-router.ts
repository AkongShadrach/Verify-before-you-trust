import { offlineCoachAdapter } from "./coach-gateway";
import type { CoachCapability } from "./offline-coach";

/**
 * Explicit capability-to-workflow registry.
 * User input may select a capability, but never an engine or provider.
 * All six currently released experiences use the offline adapter.
 * Image analysis is intentionally absent until secure attachment handling ships.
 */
type CapabilityDefinition = {
  adapter: typeof offlineCoachAdapter;
  execution: "explicit";
};

const capabilityRegistry: Record<CoachCapability, CapabilityDefinition> = {
  ask: { adapter: offlineCoachAdapter, execution: "explicit" },
  threat: { adapter: offlineCoachAdapter, execution: "explicit" },
  personal: { adapter: offlineCoachAdapter, execution: "explicit" },
  learn: { adapter: offlineCoachAdapter, execution: "explicit" },
  incident: { adapter: offlineCoachAdapter, execution: "explicit" },
  language: { adapter: offlineCoachAdapter, execution: "explicit" },
};

export type ResolvedCoachCapability = {
  capability: CoachCapability;
  adapter: typeof offlineCoachAdapter;
};

export function resolveCoachCapability(value: unknown): ResolvedCoachCapability | null {
  if (typeof value !== "string" || !Object.prototype.hasOwnProperty.call(capabilityRegistry, value)) {
    return null;
  }

  const capability = value as CoachCapability;
  return { capability, adapter: capabilityRegistry[capability].adapter };
}

export function listCoachCapabilities(): CoachCapability[] {
  return Object.keys(capabilityRegistry) as CoachCapability[];
}
