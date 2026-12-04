# tripleManta

The website for [triplemanta.com](https://triplemanta.com): Roblox systems built on the free Triton Framework.

Built with [Astro](https://astro.build), a React island for the navbar, and
[Starlight](https://starlight.astro.build) for the docs at `/docs`.

Body text is set in General Sans (Fontshare, ITF Free Font License). The license allows self-hosting but not
redistribution, so the font files aren't in the repo: `npm run dev` and `npm run build` fetch them into
`public/fonts/` first (`scripts/fetch-fonts.sh`, needs `curl` and `unzip`).

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type check
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Links, legal name and address | `src/site.ts` |
| Products (one Markdown file each) | `src/content/products/` |
| Docs pages | `src/content/docs/docs/` (the extra `docs/` makes them live at `/docs`) |
| Docs sidebar | `astro.config.mjs` |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Legal pages | `src/pages/{imprint,privacy,terms}.astro` |

## Products and Polar

Each product's frontmatter decides its button:

- `checkoutUrl`: a Polar checkout link (`https://buy.polar.sh/polar_cl_…`). It opens as an overlay on the site, but
  only on hosts listed under Settings → Embedding in Polar (add `https://triplemanta.com` and, for local
  development, `http://localhost:4321`). Anywhere else, the button falls back to opening Polar's checkout page.
- `storeUrl`: an external store page, used when there's no checkout link.
- `docs`: used for free products with neither.
- `status: coming-soon`: no button.

The home page hero shows the product with `spotlight: true` (use it for a launch). Without one, it shows the framework.
`featured: true` gives a product a big section on the home page.

Prices: set `polarProductId` and add a `POLAR_ACCESS_TOKEN` repository secret (an organization access token with
`products:read`). The build then fetches live prices from Polar. Without the token, it falls back to the `price` field.
The deploy workflow rebuilds daily, and you can run it by hand from the Actions tab after a price change.

## Deploy

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). Set the custom domain in the
repository's Pages settings.
