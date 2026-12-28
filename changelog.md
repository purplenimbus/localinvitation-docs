# Changelog

Newest first. Additive changes within `v1` are listed here; breaking changes would only come with a new version. See [Versioning](/api/versioning).

## December 2026: venues

- A key whose account owns venues also sees other organizers' public events at those venues
- `filter[venue]` (a venue's slug) and `filter[source]` (`own` or `venues`) on `GET /events`
- `organizer.name` on every event
- SDK 0.2.0: `venue` and `source` on `events.list`, `organizer` on events

## December 2026: ended tiers and events

- Ticket `availability` can be `ended`: the tier's sale window closed, or the event is over. Ended tiers have no `checkout_url`.
- A tier whose sale opens later is `upcoming` with no `checkout_url`.
- An event's `status` is `ended` once its end time has passed.
- A tier with no name of its own is called `General admission` (or `VIP`).

## December 2026: JavaScript SDK and React hooks

- [`@localinvitation/sdk`](/sdk/javascript), installed from GitHub: `events.retrieve`, `events.list`, `events.listAll`, typed errors, retries
- [React hooks](/sdk/react): `LiProvider`, `useEvent`, `useEvents`

## December 2026: list events

- `GET /events`: your events, 20 a page by default (up to 50)
- `filter[when]` (`upcoming`, `past`, `all`), `filter[title]`, `filter[free]`, `filter[venue_id]`, `filter[category]`
- `sort=starts_at` or `-starts_at`, and the same `include` as a single event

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

- ETags and caching headers
- A Developers page in your account settings: keys, usage and logs
- Referral credit on table reservations
