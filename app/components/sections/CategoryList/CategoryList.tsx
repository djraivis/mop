import Link from "next/link";
import styles from "./CategoryList.module.css";

export type CategoryListItem = {
    key: string
    name: string
    meta: string
    href?: string
}

export default function CategoryList({
    heading,
    items,
}: {
    heading: string
    items: CategoryListItem[]
}) {
    return (
        <div className={styles.wrapper}>
            <div className={styles.topBar}>
                <Link href="/" className={styles.back}>← All Categories</Link>
                <h1 className={styles.heading}>{heading}</h1>
            </div>
            <div className={styles.grid}>
                {items.map((item, i) => (
                    item.href ? (
                        <Link
                            key={item.key}
                            href={item.href}
                            className={styles.card}
                            style={{ animationDelay: `${i * 0.06}s` }}
                        >
                            <span className={styles.name}>{item.name}</span>
                            <span className={styles.meta}>{item.meta}</span>
                        </Link>
                    ) : (
                        <div
                            key={item.key}
                            className={`${styles.card} ${styles.cardStatic}`}
                            style={{ animationDelay: `${i * 0.06}s` }}
                        >
                            <span className={styles.name}>{item.name}</span>
                            <span className={styles.meta}>{item.meta}</span>
                        </div>
                    )
                ))}
            </div>
        </div>
    )
}
