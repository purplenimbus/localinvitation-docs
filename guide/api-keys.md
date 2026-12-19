# API keys

Every request needs a key. Keys are read-only and belong to your LocalInvitation account: they only see your account's events.

## Publishable and secret keys

| | Publishable `pk_…` | Secret `sk_…` |
|---|---|---|
| **Use it** | In a web page | On your server only |
| **Allowed from** | Only the websites (origins) listed on the key | Anywhere without a browser `Origin` |
| **Send it as** | `?key=pk_…` (or the `X-LI-Key` header) | `Authorization: Bearer sk_…` |

A publishable key is safe to put in your page's source: it only works from the sites you list, and it can only read public event data.

A secret key must never reach a browser. If one is sent from a browser, the request is refused with `secret_key_in_browser`. Treat that as a leak and rotate the key.

## Allowed origins

A publishable key lists the sites it can be used from, by origin: scheme and host, with no path.

```
https://take4.ca
https://*.take4.ca      ← any subdomain, e.g. https://tickets.take4.ca
```

`http://` and `https://` are different origins. A request from an origin that isn't listed is refused with `origin_not_allowed`.

## Getting, rotating and revoking keys

While the API is in early access, keys are issued by email: [developers@localinvitation.com](mailto:developers@localinvitation.com). A **Developers** page in your account settings, where you can create, rotate and revoke keys yourself, is coming.

If a key leaks, ask us to revoke it. A revoked key stops working at once.

## What a key looks like

```
pk_live_4fG7Qa9…   (40 characters)
│  │    └─ random
│  └─ test or live
└─ pk publishable, sk secret
```

We only store a fingerprint of your key, so we can't show it to you again. If you lose it, get a new one.
