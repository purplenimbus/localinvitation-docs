# Versioning

The version is in the path: `/api/sdk/v1`.

Within `v1` we may, without notice:

- add endpoints
- add fields to objects
- add values to fields like `status`
- add error codes

So ignore fields you don't know, and handle unknown values.

We won't, within `v1`:

- remove or rename a field
- change a field's type or meaning
- change an endpoint's path or behaviour

Changes like those would come in `v2`, announced in the [changelog](/changelog) ahead of time, with `v1` kept running alongside.
