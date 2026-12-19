# Contributing to the docs

## Adding a page

1. Create the Markdown file in the right folder:
   - `guide/` for how to do something
   - `api/` for reference: one page per resource (`api/venues.md`, `api/orders.md`)
   - `sdk/` for client libraries
2. Add it to the sidebar in `.vitepress/config.mts`.
3. If it's a new endpoint or field, add a line to `changelog.md`.

## A new API resource

Copy `api/events.md` as the template. Keep its sections in order:

1. One `##` per endpoint: method and path in a code block, what it returns, a parameters table, a request and response example.
2. One `##` per object: a field table with `Field`, `Type`, `Description`.

Then add the endpoint to the table in `api/index.md`.

## Keeping docs and API in step

The API lives in `purplenimbus/event-management-backend`. Its internal docs (`docs/api/`) cover how it's built; this repo covers how to use it. When an endpoint, field or error code changes there, change it here in the same week:

| Backend | Here |
|---|---|
| `app/Http/Resources/Sdk/*` fields | the object tables in `api/` |
| `App\Support\Api\ApiError` codes | `api/errors.md` and `api/authentication.md` |
| `routes/sdk.php` | `api/index.md` and the resource page |
| `docs/api/privacy.md` | `guide/privacy.md` |

## Style

- Plain words, short sentences, sentence case for headings.
- Lead with what the reader can do, then the detail.
- Every example should run: real paths, real field names, `pk_live_…` for keys.
- Money in examples is in cents, with the currency.
- Mark anything not yet built with a `::: warning Coming soon` or `::: info Planned` block.
