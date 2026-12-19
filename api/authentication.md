# Authentication

Send your [API key](/guide/api-keys) with every request, in one of three ways:

| How | Example | Use with |
|---|---|---|
| Query parameter | `?key=pk_live_…` | Publishable keys in a browser |
| Header | `X-LI-Key: pk_live_…` | Publishable keys |
| Bearer token | `Authorization: Bearer sk_live_…` | Secret keys on a server |

## In a browser

Use a publishable key as `?key=`. That keeps a `GET` a "simple" request, so the browser makes no CORS preflight and the call is faster.

```js
fetch('https://api.localinvitation.com/api/sdk/v1/events/take-4?key=pk_live_…')
```

The response includes `Access-Control-Allow-Origin` for your site when your key lists that origin.

## On a server

Use a secret key as a bearer token. Server requests have no `Origin`, so origin rules don't apply.

```bash
curl https://api.localinvitation.com/api/sdk/v1/events/take-4 \
  -H "Authorization: Bearer sk_live_…"
```

## Failures

| Code | Status | Meaning |
|---|---|---|
| `invalid_key` | 401 | No key, or it doesn't exist |
| `key_revoked` | 401 | The key was revoked |
| `key_expired` | 401 | The key has expired |
| `origin_not_allowed` | 403 | This website isn't on the publishable key's list |
| `secret_key_in_browser` | 403 | A secret key was sent from a browser. Rotate it. |
| `insufficient_scope` | 403 | The key can't use this endpoint |

See [Errors](/api/errors) for the response shape.
