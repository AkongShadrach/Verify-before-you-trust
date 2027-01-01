export type MeteredProviderOutcome = "succeeded" | "unknown";

export type MeteredLifecycleDependencies<Reservation, Usage, Value> = {
  reserve: () => Promise<Reservation>;
  prepare?: (reservation: Reservation) => Promise<void>;\n  invoke: (reservation: Reservation) => Promise<{ value: Value; usage: Usage }>;
  finalize: (reservation: Reservation, usage: Usage) => Promise<void>;
  recordOutcome: (reservation: Reservation, outcome: MeteredProviderOutcome, usage?: Usage) => Promise<void>;
  release: (reservation: Reservation) => Promise<void>;
};

/**
 * Provider-independent metering lifecycle. The provider invocation boundary
 * is explicit so it can be exercised with deterministic mocks and no network
 * or database access.
 */
export async function runMeteredProviderLifecycle<Reservation, Usage, Value>(
  dependencies: MeteredLifecycleDependencies<Reservation, Usage, Value>,
): Promise<{ value: Value; reservation: Reservation; usage: Usage }> {
  // A failed reservation must stop execution before the provider is invoked.
  const reservation = await dependencies.reserve();
  let providerInvoked = false;
  let confirmedUsage: Usage | undefined;

  try {
    await dependencies.prepare?.(reservation);
    providerInvoked = true;
    const execution = await dependencies.invoke(reservation);
    confirmedUsage = execution.usage;
    await dependencies.finalize(reservation, execution.usage);
    return { value: execution.value, reservation, usage: execution.usage };
  } catch (error) {
    if (!providerInvoked) {
      await dependencies.release(reservation);
    } else {
      // Keep the reservation if the provider outcome is ambiguous. If usage
      // was returned but finalization failed, persist confirmed success for
      // later reconciliation rather than treating it as an unknown failure.
      try {
        await dependencies.recordOutcome(
          reservation,
          confirmedUsage === undefined ? "unknown" : "succeeded",
          confirmedUsage,
        );
      } catch {
        // Never release quota when outcome persistence itself fails.
      }
    }
    throw error;
  }
}
