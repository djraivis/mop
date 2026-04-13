import Link from "next/link";
import styles from "./CategoryCards.module.css";

const CATEGORIES = [
    { key: "films", label: "Films", href: "/films" },
    { key: "people", label: "People", href: "/people" },
    { key: "planets", label: "Planets", href: "/planets" },
    { key: "species", label: "Species", href: "/species" },
    { key: "starships", label: "Starships", href: "/starships" },
    { key: "vehicles", label: "Vehicles", href: "/vehicles" },
];

export default function CategoryCards() {
    return (
        <div className={styles.wrapper}>
            <h1 className={styles.heading}>Star Wars Explorer</h1>
            <div className={styles.grid}>
                {CATEGORIES.map((cat, i) => (
                    <Link
                        key={cat.key}
                        href={cat.href}
                        className={styles.card}
                        data-resource={cat.key}
                        style={{ animationDelay: `${i * 0.1}s` }}
                    >
                        <span className={styles.label}>{cat.label}</span>
                        <span className={styles.arrow}>→</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
