import { prepareCoachInput } from "./input";
import { validateCoachResponse } from "./response";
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
  execute(input: CoachInput, signal?: AbortSignal): Promise<CoachResponse> | CoachResponse;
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
  signal?: AbortSignal,
): Promise<CoachGatewayResult> {
  // Paid execution stays disabled until the user separately approves provider
  // funding and the release controls are implemented and reviewed.
  if (adapter.charged) {
    throw new Error("CYBAKONG_AI_PAID_EXECUTION_NOT_APPROVED");
  }

  if (signal?.aborted) throw new Error("CYBAKONG_AI_EXECUTION_ABORTED");
  const safeInput = prepareCoachInput(input);
  const result = validateCoachResponse(await adapter.execute(safeInput, signal));
  if (signal?.aborted) throw new Error("CYBAKONG_AI_EXECUTION_ABORTED");

  return {
    result,
    engine: adapter.id,
    charged: adapter.charged,
  };
}
