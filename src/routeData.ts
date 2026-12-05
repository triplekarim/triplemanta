// Narrows the docs to one product at a time. The sidebar config has one group per product (astro.config.mjs); here
// each page keeps only its own product's pages in the sidebar, prev/next links stop at the product's edges, and the
// full list of products is kept on `locals.docsProducts` for the product switcher (components/docs/Sidebar.astro).
import { defineRouteMiddleware, type StarlightRouteData } from "@astrojs/starlight/route-data";

type Entry = StarlightRouteData["sidebar"][number];
type Link = Extract<Entry, { type: "link" }>;

const linksOf = (entry: Entry): Link[] => (entry.type === "link" ? [entry] : entry.entries.flatMap(linksOf));

export interface DocsProduct {
  label: string;
  href: string;
  current: boolean;
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const groups = route.sidebar.filter((e) => e.type === "group");
  const current = groups.find((g) => linksOf(g).some((l) => l.isCurrent));

  context.locals.docsProducts = groups.map((g) => ({
    label: g.label,
    href: linksOf(g)[0]?.href ?? "/docs/",
    current: g === current,
  }));

  route.sidebar = current ? current.entries : [];

  const inProduct = new Set(current ? linksOf(current).map((l) => l.href) : []);
  const { prev, next } = route.pagination;
  route.pagination = {
    prev: prev && inProduct.has(prev.href) ? prev : undefined,
    next: next && inProduct.has(next.href) ? next : undefined,
  };
});

declare global {
  namespace App {
    interface Locals {
      docsProducts?: DocsProduct[];
    }
  }
}
