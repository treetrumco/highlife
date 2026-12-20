import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

// Edited via Keystatic (keystatic.config.ts); keep both schemas in sync.

const videos = defineCollection({
    loader: glob({
        pattern: "*.md",
        base: "./content/videos",
        generateId: ({ entry }) => entry.replace(/\.md$/, ""),
    }),
    schema: z.object({ title: z.string().trim(), date: z.coerce.date() }),
});

// Singletons: one file each, read with getEntry(name, name).
const single = (pattern: string) => glob({ pattern, base: "./content" });
const quote = z
    .object({ text: z.string().trim(), reference: z.string().trim() })
    .partial()
    .optional()
    .transform((v) => (v?.text ? { text: v.text, reference: v.reference ?? "" } : undefined));

const site = defineCollection({
    loader: single("site.yaml"),
    schema: z.object({
        title: z.string().trim(),
        description: z.string().trim(),
        email: z.email(),
        // Keystatic saves empty URL fields as null.
        facebook: z.url().nullish(),
    }),
});

const announcement = defineCollection({
    loader: single("announcement.md"),
    schema: z.object({
        showBanner: z.boolean().default(true),
        showSection: z.boolean().default(true),
        banner: z.string().trim(),
        eyebrow: z.string().trim().nullish(),
        title: z.string().trim(),
    }),
});

const header = defineCollection({
    loader: single("header.yaml"),
    schema: z.object({
        tagline: z.string().trim(),
        serviceTime: z.string().trim(),
        location: z.object({
            name: z.string().trim(),
            address: z.string().trim(),
            mapUrl: z.url(),
        }),
        giving: z.object({
            accountName: z.string().trim(),
            bsb: z.string().trim(),
            accountNumber: z.string().trim(),
        }),
    }),
});

const podcasts = defineCollection({
    loader: single("podcasts.yaml"),
    schema: z.object({
        url: z.url(),
        feedUrl: z.url(),
        count: z.number().int().min(1).max(10).default(3),
    }),
});

const story = defineCollection({
    loader: single("story.md"),
    schema: z.object({ verse: quote }),
});

// One file per homepage section; order is set in Sections.astro.
const sections = defineCollection({
    loader: glob({ pattern: "*.md", base: "./content/sections" }),
    schema: ({ image }) =>
        z.object({
            eyebrow: z.string().trim().default(""),
            heading: z.string().trim(),
            images: z.array(z.object({ image: image(), alt: z.string().trim() })).min(1),
            quote,
        }),
});

export const collections = { site, videos, announcement, header, podcasts, story, sections };
