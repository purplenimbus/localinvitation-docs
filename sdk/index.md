# SDK

Three ways to use the API, all on the same endpoints and keys. Pick the one that fits your site.

| | Who it's for | Status |
|---|---|---|
| [JavaScript](/sdk/javascript) | Any JavaScript, browser or server. A small client: keys, fetching, caching, errors. | Available |
| [React](/sdk/react) | React and Next.js sites. Hooks on top of the JavaScript client. | Available |
| [HTML embed](/sdk/html-embed) | Any site you can paste HTML into, such as Squarespace or WordPress. No code. | Planned |

Install from GitHub; npm builds it on install:

```bash
npm install github:purplenimbus/localinvitation-sdk#v0.1.1
```

Source and releases: [purplenimbus/localinvitation-sdk](https://github.com/purplenimbus/localinvitation-sdk). You can still call the [API](/api/) directly with `fetch`; the SDK uses the same endpoints.
