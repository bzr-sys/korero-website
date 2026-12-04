import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://koreroapp.com",
  // Early access ended; Korero runs on any Bazaar org plan
  redirects: { "/early-access": "/", "/pricing": "/" },
  integrations: [sitemap()],
  // Astro 7 defaults to "jsx", which drops spaces between inline elements
  compressHTML: true,
  vite: { plugins: [tailwindcss()] },
});
