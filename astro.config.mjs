// @ts-check
import { defineConfig, envField } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import { existsSync, readdirSync, readFileSync } from "node:fs";

// One docs sidebar group per product, read from the product files (the content layer isn't up yet at config time).
// Each product's pages live in src/content/docs/docs/<id>/, or <docsDir>/ if its frontmatter names one; the group's
// label is the product's title, which the docs header (components/docs/Header.astro) matches back to the product.
// Products that aren't out yet, or have no docs folder, are left out.
const KIND_ORDER = { framework: 0, companion: 1, system: 2, classic: 3 };
const productGroups = readdirSync("./src/content/products")
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const src = readFileSync(`./src/content/products/${f}`, "utf8");
    const field = (k) => src.match(new RegExp(`^${k}:\\s*"?([^"\\n]*)"?\\s*$`, "m"))?.[1];
    return {
      title: field("title"),
      dir: field("docsDir") ?? f.replace(/\.md$/, ""),
      kind: field("kind") ?? "system",
      order: Number(field("order") ?? 100),
      released: field("status") !== "coming-soon",
    };
  })
  .filter((p) => p.released && existsSync(`./src/content/docs/docs/${p.dir}`))
  .sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.order - b.order)
  .map((p) => ({ label: p.title, items: [{ autogenerate: { directory: `docs/${p.dir}` } }] }));

export default defineConfig({
  site: "https://triplemanta.com",
  integrations: [
    react(),
    sitemap(),
    // Docs live at /docs: their files sit in src/content/docs/docs/, so every slug starts with "docs/".
    starlight({
      title: "tripleManta Docs",
      logo: { src: "./src/assets/manta.svg", alt: "" },
      favicon: "/favicon.svg",
      disable404Route: true,
      customCss: ["./src/styles/fonts.css", "./src/styles/starlight.css"],
      social: [
        { icon: "discord", label: "Discord", href: "https://discord.gg/wVugAM5k9E" },
      ],
      components: {
        Footer: "./src/components/docs/Footer.astro",
        Header: "./src/components/docs/Header.astro",
        PageFrame: "./src/components/docs/PageFrame.astro",
        ThemeProvider: "./src/components/docs/ThemeProvider.astro",
        ThemeSelect: "./src/components/docs/ThemeSelect.astro",
      },
      // the docs sidebar shows one product's group at a time (src/routeData.ts), with a switcher for the rest
      sidebar: productGroups,
      routeMiddleware: "./src/routeData.ts",
      expressiveCode: {
        themes: ["tokyo-night"],
        // rounded frames on a tonal fill, with no borders or dividing lines, to match the docs theme (src/styles/starlight.css)
        styleOverrides: {
          borderRadius: "12px",
          borderWidth: "0px",
          codeBackground: "#0d0e12",
          codeFontFamily: 'ui-monospace, "JetBrains Mono", "SFMono-Regular", Menlo, monospace',
          frames: {
            frameBoxShadowCssValue: "none",
            editorTabBarBackground: "#0a0b0e",
            editorActiveTabBackground: "#0d0e12",
            editorActiveTabIndicatorTopColor: "transparent",
            editorActiveTabIndicatorBottomColor: "#b4c0e4",
            editorTabBarBorderBottomColor: "transparent",
            terminalTitlebarBackground: "#0a0b0e",
            terminalTitlebarBorderBottomColor: "transparent",
            terminalBackground: "#0d0e12",
            inlineButtonBorder: "transparent",
            inlineButtonBackground: "#e2e4ec",
            inlineButtonBackgroundIdleOpacity: "0.06",
            inlineButtonBackgroundHoverOrFocusOpacity: "0.12",
          },
        },
      },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  env: {
    schema: {
      // read at build time only (src/lib/polar.ts); never shipped to the browser
      POLAR_ACCESS_TOKEN: envField.string({ context: "server", access: "secret", optional: true }),
      POLAR_API_URL: envField.string({ context: "server", access: "public", default: "https://api.polar.sh/v1" }),
    },
  },
});
