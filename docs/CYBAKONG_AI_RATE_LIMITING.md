# CybaKong AI Coach Rate Limiting

## Current behaviour

The Coach API remains disabled when `VERCEL_ENV=production`. Preview requests must also pass the public CybaKong authentication check and the `CYBAKONG_AI_PREVIEW_USER_IDS` allowlist.

When distributed limiting is disabled, the preview route retains its process-local rolling-window limiter (12 requests per verified user per 60 seconds). This is a preview safeguard, not a multi-instance production control.

## Distributed limiter

The Upstash adapter uses a single Redis Lua script to prune expired events, count the active window, and record an allowed request atomically. Keys are namespaced by the verified Supabase user ID. The client cannot choose the key or limit.

Enable only in a controlled Preview environment by setting:

- `CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED=true`
- `CYBAKONG_AI_UPSTASH_REST_URL=https://<your-database>.upstash.io`
- `CYBAKONG_AI_UPSTASH_REST_TOKEN=<server-side REST token>`

The URL and token must be server-only environment variables. Do not use `NEXT_PUBLIC_` names, commit credentials, or expose the token to browser code.

The configured limit is 12 requests per verified user in a rolling 60-second window. Requests over the limit receive HTTP 429 and a `Retry-After` header. If the flag is enabled but configuration is missing, invalid, or the store is unavailable, the route returns HTTP 503 and does not fall back to process memory.

When the flag is not exactly `true`, the distributed adapter is not constructed and the existing preview limiter remains in effect.

## Concurrent execution guard

The Coach route also caps simultaneous gateway executions at two per verified user and 100 per application instance. Excess concurrent work is rejected with HTTP 429 and a short `Retry-After` value. The guard releases its slot in a `finally` block on success or failure.

This concurrency guard is process-local and is an additional preview safeguard, not a distributed quota. A multi-instance production release still requires a shared concurrency control or equivalent platform-level protection. The Coach route remains production-disabled.

## Release gates

1. Provision and secure a dedicated Upstash database; confirm its retention, region, access controls and cost.
2. Add the three variables to the intended Preview environment only.
3. Test normal requests, concurrent requests, rate-limit responses, store outage and credential removal.
4. Inspect logs for store errors and unexpected 503 responses.
5. Keep production disabled until the wider AI Coach release review explicitly approves production access and its environment configuration.

No Upstash resource or environment variable is provisioned by this code change. No production deployment is authorised by this document.


## Execution deadlines and cancellation

The Coach route now applies a 15-second execution deadline and propagates the incoming request's abort signal through the gateway adapter contract. A deadline returns HTTP 504; caller cancellation is propagated as an aborted request. Adapters that perform asynchronous or external work must observe the supplied `AbortSignal` and stop their underlying operation promptly. The current offline adapter is synchronous.

The deadline bounds how long the route waits; it cannot forcibly terminate an adapter that ignores cancellation. This is why any future live provider adapter must implement signal-aware cancellation and provider-side timeout controls before activation. The route remains production-disabled.

## Duplicate request protection

The preview route computes a SHA-256 fingerprint from the validated capability, language and message, scoped to the verified Supabase user ID. It stores only that fingerprint while an identical request is executing; raw learner text is not retained by the guard or logged. A matching overlapping request receives HTTP 409. The fingerprint is released in the route's `finally` block after success, timeout or failure, so a later intentional repeat is allowed.

This guard is process-local and protects only overlapping requests handled by the same application instance. It does not provide cross-instance idempotency or replay protection after a response has completed. A shared idempotency store and explicit client request-key contract are required before relying on this for live provider billing or production traffic. The route remains production-disabled.
