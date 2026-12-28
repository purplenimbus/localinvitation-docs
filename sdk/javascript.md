# JavaScript

```bash
npm install github:purplenimbus/localinvitation-sdk#v0.2.0
```

Works in browsers and on Node 18+ (including Next.js server components). Types are included.

```js
import { LocalInvitation, formatMoney } from '@localinvitation/sdk'

const li = LocalInvitation.init({ key: process.env.LI_SECRET_KEY })

const event = await li.events.retrieve('take-4', { include: ['ticket_types', 'venue'] })

for (const t of event.ticket_types) {
  console.log(t.name, formatMoney(t.price), t.availability, t.checkout_url)
}
```

## Keys

- A publishable key (`pk_…`) is sent as `?key=`, so a browser `GET` needs no CORS preflight. Your site's origin must be on the key.
- A secret key (`sk_…`) is sent as `Authorization: Bearer`. Initializing with one in a browser throws `LiConfigError`, before any request.

## Events

```js
// one event, by slug or id
await li.events.retrieve('take-4', { include: ['ticket_types'], referralKey: 'C775fY' })

// one page
const page = await li.events.list({ perPage: 20, when: 'upcoming', include: ['ticket_types'] })
page.data   // events
page.meta   // { page, per_page, total, last_page, has_more }

// every page
for await (const event of li.events.listAll({ when: 'past' })) {
  console.log(event.title)
}
```

| `list` param | API |
|---|---|
| `page`, `perPage` | `page`, `per_page` (1–50, default 20) |
| `when` | `filter[when]`: `upcoming` (default), `past`, `all` |
| `title` | `filter[title]` |
| `free` | `filter[free]` |
| `venueId` | `filter[venue_id]` |
| `venue` | `filter[venue]`, a venue's slug |
| `source` | `filter[source]`: `own` or `venues` ([Venues](/api/events#venues)) |
| `category` | `filter[category]`, a slug or an array |
| `sort` | `starts_at` or `-starts_at` |
| `include` | `ticket_types`, `venue`, `dates` |

## Next.js server components

Keep the secret key on the server and let Next cache the call. `fetchOptions` is passed to `fetch` as is.

```tsx
import { LocalInvitation } from '@localinvitation/sdk'

const li = LocalInvitation.init({ key: process.env.LI_SECRET_KEY! })

export default async function Page() {
  const event = await li.events.retrieve('take-4', {
    include: ['ticket_types'],
    fetchOptions: { next: { revalidate: 60 } },
  })
  return <h1>{event.title}</h1>
}
```

## Options

```js
LocalInvitation.init({
  key: 'pk_test_…',            // required
  baseUrl: 'http://localhost:8000/api/sdk/v1', // default: production
  cacheTtl: 30_000,            // ms; default 30s in browsers, 0 on servers
  maxRetries: 2,               // network errors, 5xx, short 429s
  timeout: 10_000,
  origin: 'https://take4.ca',  // send Origin with a pk outside a browser
})
```

## Errors

Everything thrown is an `LiError` with `code` (stable), `status`, `requestId` and `param`.

| Class | Status | Codes |
|---|---|---|
| `LiInvalidParamError` | 400 | `invalid_param` |
| `LiAuthError` | 401 | `invalid_key`, `key_revoked`, `key_expired` |
| `LiPermissionError` | 403 | `origin_not_allowed`, `secret_key_in_browser`, `insufficient_scope` |
| `LiNotFoundError` | 404 | `not_found` |
| `LiRateLimitError` | 429 | `rate_limited`, with `retryAfter` in seconds |
| `LiApiError` | 5xx | |
| `LiConnectionError` | | No response |
| `LiConfigError` | | Bad key or setup, thrown before any request |

## Money

Prices are in minor units with a currency. `formatMoney({ amount: 4500, currency: 'CAD' }, 'en-CA')` gives `$45.00`.
