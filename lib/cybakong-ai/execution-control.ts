export const COACH_EXECUTION_TIMEOUT_MS = 15_000;

export class CoachExecutionTimeoutError extends Error {
  constructor() {
    super("CYBAKONG_AI_EXECUTION_TIMEOUT");
    this.name = "CoachExecutionTimeoutError";
  }
}

/**
 * Bounds how long the API waits for a Coach operation and propagates aborts.
 * Adapters should observe the supplied signal to stop underlying work promptly.
 */
export async function withCoachExecutionDeadline<T>(
  operation: (signal: AbortSignal) => Promise<T>,
  options: { timeoutMs?: number; parentSignal?: AbortSignal } = {},
): Promise<T> {
  const timeoutMs = options.timeoutMs ?? COACH_EXECUTION_TIMEOUT_MS;
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 60_000) {
    throw new Error("CYBAKONG_AI_EXECUTION_TIMEOUT_INVALID_CONFIG");
  }

  if (options.parentSignal?.aborted) throw new Error("CYBAKONG_AI_EXECUTION_ABORTED");
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let rejectAbort: ((reason: Error) => void) | undefined;
  const aborted = new Promise<never>((_, reject) => { rejectAbort = reject; });
  const abortFromParent = () => {
    rejectAbort?.(new Error("CYBAKONG_AI_EXECUTION_ABORTED"));
    controller.abort(options.parentSignal?.reason);
  };

  if (options.parentSignal?.aborted) abortFromParent();
  else options.parentSignal?.addEventListener("abort", abortFromParent, { once: true });

  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const timeoutError = new CoachExecutionTimeoutError();
      reject(timeoutError);
      controller.abort(timeoutError);
    }, timeoutMs);
  });

  try {
    return await Promise.race([operation(controller.signal), deadline, aborted]);
  } finally {
    if (timer) clearTimeout(timer);
    options.parentSignal?.removeEventListener("abort", abortFromParent);
  }
}
