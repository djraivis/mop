"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./CategoryList.module.css";

export type CategoryListItem = {
    key: string
    name: string
    meta: string
    href?: string
}

type SortMode = "original" | "asc" | "desc";

function normaliseMeta(value: string): string {
    return value.toLowerCase() === "none" ? "n/a" : value;
}

export default function CategoryList({
    heading,
    items,
}: {
    heading: string
    items: CategoryListItem[]
}) {
    const [sortMode, setSortMode] = useState<SortMode>("original");

    const sortedItems = useMemo(() => {
        if (sortMode === "original") {
            return items;
        }

        const sorted = [...items].sort((a, b) =>
            a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" })
        );

        return sortMode === "asc" ? sorted : sorted.reverse();
    }, [items, sortMode]);

    return (
        <div className={styles.wrapper}>
            <div className={styles.topBar}>
                <Link href="/" className={styles.back}>← All Categories</Link>
                <h1 className={styles.heading}>{heading}</h1>
                <div className={styles.sortControls} aria-label="Sort category items">
                    <button
                        type="button"
                        className={`${styles.sortButton} ${sortMode === "original" ? styles.sortButtonActive : ""}`}
                        onClick={() => setSortMode("original")}
                        aria-pressed={sortMode === "original"}
                    >
                        ◉ Original
                    </button>
                    <button
                        type="button"
                        className={`${styles.sortButton} ${sortMode === "asc" ? styles.sortButtonActive : ""}`}
                        onClick={() => setSortMode("asc")}
                        aria-pressed={sortMode === "asc"}
                    >
                        ↑ Asc
                    </button>
                    <button
                        type="button"
                        className={`${styles.sortButton} ${sortMode === "desc" ? styles.sortButtonActive : ""}`}
                        onClick={() => setSortMode("desc")}
                        aria-pressed={sortMode === "desc"}
                    >
                        ↓ Desc
                    </button>
                </div>
            </div>
            <div className={styles.grid}>
                {sortedItems.map((item, i) => (
                    item.href ? (
                        <Link
                            key={item.key}
                            href={item.href}
                            className={styles.card}
                            style={{ animationDelay: `${i * 0.06}s` }}
                        >
                            <span className={styles.name}>{item.name}</span>
                            <span className={styles.meta}>{normaliseMeta(item.meta)}</span>
                        </Link>
                    ) : (
                        <div
                            key={item.key}
                            className={`${styles.card} ${styles.cardStatic}`}
                            style={{ animationDelay: `${i * 0.06}s` }}
                        >
                            <span className={styles.name}>{item.name}</span>
                            <span className={styles.meta}>{normaliseMeta(item.meta)}</span>
                        </div>
                    )
                ))}
            </div>
        </div>
    )
}
