# Your data and privacy

The API returns **public event information only**: what anyone could see on your event's page. It never returns anything about the people around your event.

## What the API returns

- **Events:** title, description, dates, time zone, status, cover image, the event's address as shown on its page, currency, minimum age and dress code.
- **Links and embeds:** the event page, direct checkout for each tier, table reservations, the event card embed, and the seating chart in view-only mode.
- **Ticket types:** name, description, price, whether it's available, sold out or coming up, the most per order, and the sale window.
- **Venue:** name and address.
- **Dates:** each public date of a multi-date event.

## What it never returns

- Buyers, guests, attendants or contacts
- Promoters, affiliates, staff or anyone else working at the event (a referral key you send is echoed back, nothing more)
- Any email address, phone number or personal name
- Orders, tickets, payments, payouts or invoices
- Your account's or bank's details
- Private dates, and, with a live key, draft or private events

## Ticket availability

Ticket types say `available`, `sold_out` or `upcoming`. They don't give exact numbers left, so your sales stay your business.

## Checkout

The API is read-only. Buying happens on LocalInvitation's checkout (`checkout_url`), so card details never pass through your site.

## What we log

We log each API call to show you your usage and to keep the API safe: the key, the endpoint, the result, how long it took, and the requesting website. We never log your key in full, and we shorten IP addresses so they don't identify a person. Logs are kept for 30 days.
