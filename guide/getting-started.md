# Getting started

The LocalInvitation API lets you show your events on your own website: titles, dates, ticket types and prices, always up to date with what's on LocalInvitation. Buyers check out on LocalInvitation.

::: tip Early access
The API is in early access. Today you can list your events and fetch any one of them. The JavaScript SDK and the HTML embed are coming; see the [changelog](/changelog).
:::

## 1. Get a key

Email [developers@localinvitation.com](mailto:developers@localinvitation.com) with your account and the website you'll use the key on. You'll get a **test** key first. See [API keys](/guide/api-keys).

A key looks like `pk_test_4fG7…` and is shown once. Keep it somewhere safe. Using a key means agreeing to the [API terms of use](/guide/terms).

## 2. Make your first request

```bash
curl "https://api.localinvitation.com/api/sdk/v1/events/your-event-slug?include=ticket_types" \
  -H "Origin: http://localhost:3000" \
  -G --data-urlencode "key=pk_test_YOUR_KEY"
```

The slug is the last part of your event's address: `localinvitation.com/events/take-4` has the slug `take-4`. The event's numeric id works too.

```json
{
  "data": {
    "object": "event",
    "id": 1204,
    "slug": "take-4",
    "title": "TAKE 4",
    "status": "on_sale",
    "starts_at": "2027-03-14T15:00:00-07:00",
    "currency": "CAD",
    "url": "https://localinvitation.com/events/take-4",
    "ticket_types": [
      {
        "object": "ticket_type",
        "name": "General admission",
        "price": { "amount": 4500, "currency": "CAD" },
        "availability": "available"
      }
    ]
  }
}
```

Prices are in **cents** (`4500` is $45.00).

## 3. Use it from your site

From a browser, pass the key as `?key=`:

```js
const res = await fetch(
  'https://api.localinvitation.com/api/sdk/v1/events/take-4?include=ticket_types&key=pk_test_YOUR_KEY'
)
const { data: event } = await res.json()
```

Send buyers to `event.checkout_url` when they click "Get tickets", or straight to payment for one tier with that ticket type's `checkout_url`.

Selling for a promoter? Add their `referral_key` to the request and every link credits them. See [Referral links](/api/events#referral-links).

## Next

- [API keys](/guide/api-keys): publishable vs secret, and allowed origins
- [Events](/api/events): every field
- [Errors](/api/errors): what can go wrong and what to do
