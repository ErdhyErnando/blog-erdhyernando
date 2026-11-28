// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  i18n: {
    locales: ["en", "id"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: true,
    },
  },
  output: "server",
  adapter: cloudflare({
    imageService: "passthrough",
  }),
  site: "https://blog.erdhyernando.xyz",
  // With `prefixDefaultLocale: true`, Astro only routes pages that live under a
  // locale prefix - a page at src/pages/about.astro would 404. Keep this
  // redirect so old bookmarks (and the old nav link) still resolve.
  redirects: {
    "/about": "/en/about",
  },
});
