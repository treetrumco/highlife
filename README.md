# Highlife Church

The website for [Highlife Church](https://highlifechurch.com.au) in Renwick, NSW. Astro generates static HTML for the homepage and the original video archive.

## Development

Use Node 26 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm format
pnpm lint
pnpm format:check
pnpm check
pnpm build
pnpm preview
```

The preview command serves the last build through Wrangler.

## Content

Edit the homepage in `src/components`. Each component owns its CSS module. Shared type, colour and spacing rules live in `src/styles/global.css`. The time, address and bank details are in `Hero.astro`.

The podcast player refreshes the latest three messages from Podbean in the browser. If the feed is unavailable it keeps the entries in `src/data/episodes.json`. The existing filenames in `content/videos` define the archive URLs.

The video is a silent loop with a still poster and reduced-motion support. Footage credits and the DM Sans licence ship with the site in `public`.

## Cloudflare Workers

GitHub Actions builds the site and deploys the static files in `dist` with Wrangler. Pushes to `master` deploy the production Worker. The domain is managed separately.

Each same-repository pull request gets a Worker Preview called `pr-<number>`. The preview workflow updates a single PR comment with the URL and deletes the preview on close or merge. Fork and Dependabot PRs run CI without deployment credentials.

The `workers-deploy` group in `treetrumco/secrets` supplies `WORKERS_CLOUDFLARE_API_TOKEN`. The Cloudflare account ID is in `wrangler.jsonc`.

Before cutover, reconcile any intervening Gatsby CMS edits with the Astro components. The existing Netlify project still hosts the live domain.
