// @ts-check
import { defineConfig, envField } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";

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
        ThemeProvider: "./src/components/docs/ThemeProvider.astro",
        ThemeSelect: "./src/components/docs/ThemeSelect.astro",
      },
      sidebar: [
        {
          label: "Start here",
          items: [{ label: "Getting started", slug: "docs" }],
        },
        {
          label: "Triton Framework",
          items: [{ autogenerate: { directory: "docs/triton" } }],
        },
        {
          label: "Links",
          items: [
            { label: "Products", link: "/products" },
            { label: "Discord", link: "https://discord.gg/wVugAM5k9E", attrs: { target: "_blank" } },
          ],
        },
      ],
      expressiveCode: {
        themes: ["tokyo-night"],
        // rounded, borderless frames on a tonal fill, to match the docs theme (src/styles/starlight.css)
        styleOverrides: {
          borderRadius: "12px",
          borderWidth: "0px",
          codeBackground: "#0d0e12",
          codeFontFamily: 'ui-monospace, "JetBrains Mono", "SFMono-Regular", Menlo, monospace',
          frames: {
            frameBoxShadowCssValue: "inset 0 0 0 1px rgba(226, 228, 236, 0.07)",
            editorTabBarBackground: "#0a0b0e",
            editorActiveTabBackground: "#0d0e12",
            editorActiveTabIndicatorTopColor: "transparent",
            editorActiveTabIndicatorBottomColor: "#b4c0e4",
            editorTabBarBorderBottomColor: "rgba(226, 228, 236, 0.07)",
            terminalTitlebarBackground: "#0a0b0e",
            terminalTitlebarBorderBottomColor: "rgba(226, 228, 236, 0.07)",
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
