import { config, fields, singleton } from "@keystatic/core";

const quote = (label: string) =>
    fields.object(
        {
            text: fields.text({ label: "Text", multiline: true }),
            reference: fields.text({ label: "Reference", description: "e.g. Psalm 100:4" }),
        },
        { label },
    );

// Image-and-text block on the homepage; one singleton per section.
const section = (label: string, slug: string) =>
    singleton({
        label,
        path: `content/sections/${slug}`,
        format: { contentField: "body" },
        entryLayout: "content",
        schema: {
            eyebrow: fields.text({ label: "Eyebrow" }),
            heading: fields.text({ label: "Heading", validation: { isRequired: true } }),
            images: fields.array(
                fields.object({
                    image: fields.image({
                        label: "Image",
                        directory: `src/assets/sections/${slug}`,
                        publicPath: `../../src/assets/sections/${slug}/`,
                        validation: { isRequired: true },
                    }),
                    alt: fields.text({
                        label: "Description",
                        description: "What's in the image, for screen readers.",
                        validation: { isRequired: true },
                    }),
                }),
                {
                    label: "Images",
                    description: "One image, or two shown side by side.",
                    itemLabel: (props) => props.fields.alt.value || "Image",
                    validation: { length: { min: 1, max: 2 } },
                },
            ),
            body: fields.mdx({ label: "Body", extension: "md" }),
            quote: quote("Quote (optional)"),
        },
    });

export default config({
    // Local files in dev; Keystatic Cloud (commits to GitHub) when deployed.
    // branchPrefix hides other branches (PRs, Renovate) from the branch picker.
    storage: import.meta.env.DEV
        ? { kind: "local" }
        : { kind: "cloud", branchPrefix: "keystatic/" },
    cloud: { project: "highlife-church/highlife-church" },
    ui: {
        brand: { name: "Highlife Church" },
        navigation: {
            Home: [
                "announcement",
                "header",
                "story",
                "pastors",
                "worship",
                "prayerMinistry",
                "podcasts",
            ],
            Settings: ["site"],
        },
    },
    singletons: {
        pastors: section("Pastors", "pastors"),
        worship: section("Worship", "worship"),
        prayerMinistry: section("Prayer ministry", "prayer-ministry"),
        site: singleton({
            label: "Site settings",
            path: "content/site",
            format: "yaml",
            schema: {
                title: fields.text({
                    label: "Site title",
                    description: "Shown in browser tabs, search results and link previews.",
                    validation: { isRequired: true },
                }),
                description: fields.text({
                    label: "Description",
                    description: "One or two sentences for search results and link previews.",
                    multiline: true,
                    validation: { isRequired: true },
                }),
                email: fields.text({
                    label: "Contact email",
                    validation: {
                        isRequired: true,
                        pattern: {
                            regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter an email address",
                        },
                    },
                }),
                facebook: fields.url({ label: "Facebook page" }),
            },
        }),
        announcement: singleton({
            label: "Announcement",
            path: "content/announcement",
            format: { contentField: "body" },
            entryLayout: "content",
            schema: {
                showBanner: fields.checkbox({
                    label: "Show banner",
                    description:
                        "The strip at the top of the page. Links to the section when that's shown too.",
                    defaultValue: true,
                }),
                showSection: fields.checkbox({
                    label: "Show section",
                    description: "The title and body, shown below the header.",
                    defaultValue: true,
                }),
                banner: fields.text({
                    label: "Banner text",
                    validation: { isRequired: true },
                }),
                eyebrow: fields.text({
                    label: "Eyebrow",
                    description: "Optional small text above the title, e.g. a date range.",
                }),
                title: fields.text({ label: "Title", validation: { isRequired: true } }),
                body: fields.mdx({ label: "Body", extension: "md" }),
            },
        }),
        header: singleton({
            label: "Header",
            path: "content/header",
            format: "yaml",
            schema: {
                tagline: fields.text({ label: "Tagline", validation: { isRequired: true } }),
                serviceTime: fields.text({
                    label: "Service time",
                    validation: { isRequired: true },
                }),
                location: fields.object(
                    {
                        name: fields.text({ label: "Name", validation: { isRequired: true } }),
                        address: fields.text({
                            label: "Address",
                            multiline: true,
                            validation: { isRequired: true },
                        }),
                        mapUrl: fields.url({
                            label: "Directions link",
                            validation: { isRequired: true },
                        }),
                    },
                    { label: "Location" },
                ),
                giving: fields.object(
                    {
                        accountName: fields.text({
                            label: "Account name",
                            validation: { isRequired: true },
                        }),
                        bsb: fields.text({ label: "BSB", validation: { isRequired: true } }),
                        accountNumber: fields.text({
                            label: "Account number",
                            validation: { isRequired: true },
                        }),
                    },
                    { label: "Online giving" },
                ),
            },
        }),
        podcasts: singleton({
            label: "Podcasts",
            path: "content/podcasts",
            format: "yaml",
            schema: {
                url: fields.url({
                    label: "Podcast page",
                    description: "Linked as “All messages”.",
                    validation: { isRequired: true },
                }),
                feedUrl: fields.url({
                    label: "RSS feed",
                    description: "Recent episodes are shown from this feed.",
                    validation: { isRequired: true },
                }),
                count: fields.integer({
                    label: "Episodes shown",
                    defaultValue: 3,
                    validation: { isRequired: true, min: 1, max: 10 },
                }),
            },
        }),
        story: singleton({
            label: "Our story",
            path: "content/story",
            format: { contentField: "body" },
            entryLayout: "content",
            schema: {
                body: fields.mdx({ label: "Body", extension: "md" }),
                verse: quote("Verse"),
            },
        }),
    },
});
