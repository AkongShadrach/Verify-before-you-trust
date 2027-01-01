import {
  runOfflineCoach,
  type CoachInput,
  type CoachResponse,
} from "./offline-coach";

/**
 * Provider-independent execution contract.
 * Provider selection remains server-side; request data cannot choose an adapter.
 */
export type CoachEngineAdapter = {
  id: string;
  charged: boolean;
  execute(input: CoachInput): Promise<CoachResponse> | CoachResponse;
};

export type CoachGatewayResult = {
  result: CoachResponse;
  engine: string;
  charged: boolean;
};

/** Rules-based fallback. It never invokes a paid provider. */
export const offlineCoachAdapter: CoachEngineAdapter = {
  id: "cybakong-offline-knowledge",
  charged: false,
  execute: runOfflineCoach,
};

/**
 * Shared execution boundary for Coach capabilities.
 * Specialist adapters can be introduced here after their safety and release
 * requirements are met, without changing the public API response contract.
 */
export async function runCoachGateway(
  input: CoachInput,
  adapter: CoachEngineAdapter = offlineCoachAdapter,
): Promise<CoachGatewayResult> {
  const result = await adapter.execute(input);

  return {
    result,
    engine: adapter.id,
    charged: adapter.charged,
  };
}
