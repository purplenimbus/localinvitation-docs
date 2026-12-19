# HTML embed

::: info Planned
This is a design for feedback, not a working feature yet.
:::

For sites where you can paste HTML but not write code. Add one script tag with your publishable key and event, then mark where each piece goes:

```html
<script src="https://localinvitation.com/sdk.js" data-key="pk_live_…" data-event="take-4"></script>

<h1 data-li="event.title"></h1>
<p data-li="event.starts_at" data-li-format="date"></p>
<li-tickets></li-tickets>
```

- `data-li` fills an element with one value.
- `<li-tickets>` renders the ticket list, with "Get tickets" links to checkout.
- Style it with your own CSS. The components expose CSS variables for colours and spacing.
