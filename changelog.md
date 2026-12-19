# Changelog

Newest first. Additive changes within `v1` are listed here; breaking changes would only come with a new version. See [Versioning](/api/versioning).

## December 2026: early access

- `GET /events/{id or slug}` with `include=ticket_types,venue,dates`
- Publishable and secret keys, test and live, with allowed origins
- `X-Request-Id` on every response
- Every call counted per key (no limits)

## Coming next

- `GET /events`: your events, paged
- ETags and caching headers
- A Developers page in your account settings: keys, usage and logs
- The JavaScript SDK and React hooks
