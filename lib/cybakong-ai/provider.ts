export type AiMessage = {
  role: "system" | "user";
  content: string;
};

export type AiCompletionOptions = {
  messages: AiMessage[];
  maxOutputTokens?: number;
  temperature?: number;
};

export type AiCompletionResult = {
  text: string;
  model: string;
  usage: { inputTokens: number; outputTokens: number };
};

export class AiProviderError extends Error {
  constructor(
    message: string,
    public readonly code: "NOT_CONFIGURED" | "UNAVAILABLE" | "INVALID_RESPONSE",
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

  if (!response.ok) {
    // Do not forward provider response bodies, which may contain sensitive details.
    throw new AiProviderError("AI provider returned an unsuccessful response.", "UNAVAILABLE");
  }

  let payload: {
    choices?: Array<{ message?: { content?: string | null } }>;
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };
  try {
    payload = await response.json();
  } catch {
    throw new AiProviderError("AI provider returned an unreadable response.", "INVALID_RESPONSE");
  }

  const text = payload.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) {
    throw new AiProviderError("AI provider returned an empty response.", "INVALID_RESPONSE");
  }

  return {
    text: text.slice(0, 12000),
    model,
    usage: {
      inputTokens: Number.isFinite(payload.usage?.prompt_tokens) ? Math.max(0, payload.usage?.prompt_tokens ?? 0) : 0,
      outputTokens: Number.isFinite(payload.usage?.completion_tokens) ? Math.max(0, payload.usage?.completion_tokens ?? 0) : 0,
    },
  };
}
