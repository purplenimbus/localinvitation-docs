# JavaScript

::: warning Coming soon
This is the planned interface. Until it ships, use the [API](/api/) with `fetch`.
:::

```bash
npm install @localinvitation/sdk
```

```js
import { LocalInvitation } from '@localinvitation/sdk'

const li = LocalInvitation.init({ key: 'pk_live_…' })

const event = await li.events.retrieve('take-4', { include: ['ticket_types', 'venue'] })
```

## Planned

- `LocalInvitation.init({ key })` with a publishable key in browsers or a secret key on servers. Using a secret key in a browser throws.
- `li.events.retrieve(idOrSlug, { include })`
- `li.events.list({ status, limit })` and `li.events.listAll()` for automatic paging, once listing ships
- Typed responses and errors (`LiAuthError`, `LiNotFoundError`…) carrying the `requestId`
- Caching with ETags, retries on network errors
