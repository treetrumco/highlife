import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
    site: "https://highlifechurch.com.au",
    output: "static",
    trailingSlash: "never",
    build: { format: "file" },
    integrations: [sitemap()],
});
