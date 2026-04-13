import Link from "next/link";
import { getRelatedEntitiesByUrls } from "../../../lib/api";
import styles from "./RelatedEntitiesPanel.module.css";

type RelatedGroupInput = {
    title: string;
    urls: string[];
};

type ResourceKey = "films" | "people" | "planets" | "species" | "starships" | "vehicles";

const FALLBACK_RGB = "0, 255, 140";

const resourceRgbMap: Record<ResourceKey, string> = {
    films: "255, 208, 92",
    people: "90, 224, 255",
    planets: "157, 255, 132",
    species: "255, 143, 219",
    starships: "150, 170, 255",
    vehicles: "255, 166, 102",
};

function resourceFromTitle(title: string): ResourceKey | null {
    const normalized = title.trim().toLowerCase();

    if (normalized === "characters") {
        return "people";
    }

    if (normalized === "homeworld") {
        return "planets";
    }

    if (normalized in resourceRgbMap) {
        return normalized as ResourceKey;
    }

    return null;
}

function getDetailHref(url: string) {
    const segments = url.split("/").filter(Boolean);
    const resource = segments.at(-2);
    const id = segments.at(-1);

    if (!resource || !id) {
        return "/";
    }

    return `/${resource}/${id}`;
}

export default async function RelatedEntitiesPanel({
    heading = "// Related Entities",
    groups,
}: {
    heading?: string;
    groups: RelatedGroupInput[];
}) {
    const groupResults = await Promise.all(
        groups.map(async (group) => {
            try {
                return {
                    title: group.title,
                    items: group.urls.length > 0 ? await getRelatedEntitiesByUrls(group.urls) : [],
                };
            } catch {
                return {
                    title: group.title,
                    items: [],
                };
            }
        }),
    );

    const visibleGroups = groupResults.filter((group) => group.items.length > 0);

    return (
        <section className={styles.panel}>
            <h2 className={styles.heading}>{heading}</h2>

            {visibleGroups.length === 0 ? (
                <p className={styles.empty}>No related entities.</p>
            ) : (
                <div className={styles.groups}>
                    {visibleGroups.map((group) => (
                        <section
                            key={group.title}
                            className={styles.group}
                            style={{
                                ["--entity-rgb" as string]: resourceRgbMap[
                                    (group.items[0]?.resource as ResourceKey) ?? resourceFromTitle(group.title) ?? "people"
                                ] ?? FALLBACK_RGB,
                            }}
                        >
                            <h3 className={styles.groupTitle}>{group.title}</h3>
                            <ul className={styles.list}>
                                {group.items.map((item) => (
                                    <li key={`${group.title}-${item.url}`} className={styles.item}>
                                        <Link href={getDetailHref(item.url)} className={styles.link}>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            )}
        </section>
    );
}
