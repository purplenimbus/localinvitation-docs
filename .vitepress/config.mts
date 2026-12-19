import { defineConfig } from 'vitepress'

const base = process.env.DOCS_BASE ?? '/localinvitation-docs/'

// Adding a page: create the .md file, then add it to the sidebar below.
// See CONTRIBUTING.md.

export default defineConfig({
  title: 'LocalInvitation Developers',
  description: 'Put your LocalInvitation events, tickets and dates on your own site.',
  cleanUrls: true,
  lastUpdated: true,

  // GitHub Pages serves the site from /localinvitation-docs/. Set DOCS_BASE=/ for a custom domain.
  base,

  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'API reference', link: '/api/' },
      { text: 'SDK', link: '/sdk/' },
      { text: 'Changelog', link: '/changelog' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Getting started', link: '/guide/getting-started' },
            { text: 'API keys', link: '/guide/api-keys' },
            { text: 'Test and live', link: '/guide/test-and-live' },
            { text: 'Your data and privacy', link: '/guide/privacy' },
            { text: 'Usage and logs', link: '/guide/usage' },
            { text: 'Terms of use', link: '/guide/terms' },
          ],
        },
      ],
      '/api/': [
        {
          text: 'API reference',
          items: [
            { text: 'Overview', link: '/api/' },
            { text: 'Authentication', link: '/api/authentication' },
            { text: 'Events', link: '/api/events' },
            { text: 'Errors', link: '/api/errors' },
            { text: 'Versioning', link: '/api/versioning' },
          ],
        },
      ],
      '/sdk/': [
        {
          text: 'SDK',
          items: [
            { text: 'Overview', link: '/sdk/' },
            { text: 'JavaScript', link: '/sdk/javascript' },
            { text: 'React', link: '/sdk/react' },
            { text: 'HTML embed', link: '/sdk/html-embed' },
          ],
        },
      ],
    },

    search: { provider: 'local' },

    editLink: {
      pattern: 'https://github.com/purplenimbus/localinvitation-docs/edit/main/:path',
      text: 'Suggest a change to this page',
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/purplenimbus/localinvitation-docs' }],

    footer: {
      message: `Questions? Email developers@localinvitation.com · <a href="${base}guide/terms">API terms of use</a>`,
      copyright: '© LocalInvitation',
    },
  },
})
