# React

The hooks ship in the same package, under `@localinvitation/sdk/react`. They need React 18 or later and nothing else.

```tsx
'use client'
import { LiProvider, useEvent } from '@localinvitation/sdk/react'
import { formatMoney } from '@localinvitation/sdk'

export function App() {
  return (
    <LiProvider apiKey={process.env.NEXT_PUBLIC_LI_PUBLISHABLE_KEY!}>
      <Tickets />
    </LiProvider>
  )
}

function Tickets() {
  const { data: event, isLoading, error } = useEvent('take-4', { include: ['ticket_types'] })

  if (isLoading) return <p>Loading tickets…</p>
  if (error) return <p>Tickets are unavailable right now.</p>

  return (
    <ul>
      {event!.ticket_types!.map((t) => (
        <li key={t.id}>
          {t.name}: {formatMoney(t.price)}{' '}
          {t.checkout_url ? <a href={t.checkout_url}>Get tickets</a> : t.availability}
        </li>
      ))}
    </ul>
  )
}
```

## Hooks

| Hook | Returns |
|---|---|
| `useEvent(idOrSlug, { include, referralKey, initialData })` | `{ data, error, isLoading, refetch }`. Pass `null` to wait. |
| `useEvents({ ...listParams, initialData, enabled })` | `{ data, meta, links, error, isLoading, refetch }`, where `data` is the events |
| `useLiClient()` | The client from the nearest `LiProvider` |

`LiProvider` takes a publishable `apiKey` (plus any [client option](/sdk/javascript#options)), or a `client` you made yourself.

## Server first, then the browser

Fetch on the server with a secret key and pass the result as `initialData`. The page renders without a second request, and `refetch` still works in the browser with the publishable key.

```tsx
const event = await li.events.retrieve('take-4', { include: ['ticket_types'] })
return <Tickets initialData={event} />
```

The hooks return data only. Render it in your own components and design system.
