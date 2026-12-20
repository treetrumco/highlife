import { getEntry, render } from "astro:content";

export async function getAnnouncement() {
    const entry = (await getEntry("announcement", "announcement"))!;
    const { showBanner, showSection } = entry.data;
    return {
        ...entry.data,
        banner: showBanner ? entry.data.banner : undefined,
        Content: showSection ? (await render(entry)).Content : undefined,
    };
}
