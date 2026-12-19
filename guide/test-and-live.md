# Test and live

Every key is either **test** or **live**.

| | Test `pk_test_…` | Live `pk_live_…` |
|---|---|---|
| **Sees** | Your public events, plus drafts and private events | Your public, published events only |
| **Localhost** | Always allowed (`http://localhost:*`, `http://127.0.0.1:*`) | Only if you list it |
| **Use it for** | Building your site before an event goes out | Your live site |

Build with a test key, so you can see a draft event before it's published. Switch to a live key when your site goes out.

A draft event has `"status": "draft"`. Live keys never return it.
