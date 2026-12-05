import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

const products = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/products" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // one line, shown in the navbar menu and on cards
      tagline: z.string(),
      // a short paragraph for the big home page sections
      summary: z.string(),
      // classic: our older standalone products
      kind: z.enum(["framework", "system", "companion", "classic"]),
      // updating: on sale, with a bigger update on the way
      status: z.enum(["free", "available", "updating", "coming-soon"]),
      // headline features: the first four are the home section's checklist; the product page shows them
      // as a grid only when there is no `overview`
      features: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      // a short line under the product page's buttons, e.g. "In development: details may change"
      notice: z.string().optional(),
      // Apple-style product page overview (src/components/sections/ProductOverview.astro):
      // one big statement, a row of headline figures, chapters of feature tiles, then tech specs
      intro: z.object({ title: z.string(), text: z.string().optional() }).optional(),
      highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      overview: z
        .array(
          z.object({
            eyebrow: z.string().optional(),
            // shown first, above the intro and highlights (e.g. what's in development)
            pinned: z.boolean().default(false),
            title: z.string(),
            text: z.string().optional(),
            tiles: z
              .array(
                z.object({
                  title: z.string(),
                  text: z.string(),
                  // a big figure above the title, e.g. "400 ms"
                  stat: z.string().optional(),
                  // share of the row's width on wide screens
                  size: z.enum(["third", "half", "two-thirds", "full"]).default("third"),
                  // a small label in the corner, e.g. "Planned" or "In development" (the tile is dimmed)
                  badge: z.string().optional(),
                  tags: z.array(z.string()).default([]),
                }),
              )
              .default([]),
          }),
        )
        .default([]),
      specs: z.array(z.object({ label: z.string(), items: z.array(z.string()) })).default([]),
      // how other products relate to this one, shown on the product page instead of "Works great with";
      // relations to coming-soon products stay hidden until they're released
      relations: z
        .array(
          z.object({
            product: reference("products"),
            // e.g. "Required" or "Optional"
            role: z.string(),
            text: z.string(),
          }),
        )
        .default([]),
      // Polar product id: its live price is fetched at build time (see src/lib/polar.ts)
      polarProductId: z.string().optional(),
      // Polar checkout link (https://buy.polar.sh/polar_cl_...): opens as an overlay on the site
      checkoutUrl: z.url().optional(),
      // fallback when there is no Polar product yet, e.g. "$99" or "Free"
      price: z.string().optional(),
      // somewhere else to get it (old store, Creator Store, ...), used when there is no checkoutUrl
      storeUrl: z.url().optional(),
      docs: z.string().optional(),
      // a Roblox place where the product can be tried in-game: adds a "Try it in-game" button to the product page
      testUrl: z.url().optional(),
      cover: image().optional(),
      // emblem for the generated product art
      icon: z
        .enum(["layers", "blaster", "menu", "ai", "vehicle", "bot", "raid", "list", "jetpack", "tag", "trophy", "vault", "keycard"])
        .default("layers"),
      // the folder under src/content/docs/docs/ holding this product's docs; defaults to the product's id
      docsDir: z.string().optional(),
      // a white SVG in public/ shown in the generated product art instead of the line emblem, e.g. "/triton.svg"
      logo: z.string().optional(),
      // two colours for the generated product art when there is no cover
      hue: z.tuple([z.string(), z.string()]).default(["#0a1f5c", "#134a5a"]),
      // keep a coming-soon product out of the home page's "What we're building next" list
      hideFromUpcoming: z.boolean().default(false),
      // keep the product out of the navbar menu (coming-soon products are left out anyway)
      hideFromMenu: z.boolean().default(false),
      // show the emblem as a tile in the navbar menu (the framework always shows its logo; everything else is text only)
      menuIcon: z.boolean().default(false),
      featured: z.boolean().default(false),
      // shown as the home page hero; without one, the framework takes the spot
      spotlight: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

// our own games, shown on the home page
const games = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/games" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      status: z.string(),
      tagline: z.string(),
      cover: image(),
      coverAlt: z.string(),
      highlights: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      url: z.url().optional(),
      order: z.number().default(100),
    }),
});

export const collections = {
  products,
  games,
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
};
