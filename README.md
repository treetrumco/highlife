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

The preview command serves the last build through Wrangler Pages.

## Content

Edit the homepage in `src/components`. Each component owns its CSS module. Shared type, colour and spacing rules live in `src/styles/global.css`. The time, address and bank details are in `Hero.astro`.

The podcast player refreshes the latest three messages from Podbean in the browser. If the feed is unavailable it keeps the entries in `src/data/episodes.json`. The existing filenames in `content/videos` define the archive URLs.

The video is a silent loop with a still poster and reduced-motion support. Footage credits and the DM Sans licence ship with the site in `public`.

## Cloudflare Pages

The [Cloudflare configuration](https://github.com/treetrumco/cloudflare/blob/main/pages.tf) connects the `highlife` Pages project directly to GitHub. Cloudflare runs `pnpm build` and publishes `dist`. The project pins pnpm in both build environments. Update that setting alongside `packageManager` when upgrading pnpm.

Each push to a branch other than `master` gets a public preview. Cloudflare posts the preview link on same-repository pull requests. Pushes to `master` update the production Pages deployment. GitHub Actions runs the PR checks independently and needs no Cloudflare token.

Before cutover, reconcile edits to the Gatsby homepage on `master` since the migration branched. The existing Netlify CMS writes to the old content files. Switch the domain only after checking the Pages deployment.
