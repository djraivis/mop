import Link from "next/link";
import { getRelatedEntitiesByUrls } from "../../../lib/api";
import styles from "./RelatedEntitiesPanel.module.css";

type RelatedGroupInput = {
    title: string;
    urls: string[];
};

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
        groups.map(async (group) => ({
            title: group.title,
            items: group.urls.length > 0 ? await getRelatedEntitiesByUrls(group.urls) : [],
        })),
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
                        <section key={group.title} className={styles.group}>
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
