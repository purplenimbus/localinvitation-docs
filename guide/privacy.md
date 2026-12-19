# Your data and privacy

The API returns **public event information only**: what anyone could see on your event's page. It never returns anything about the people around your event.

## What the API returns

- **Events:** title, description, dates, time zone, status, cover image, city, region and country, currency, minimum age, dress code, and the event's public and checkout links.
- **Ticket types:** name, description, price, whether it's available or sold out, the most per order, and the sale window.
- **Venue:** name and city.
- **Dates:** each public date of a multi-date event.

## What it never returns

- Buyers, guests, attendants or contacts
- Promoters, affiliates, staff or anyone else working at the event
- Any email address, phone number or personal name
- Orders, tickets, payments, payouts or invoices
- Your account's or bank's details
- Private dates, and, with a live key, draft or private events

## Ticket availability

Ticket types say `available` or `sold_out`. They don't give exact numbers left, so your sales stay your business.

## Checkout

The API is read-only. Buying happens on LocalInvitation's checkout (`checkout_url`), so card details never pass through your site.

## What we log

We log each API call to show you your usage and to keep the API safe: the key, the endpoint, the result, how long it took, and the requesting website. We never log your key in full, and we shorten IP addresses so they don't identify a person. Logs are kept for 30 days.
