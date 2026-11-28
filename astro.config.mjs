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
  //
  // NB: the `/blog/<slug>` short URLs are NOT listed here on purpose. Astro's
  // dynamic config redirects print a broken target on Cloudflare
  // (`/blog/:slug /blog/:slug/index.html 301`, because
  // @astrojs/underscore-redirects never reads redirect.destination for dynamic
  // routes). They live in public/_redirects as a splat rule instead.
  redirects: {
    "/about": "/en/about",
  },
});
