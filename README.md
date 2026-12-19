# LocalInvitation developer docs

Public docs for the LocalInvitation API and SDK, built with [VitePress](https://vitepress.dev).

```bash
npm install
npm run dev      # http://localhost:5173/localinvitation-docs/
npm run build    # static site in .vitepress/dist
```

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). For a custom domain such as `developers.localinvitation.com`, set the repository variable `DOCS_BASE` to `/` and add the domain in Settings › Pages.

## Layout

```
.vitepress/config.mts   nav, sidebar, search, edit links
index.md                home page
guide/                  how-to pages: keys, test and live, privacy, usage
api/                    reference: one page per resource, plus auth, errors, versioning
sdk/                    the JavaScript client, React hooks and HTML embed
changelog.md            what changed, newest first
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for adding pages and the house style.
