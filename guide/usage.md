# Usage and logs

Every API call is counted against the key that made it, whether it succeeded or not. Each key can make up to **600 calls a minute**, a safety limit rather than a plan limit.

## Rate limits

Every response tells you where you stand:

```
X-RateLimit-Limit: 600
X-RateLimit-Remaining: 597
```

Over the limit, you get `429` with the code `rate_limited` and a `Retry-After` header saying how many seconds to wait. The limit is per key, so one busy site doesn't slow down another.

You shouldn't come near it. Event details change rarely, so cache them:

- **Next.js (server rendering):** `fetch(url, { next: { revalidate: 60 } })` calls the API about once a minute per page, however many people visit.
- **In the browser:** reuse the response while the visitor is on the page instead of fetching on every render.

## Request ids

Every response has an `X-Request-Id` header, and every error repeats it as `error.request_id`. Include it when you email us about a problem and we can find that exact call.

```
X-Request-Id: 8f2c1d6e-0b7a-4c55-9a1e-3d4f5b6a7c8d
```

## What counts

- Every call made with a valid key counts, including `404`, `400` and `429` responses.
- Calls with a missing, invalid or revoked key don't count.
- CORS preflight (`OPTIONS`) requests don't count.

## Seeing your usage

A usage chart and a log of recent calls are coming to the **Developers** page in your account settings. Until then, email us for your numbers.
