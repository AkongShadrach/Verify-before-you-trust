export type AiMessage = {
  role: "system" | "user";
  content: string;
};

export type AiCompletionOptions = {
  messages: AiMessage[];
  maxOutputTokens?: number;
  temperature?: number;
  correlationId: string;
};

export type AiCompletionResult = {
  text: string;
  model: string;
  usage: { inputTokens: number; outputTokens: number };
  providerRequestId: string | null;
};

export class AiProviderError extends Error {
  constructor(
    message: string,
    public readonly code: "NOT_CONFIGURED" | "UNAVAILABLE" | "INVALID_RESPONSE",
    public readonly providerRequestId: string | null = null,
  ) {
    super(message);
    this.name = "AiProviderError";
  }
}

/**
 * Provider adapter boundary. Provider credentials remain server-side.
 * Keep provider-specific request/response handling inside this module.
 */
export async function completeWithOpenAi(
  options: AiCompletionOptions,
): Promise<AiCompletionResult> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new AiProviderError("AI provider is not configured.", "NOT_CONFIGURED");
  }

  // Use a current, cost-efficient model by default; deployments may override via OPENAI_MODEL.
  const model = process.env.OPENAI_MODEL || "gpt-5.4-mini";
  const maxOutputTokens = Math.min(
    1200,
    Math.max(100, Math.floor(options.maxOutputTokens ?? 700)),
  );

  let response: Response;
  try {
    response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "X-Client-Request-Id": options.correlationId,
      },
      body: JSON.stringify({
        model,
        max_completion_tokens: maxOutputTokens,
        ...(model.startsWith("gpt-5") ? { reasoning_effort: "low" } : {}),
        messages: options.messages,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new AiProviderError("AI provider could not be reached.", "UNAVAILABLE");
  }

  const providerRequestId = response.headers.get("x-request-id");

  if (!response.ok) {
    // Capture only non-sensitive diagnostic fields. Never log or return the provider
    // response body/message, which may contain request content or account details.
    let providerErrorType: string | null = null;
    let providerErrorCode: string | null = null;
    let providerErrorParam: string | null = null;
    try {
      const errorPayload = await response.clone().json() as {
        error?: { type?: unknown; code?: unknown; param?: unknown };
      };
      const providerError = errorPayload?.error;
      if (typeof providerError?.type === "string") providerErrorType = providerError.type.slice(0, 120);
      if (typeof providerError?.code === "string") providerErrorCode = providerError.code.slice(0, 120);
      if (typeof providerError?.param === "string") providerErrorParam = providerError.param.slice(0, 120);
    } catch {
      // Some provider failures do not return JSON.
    }
    console.error(JSON.stringify({
      event: "cybakong_ai_provider_http_error",
      httpStatus: response.status,
      providerRequestId,
      providerErrorType,
      providerErrorCode,
      providerErrorParam,
      occurredAt: new Date().toISOString(),
    }));
    throw new AiProviderError("AI provider returned an unsuccessful response.", "UNAVAILABLE", providerRequestId);
  }

  let payload: {
    choices?: Array<{ message?: { content?: string | null } }>;
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };
  try {
    payload = await response.json();
  } catch {
    throw new AiProviderError(
      "AI provider returned an unreadable response.",
      "INVALID_RESPONSE",
      providerRequestId,
    );
  }

  const text = payload.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) {
    throw new AiProviderError(
      "AI provider returned an empty response.",
      "INVALID_RESPONSE",
      providerRequestId,
    );
  }

  // Do not silently record missing token usage as zero. A successful provider
  // response without authoritative usage must remain held for reconciliation.
  const inputTokens = payload.usage?.prompt_tokens;
  const outputTokens = payload.usage?.completion_tokens;
  if (
    !Number.isSafeInteger(inputTokens) ||
    !Number.isSafeInteger(outputTokens) ||
    (inputTokens ?? -1) < 0 ||
    (outputTokens ?? -1) < 0
  ) {
    throw new AiProviderError(
      "AI provider response did not include valid token usage.",
      "INVALID_RESPONSE",
      providerRequestId,
    );
  }

  return {
    text: text.slice(0, 12000),
    model,
    providerRequestId,
    usage: {
      inputTokens: inputTokens as number,
      outputTokens: outputTokens as number,
    },
  };
}
