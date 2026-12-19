# Usage and logs

Every API call is counted against the key that made it, whether it succeeded or not. There are **no limits** while the API is in early access.

## Request ids

Every response has an `X-Request-Id` header, and every error repeats it as `error.request_id`. Include it when you email us about a problem and we can find that exact call.

```
X-Request-Id: 8f2c1d6e-0b7a-4c55-9a1e-3d4f5b6a7c8d
```

## What counts

- Every call made with a valid key counts, including `404` and `400` responses.
- Calls with a missing, invalid or revoked key don't count.
- CORS preflight (`OPTIONS`) requests don't count.

## Seeing your usage

A usage chart and a log of recent calls are coming to the **Developers** page in your account settings. Until then, email us for your numbers.
