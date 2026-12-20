import keystatic from "@keystatic/astro";
import type { AstroIntegration } from "astro";

// Dev: Keystatic's own (on-demand) routes, editing local files.
// Build: a prerendered admin page instead, so the site needs no server adapter.
export default function cms(): AstroIntegration {
    const dev = keystatic() as AstroIntegration;
    return {
        name: "cms",
        hooks: {
            "astro:config:setup": (options) => {
                if (options.command === "dev") return dev.hooks["astro:config:setup"]?.(options);
                options.injectRoute({
                    pattern: "/keystatic",
                    entrypoint: new URL("admin.astro", import.meta.url),
                    prerender: true,
                });
            },
        },
    };
}
