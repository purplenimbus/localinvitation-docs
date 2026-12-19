# Events

## Get an event

```
GET /events/{id or slug}
```

Returns one of your account's events. With a live key, only public, published events; with a test key, also drafts and private events. Another account's event is `404 not_found`.

### Parameters

| Parameter | In | Description |
|---|---|---|
| `id or slug` | path | The event's numeric id or its slug (`take-4`) |
| `include` | query | Comma-separated: `ticket_types`, `venue`, `dates` |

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
    "location": { "city": "Vancouver", "region": "BC", "country": "Canada" },
    "url": "https://localinvitation.com/events/take-4",
    "checkout_url": "https://localinvitation.com/events/take-4",
    "ticket_types": [
      {
        "object": "ticket_type",
        "id": 88,
        "name": "General admission",
        "description": null,
        "price": { "amount": 4500, "currency": "CAD" },
        "is_vip": false,
        "availability": "available",
        "max_per_order": 10,
        "sale_starts_at": null,
        "sale_ends_at": "2027-03-14T15:00:00-07:00"
      }
    ],
    "venue": {
      "object": "venue",
      "id": 12,
      "name": "GRIO",
      "slug": "grio",
      "location": { "city": "Vancouver", "region": "BC", "country": "Canada" }
    }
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
| `status` | string | `draft` (test keys only), `on_sale`, `sold_out`, `ended` or `unavailable` |
| `cover_image` | string \| null | Image URL |
| `starts_at`, `ends_at` | string \| null | ISO 8601 |
| `time_zone` | string \| null | IANA name, e.g. `America/Vancouver` |
| `is_free`, `is_virtual` | boolean | |
| `min_age` | integer \| null | |
| `dress_code` | string \| null | |
| `currency` | string \| null | ISO 4217, e.g. `CAD` |
| `location` | object | `city`, `region`, `country`. No street address. |
| `url` | string | The event's public page |
| `checkout_url` | string | Where to send buyers |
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
| `availability` | string | `available` or `sold_out` |
| `max_per_order` | integer \| null | |
| `sale_starts_at`, `sale_ends_at` | string \| null | ISO 8601 |

Only ticket types on sale or sold out are listed, cheapest first.

## The venue object

| Field | Type |
|---|---|
| `object` | `"venue"` |
| `id` | integer |
| `name` | string |
| `slug` | string \| null |
| `location` | `city`, `region`, `country` |

## The event date object

| Field | Type |
|---|---|
| `object` | `"event_date"` |
| `id` | integer |
| `starts_at`, `ends_at` | string \| null |
