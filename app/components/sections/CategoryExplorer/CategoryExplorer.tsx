"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./CategoryExplorer.module.css";

export type CategoryExplorerItem = {
    label: string;
    href: string;
};

export type CategoryExplorerCategory = {
    key: string;
    label: string;
    itemLabel: string;
    items: CategoryExplorerItem[];
};

export default function CategoryExplorer({
    categories,
}: {
    categories: CategoryExplorerCategory[];
}) {
    const router = useRouter();
    const [selectedCategoryKey, setSelectedCategoryKey] = useState("");
    const [selectedItemHref, setSelectedItemHref] = useState("");

    const selectedCategory = categories.find(
        (category) => category.key === selectedCategoryKey,
    );

    function handleCategoryChange(event: React.ChangeEvent<HTMLSelectElement>) {
        setSelectedCategoryKey(event.target.value);
        setSelectedItemHref("");
    }

    function handleItemChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const href = event.target.value;
        setSelectedItemHref(href);

        if (!href) {
            return;
        }

        router.push(href);
    }

    return (
        <section className={styles.container}>
            <div className={styles.panel}>
                <p className={styles.eyebrow}>Star Wars Explorer</p>
                <h1 className={styles.heading}>Select a category</h1>
                <p className={styles.description}>
                    Choose one of the six SWAPI categories, then pick a specific item.
                </p>

                <div className={styles.controls}>
                    <label className={styles.field}>
                        <span className={styles.label}>Category</span>
                        <select
                            className={styles.select}
                            value={selectedCategoryKey}
                            onChange={handleCategoryChange}
                        >
                            <option value="">-- Select category --</option>
                            {categories.map((category) => (
                                <option key={category.key} value={category.key}>
                                    {category.label}
                                </option>
                            ))}
                        </select>
                    </label>

                    {selectedCategory ? (
                        <label className={styles.field}>
                            <span className={styles.label}>{selectedCategory.itemLabel}</span>
                            <select
                                className={styles.select}
                                value={selectedItemHref}
                                onChange={handleItemChange}
                            >
                                <option value="">-- Select {selectedCategory.label.toLowerCase()} item --</option>
                                {selectedCategory.items.map((item) => (
                                    <option key={item.href} value={item.href}>
                                        {item.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    ) : null}
                </div>
            </div>
        </section>
    );
}
