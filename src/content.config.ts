import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const videos = defineCollection({
    loader: glob({
        pattern: "*.md",
        base: "./content/videos",
        generateId: ({ entry }) => entry.replace(/\.md$/, ""),
    }),
    schema: z.object({ title: z.string().trim(), date: z.coerce.date() }),
});
// Single entry; set `enabled: false` to hide the banner and section.
const announcement = defineCollection({
    loader: glob({ pattern: "announcement.md", base: "./content" }),
    schema: z.object({
        enabled: z.boolean().default(true),
        banner: z.string().trim(),
        eyebrow: z.string().trim().optional(),
        title: z.string().trim(),
    }),
});
export const collections = { videos, announcement };
