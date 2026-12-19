# Errors

Errors use HTTP status codes and one JSON shape:

```json
{
  "error": {
    "type": "permission_error",
    "code": "origin_not_allowed",
    "message": "This key can't be used from https://example.com. Add it to the key's allowed origins.",
    "request_id": "8f2c1d6e-0b7a-4c55-9a1e-3d4f5b6a7c8d"
  }
}
```

- **`code`** is stable. Write your code against it.
- **`message`** is for people and may change.
- **`request_id`** identifies the call. Include it when you contact us.
- **`param`** appears on `invalid_param` errors and names the parameter.

## Codes

| Status | Code | What happened | What to do |
|---|---|---|---|
| 400 | `invalid_param` | A parameter isn't valid, e.g. an unknown `include` | Check `param` and the message |
| 401 | `invalid_key` | No key, or it doesn't exist | Check the key is complete and sent correctly |
| 401 | `key_revoked` | The key was revoked | Use a new key |
| 401 | `key_expired` | The key has expired | Use a new key |
| 403 | `origin_not_allowed` | Your site isn't on the publishable key's list | Ask us to add the origin |
| 403 | `secret_key_in_browser` | A secret key was sent from a browser | Use a publishable key there, and rotate the secret key |
| 403 | `insufficient_scope` | The key can't use this endpoint | Ask for the scope you need |
| 404 | `not_found` | No such event for your account, or it isn't visible to this key | Check the slug; drafts need a test key |
| 429 | `rate_limited` | Too many calls with this key in a minute | Wait for `Retry-After` seconds, and cache responses. See [Rate limits](/guide/usage#rate-limits) |

New codes may be added. Treat an unknown code by its HTTP status.
