# Events

## List events

```
GET /events
```

Your account's events, plus other organizers' events at venues your account owns ([Venues](#venues)), a page at a time: upcoming events by default, soonest first. Of your own events, a live key sees public, published ones; a test key also sees drafts and private ones. Each event is the same [event object](#the-event-object) as `GET /events/{id or slug}`.

### Parameters

| Parameter | Description |
|---|---|
| `page` | Which page, from `1`. Default `1`. |
| `per_page` | Events per page, `1` to `50`. Default `20`. |
| `filter[when]` | `upcoming` (default), `past` or `all` |
| `filter[title]` | Events whose title contains this |
| `filter[free]` | `true` for free events, `false` for paid ones |
| `filter[venue_id]` | Events at this venue (a venue's `id` from `include=venue`) |
| `filter[venue]` | Events at this venue, by its slug (`grio`) |
| `filter[source]` | `own` (only your account's events) or `venues` (only other organizers' events at your venues). Leave out for both. |
| `filter[category]` | Events in these categories, comma-separated slugs |
| `sort` | `starts_at` or `-starts_at` (newest first). Default `starts_at`, or `-starts_at` for past events. |
| `include` | Comma-separated: `ticket_types`, `venue`, `dates` |

### Example

```bash
curl "https://api.localinvitation.com/api/sdk/v1/events?per_page=2&include=ticket_types" \
  -H "Authorization: Bearer sk_live_…"
```

```json
{
  "data": [
    { "object": "event", "id": 1204, "slug": "take-4", "title": "TAKE 4", "starts_at": "2027-03-14T15:00:00-07:00", "…": "…" },
    { "object": "event", "id": 1219, "slug": "spring-mixer", "title": "Spring Mixer", "starts_at": "2027-04-02T19:00:00-07:00", "…": "…" }
  ],
  "meta": {
    "page": 1,
    "per_page": 2,
    "total": 5,
    "last_page": 3,
    "has_more": true
  },
  "links": {
    "next": "https://api.localinvitation.com/api/sdk/v1/events?per_page=2&include=ticket_types&page=2",
    "prev": null
  }
}
```

To get every page, follow `links.next` until it's `null`. Page links never include your key, so send it with each request the same way as the first.

Referral keys aren't taken on the list, because each promoter's link belongs to one event. To credit a promoter, fetch that event with [`referral_key`](#referral-links).

## Get an event

```
GET /events/{id or slug}
```

Returns one of your account's events, or another organizer's public event at a venue your account owns. Of your own events, a live key sees public, published ones; a test key also sees drafts and private ones. Any other event is `404 not_found`.

### Parameters

| Parameter | In | Description |
|---|---|---|
| `id or slug` | path | The event's numeric id or its slug (`take-4`) |
| `include` | query | Comma-separated: `ticket_types`, `venue`, `dates` |
| `referral_key` | query | A promoter's referral key for this event. Carried onto every link in the response, so sales through them earn the promoter's commission. See [Referral links](#referral-links). |

### Example

```bash
curl "https://api.localinvitation.com/api/sdk/v1/events/take-4?include=ticket_types,venue&key=pk_live_…" \
  -H "Origin: https://take4.ca"
```

```json
{
  "data": {
    "object": "event",
    "id": 1204,
    "slug": "take-4",
    "title": "TAKE 4",
    "description": "Hollywood North's awards night.",
    "status": "on_sale",
    "cover_image": "https://…/take-4.jpg",
    "starts_at": "2027-03-14T15:00:00-07:00",
    "ends_at": "2027-03-14T23:00:00-07:00",
    "time_zone": "America/Vancouver",
    "is_free": false,
    "is_virtual": false,
    "min_age": 19,
    "dress_code": "formal",
    "currency": "CAD",
    "location": {
      "name": "GRIO",
      "street": "520 Alexander Street",
      "city": "Vancouver",
      "region": "BC",
      "postal_code": "V6A 1C7",
      "country": "Canada",
      "formatted": "GRIO, 520 Alexander Street, Vancouver, BC",
      "latitude": 49.2838,
      "longitude": -123.0935
    },
    "organizer": { "name": "The TAKE Collective" },
    "referral_key": null,
    "url": "https://localinvitation.com/events/take-4",
    "checkout_url": "https://localinvitation.com/events/take-4",
    "reservation_url": "https://…/Xy12Ab",
    "embeds": {
      "event": {
        "url": "https://embed.localinvitation.com/event_listings/embed/take-4",
        "html": "<div style=\"position:relative;padding-top:100%;\"><iframe src=\"…\" …></iframe></div>"
      },
      "seating_chart": {
        "url": "https://embed.localinvitation.com/Qw34Er",
        "html": "<div style=\"position:relative;padding-top:75%;\"><iframe src=\"…\" …></iframe></div>"
      }
    },
    "ticket_types": [
      {
        "object": "ticket_type",
        "id": 88,
        "name": "Early bird",
        "description": null,
        "price": { "amount": 3500, "currency": "CAD" },
        "is_vip": false,
        "availability": "available",
        "max_per_order": 10,
        "sale_starts_at": null,
        "sale_ends_at": "2027-01-31T23:59:00-08:00",
        "checkout_url": "https://api.localinvitation.com/api/guest/checkout?price_id=88&quantity=1"
      },
      {
        "object": "ticket_type",
        "id": 89,
        "name": "Regular",
        "description": null,
        "price": { "amount": 4500, "currency": "CAD" },
        "is_vip": false,
        "availability": "upcoming",
        "max_per_order": 10,
        "sale_starts_at": "2027-02-01T00:00:00-08:00",
        "sale_ends_at": null,
        "checkout_url": null
      }
    ]
  }
}
```
## The event object

| Field | Type | Description |
|---|---|---|
| `object` | string | Always `"event"` |
| `id` | integer | |
| `slug` | string | The last part of the event's URL |
| `title` | string | |
| `description` | string \| null | |
| `status` | string | `draft` (test keys only), `on_sale`, `sold_out`, `ended` or `unavailable`. `ended` once `ends_at` (or `starts_at`, with no end) has passed. |
| `cover_image` | string \| null | Image URL |
| `starts_at`, `ends_at` | string \| null | ISO 8601 |
| `time_zone` | string \| null | IANA name, e.g. `America/Vancouver` |
| `is_free`, `is_virtual` | boolean | |
| `min_age` | integer \| null | |
| `dress_code` | string \| null | |
| `currency` | string \| null | ISO 4217, e.g. `CAD` |
| `location` | [location](#the-location-object) | The event's address |
| `organizer.name` | string \| null | Who's putting the event on |
| `referral_key` | string \| null | The referral key you passed, if any |
| `url` | string | The event's public page |
| `checkout_url` | string | The event page, where buyers pick tickets. For one tier straight to payment, use the ticket type's `checkout_url`. |
| `reservation_url` | string \| null | The table booking page, when the event takes reservations |
| `embeds.event` | embed | The event card, ready to paste |
| `embeds.seating_chart` | embed \| null | The seating chart (view only), once the organizer publishes one |
| `ticket_types` | array | With `include=ticket_types` |
| `venue` | object | With `include=venue` |
| `dates` | array | With `include=dates`, for multi-date events |

## The ticket type object

| Field | Type | Description |
|---|---|---|
| `object` | string | Always `"ticket_type"` |
| `id` | integer | |
| `name` | string | |
| `description` | string \| null | |
| `price` | money | `{ "amount": 4500, "currency": "CAD" }`, amount in cents |
| `is_vip` | boolean | |
| `availability` | string | `available`, `sold_out`, `upcoming` (its sale hasn't opened, e.g. regular after early bird) or `ended` (its sale closed, or the event is over) |
| `max_per_order` | integer \| null | |
| `sale_starts_at`, `sale_ends_at` | string \| null | ISO 8601 |
| `checkout_url` | string \| null | Straight to payment for this tier, skipping the event page. `null` unless `available`. Change `quantity=1` in the link to sell more than one. |

Every ticket tier is listed, in the order they go on sale, including ones that haven't opened or have closed. Show a buy button only when `checkout_url` is set.

## The location object

| Field | Type | Description |
|---|---|---|
| `name` | string \| null | Venue or place name, if set |
| `street` | string \| null | Street address, with unit number if any |
| `city`, `region`, `postal_code`, `country` | string \| null | |
| `formatted` | string \| null | One line, ready to show |
| `latitude`, `longitude` | number \| null | For maps |

## The embed object

| Field | Type | Description |
|---|---|---|
| `url` | string | The page to put in an `<iframe>` |
| `html` | string | A responsive `<iframe>` snippet, ready to paste |

## Referral links

Promoters share links like `https://localinvitation.com/events/take-4?referral_key=C775fY`. Pass that `referral_key` to the API and every link in the response carries it: the event page, each tier's direct checkout and the event embed. Sales through those links are credited to the promoter.

```bash
curl "https://api.localinvitation.com/api/sdk/v1/events/take-4?include=ticket_types&referral_key=C775fY&key=pk_live_…"
```

A key that isn't a referral link for this event is refused with `400 invalid_param` (`param: "referral_key"`).

::: info
Table reservations don't credit referrals yet, so `reservation_url` doesn't carry the key.
:::

## Venues

If your account owns a venue, your key also sees other organizers' events held there, so a venue's site can list everything that's on:

```bash
curl "https://api.localinvitation.com/api/sdk/v1/events?filter[venue]=grio&include=ticket_types" \
  -H "Authorization: Bearer sk_live_…"
```

- Other organizers' events appear only when they're public and published. Their drafts and private events never do, even with a test key.
- Events are linked to a venue by address: an event at your venue's address is linked automatically.
- `organizer.name` says who's hosting each one.
- Referral keys work on these events too, through `GET /events/{id or slug}?referral_key=…`.
- An organizer's key is unaffected: it sees only its own events.

## The venue object

| Field | Type |
|---|---|
| `object` | `"venue"` |
| `id` | integer |
| `name` | string |
| `slug` | string \| null |
| `location` | [location](#the-location-object) |

## The event date object

| Field | Type |
|---|---|
| `object` | `"event_date"` |
| `id` | integer |
| `starts_at`, `ends_at` | string \| null |
