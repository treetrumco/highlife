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
export const collections = { videos };
