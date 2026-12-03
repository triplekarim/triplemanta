import { defineCollection } from "astro:content";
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
      // headline features, shown as a list on the product page and home section
      features: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      // Polar product id: its live price is fetched at build time (see src/lib/polar.ts)
      polarProductId: z.string().optional(),
      // Polar checkout link (https://buy.polar.sh/polar_cl_...): opens as an overlay on the site
      checkoutUrl: z.url().optional(),
      // fallback when there is no Polar product yet, e.g. "$99" or "Free"
      price: z.string().optional(),
      // somewhere else to get it (old store, Creator Store, ...), used when there is no checkoutUrl
      storeUrl: z.url().optional(),
      docs: z.string().optional(),
      cover: image().optional(),
      // emblem for the generated product art
      icon: z
        .enum(["layers", "blaster", "menu", "ai", "vehicle", "bot", "raid", "list", "jetpack", "tag", "trophy", "vault"])
        .default("layers"),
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
