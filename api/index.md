# API reference

## Base URL

```
https://api.localinvitation.com/api/sdk/v1
```

All requests are `GET` over HTTPS. Responses are JSON.

## Endpoints

| Method | Path | What it returns | Status |
|---|---|---|---|
| `GET` | [`/events`](/api/events#list-events) | Your events, a page at a time | Available |
| `GET` | [`/events/{id or slug}`](/api/events#get-an-event) | One event | Available |

## Conventions

- **Authentication:** every request needs a key. See [Authentication](/api/authentication).
- **Objects** have an `object` field naming their type (`"event"`, `"ticket_type"`), and are wrapped in `data`.
- **Times** are ISO 8601 with the event's offset: `2027-03-14T15:00:00-07:00`.
- **Money** is an object in minor units: `{ "amount": 4500, "currency": "CAD" }` is $45.00.
- **Related data** is opt-in with `?include=`, comma-separated: `?include=ticket_types,venue`. Unasked-for relations are left out of the response.
- **Errors** share one shape with a stable `code`. See [Errors](/api/errors).
- **Request ids:** every response has an `X-Request-Id` header.
