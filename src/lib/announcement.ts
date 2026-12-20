import { getEntry } from "astro:content";

export async function getAnnouncement() {
    const entry = await getEntry("announcement", "announcement");
    return entry?.data.enabled ? entry : undefined;
}
