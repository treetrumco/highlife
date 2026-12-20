import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import cms from "./src/cms/integration";

export default defineConfig({
    site: "https://highlifechurch.com.au",
    output: "static",
    trailingSlash: "never",
    build: { format: "file" },
    integrations: [react(), cms(), sitemap({ filter: (page) => !page.includes("/keystatic") })],
});
