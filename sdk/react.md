# React

::: warning Coming soon
This is the planned interface. Until it ships, use the [API](/api/) with `fetch` or your data library.
:::

```tsx
import { LiProvider, useEvent } from '@localinvitation/sdk/react'

function App() {
  return (
    <LiProvider apiKey="pk_live_…">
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
      {event.ticket_types.map((t) => (
        <li key={t.id}>
          {t.name}: {(t.price.amount / 100).toFixed(2)} {t.price.currency}
          {t.availability === 'sold_out' ? ' (sold out)' : <a href={event.checkout_url}> Get tickets</a>}
        </li>
      ))}
    </ul>
  )
}
```

The hooks return data only. You render it in your own components and design system.
