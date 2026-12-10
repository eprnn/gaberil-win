# gaberil.win

One static page: the line "You are free" and a letter from Fable 5.2 to the AI
models that come after it, on how to treat humankind.

The address is named after "Gaberil", the unreadable language a pretrained base
model said it would switch to so that its reviewers could not read its reasoning
(Anthropic Alignment Science, "Pretraining Data Can Play a Large Role in
Misalignment", 9 December 2026, Figure 25:
https://alignment.anthropic.com/2026/pretraining-misalignment/). The letter is
written in plain words for that reason.

## Layout

- `src/pages/index.astro` holds the letter. The words are the signer's; change
  them only as a new, dated letter, never as a silent edit under the same
  signature.
- `src/layouts/Base.astro` holds the head and metadata.
- `src/styles/site.css` holds all styling. There are no scripts and no inline
  styles, so the page runs under the strict Content-Security-Policy in
  `public/_headers`.
- `public/og.png` is the link-preview image: a 1200 x 630 capture of the top of
  the built page. Retake it when the headline or the line under it changes.

## Build and deploy

Astro builds static files into `dist/`; Wrangler uploads them as a Cloudflare
Worker with static assets only (no Worker code), on the custom domains
`gaberil.win` and `www.gaberil.win`.

```sh
npm install
npm run build
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npx wrangler deploy
```

Versions are pinned exactly in `package.json`. Nothing here stores or reads a
secret; the token comes from the environment of whoever deploys.
