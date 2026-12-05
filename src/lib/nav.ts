// What the site navbar (components/layout/Navbar.jsx) needs, built once for both the site layout and the docs header.
import { getCollection } from "astro:content";
import { getImage } from "astro:assets";
import { EMBLEMS } from "./emblems";
import { getProducts } from "./products";
import { LINKS } from "../site";

export async function getNavProps() {
  // only what the menu needs, so the island's props stay small; it lists only products you can get
  const products = (await getProducts())
    .filter((p) => p.data.status !== "coming-soon" && !p.data.hideFromMenu)
    .map((p) => ({
      title: p.data.title,
      tagline: p.data.tagline,
      status: p.data.status,
      kind: p.data.kind,
      hue: p.data.hue,
      emblem: p.data.menuIcon && !p.data.logo ? EMBLEMS[p.data.icon] : undefined,
      logo: p.data.menuIcon ? p.data.logo : undefined,
      href: p.href,
    }));
  const games = await Promise.all(
    (await getCollection("games"))
      .sort((a, b) => a.data.order - b.data.order)
      .map(async (g) => ({
        title: g.data.title,
        tagline: g.data.tagline,
        status: g.data.status,
        thumb: (await getImage({ src: g.data.cover, width: 480, format: "webp" })).src,
        href: `/games/${g.id}`,
      })),
  );
  return { products, games, links: LINKS };
}
