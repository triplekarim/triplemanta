import { POLAR_API_URL, getSecret } from "astro:env/server";

/**
 * Build-time price lookup from Polar.
 *
 * Needs POLAR_ACCESS_TOKEN (an organization access token with products:read) in the build
 * environment. Without it, or if Polar can't be reached, prices fall back to the `price` field
 * in each product's frontmatter, so local builds and forks still work.
 *
 * The token is only read here at build time and never reaches the browser.
 */

type PolarPrice = {
  amount_type: "fixed" | "custom" | "free" | string;
  price_amount?: number; // cents
  price_currency?: string;
  is_archived?: boolean;
};

type PolarProduct = {
  id: string;
  name: string;
  is_archived?: boolean;
  prices: PolarPrice[];
};


let cache: Promise<Map<string, string>> | undefined;

function formatPrice(price: PolarPrice): string | undefined {
  if (price.amount_type === "free" || (price.amount_type === "fixed" && price.price_amount === 0)) return "Free";
  if (price.amount_type === "custom") return "Pay what you want";
  if (price.amount_type === "fixed" && price.price_amount != null) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: (price.price_currency ?? "usd").toUpperCase(),
      minimumFractionDigits: price.price_amount % 100 === 0 ? 0 : 2,
    }).format(price.price_amount / 100);
  }
  return undefined;
}

async function fetchPrices(): Promise<Map<string, string>> {
  const token = getSecret("POLAR_ACCESS_TOKEN");
  const prices = new Map<string, string>();
  if (!token) return prices;

  try {
    let page = 1;
    for (;;) {
      const res = await fetch(`${POLAR_API_URL}/products/?is_archived=false&limit=100&page=${page}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Polar API ${res.status}: ${await res.text()}`);
      const body = (await res.json()) as { items: PolarProduct[]; pagination?: { max_page?: number } };
      for (const product of body.items) {
        const active = product.prices.find((p) => !p.is_archived);
        const label = active && formatPrice(active);
        if (label) prices.set(product.id, label);
      }
      if (!body.pagination?.max_page || page >= body.pagination.max_page) break;
      page++;
    }
  } catch (err) {
    // a failed price fetch shouldn't take the whole site down; fall back to frontmatter prices
    console.warn(`[polar] couldn't fetch prices, using frontmatter fallbacks.\n${err}`);
  }
  return prices;
}

/** Price label for a Polar product id, fetched once per build. */
export async function polarPrice(id: string | undefined): Promise<string | undefined> {
  if (!id) return undefined;
  cache ??= fetchPrices();
  return (await cache).get(id);
}
