import { getCollection, type CollectionEntry } from "astro:content";
import { polarPrice } from "./polar";
import { LINKS } from "../site";

export type Product = CollectionEntry<"products"> & {
  href: string;
  priceLabel?: string;
  /** free to get: either marked `status: free` or priced at zero */
  isFree: boolean;
  /** where the main button goes; `overlay` means it opens Polar's embedded checkout */
  cta?: { href: string; label: string; overlay: boolean; external: boolean };
};

export const STATUS_LABEL = {
  free: "Free",
  available: "Available",
  updating: "Update coming",
  "coming-soon": "Coming soon",
} as const;

export const KIND_LABEL = {
  framework: "Framework",
  system: "System",
  companion: "Companion",
  classic: "Classic",
} as const;

/** Products that build on the framework (shown in the ecosystem diagram, "requires Triton" note). */
export const isEcosystem = (p: Product) => p.data.kind === "system" || p.data.kind === "companion";

/** "$0", "0 €", "0.00" and the like all read as "Free". */
const ZERO_PRICE = /^[^\d]*0+(?:[.,]0+)?[^\d]*$/;
const normalizePrice = (label: string | undefined) => (label && ZERO_PRICE.test(label.trim()) ? "Free" : label);

export async function getProducts(): Promise<Product[]> {
  const entries = await getCollection("products");
  const products = await Promise.all(
    entries.map(async (entry) => {
      const d = entry.data;
      const priceLabel = normalizePrice((await polarPrice(d.polarProductId)) ?? d.price);
      const isFree = d.status === "free" || priceLabel === "Free";
      let cta: Product["cta"];
      if (d.status !== "coming-soon") {
        if (d.checkoutUrl) {
          cta = { href: d.checkoutUrl, label: isFree ? "Get it free" : "Buy now", overlay: true, external: false };
        } else if (d.storeUrl) {
          cta = { href: d.storeUrl, label: "View in store", overlay: false, external: true };
        } else if (d.docs) {
          cta = { href: d.docs, label: "Get started", overlay: false, external: false };
        } else {
          // classics without a store page are still handed out through our Discord
          cta = { href: LINKS.discord, label: "Get it on Discord", overlay: false, external: true };
        }
      }
      return { ...entry, href: `/products/${entry.id}`, priceLabel, isFree, cta };
    }),
  );
  return products.sort((a, b) => a.data.order - b.data.order);
}
