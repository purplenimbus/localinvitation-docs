# Changelog

Newest first. Additive changes within `v1` are listed here; breaking changes would only come with a new version. See [Versioning](/api/versioning).

## December 2026: rate limits

- 600 calls a minute per key, with `X-RateLimit-Limit` and `X-RateLimit-Remaining` on every response
- `429 rate_limited` with `Retry-After` over the limit

## December 2026: links, embeds and referrals

- `referral_key` parameter: carried onto every link, so promoters' sites earn commission
- Direct checkout link on each ticket type (`checkout_url`)
- Upcoming tiers (`availability: "upcoming"`), e.g. regular after early bird
- `reservation_url` for events that take table reservations
- `embeds.event` and `embeds.seating_chart`, as a URL and as iframe HTML
- Full street address and coordinates in `location`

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
