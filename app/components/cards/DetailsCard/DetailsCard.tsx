"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { tiltHandlers } from "../../../lib/tilt";
import styles from "./DetailsCard.module.css";

type DetailRow = {
    label: string;
    value: string;
};

export default function DetailsCard({
    title,
    subtitle,
    rows,
    description,
    backHref,
    backLabel,
}: {
    title: string;
    subtitle?: string;
    rows: DetailRow[];
    description?: string;
    backHref?: string;
    backLabel?: string;
}) {
    const router = useRouter();
    const [isLeaving, setIsLeaving] = useState(false);

    function handleBackClick(event: React.MouseEvent<HTMLAnchorElement>) {
        if (!backHref || isLeaving) {
            return;
        }

        event.preventDefault();
        setIsLeaving(true);

        window.setTimeout(() => {
            router.push(backHref);
        }, 620);
    }

    return (
        <div className={styles.container}>
            <div className={`${styles.topBar} ${isLeaving ? styles.topBarLeaving : ""}`}>
                {backHref && backLabel ? (
                    <nav className={styles.breadcrumb}>
                        <Link href="/" className={styles.breadcrumbLink}>← All Categories</Link>
                        <span className={`${styles.breadcrumbSep} ${styles.breadcrumbSepBack} ${isLeaving ? styles.breadcrumbSepBackLeaving : ""}`}>/</span>
                        <Link
                            href={backHref}
                            className={`${styles.breadcrumbLink} ${styles.breadcrumbBackLink} ${isLeaving ? styles.breadcrumbBackLeaving : ""}`}
                            onClick={handleBackClick}
                            aria-disabled={isLeaving}
                        >
                            {backLabel}
                        </Link>
                    </nav>
                ) : null}
                <h1 className={styles.heading}>{title}</h1>
            </div>
            {subtitle ? <p className={styles.text}>{subtitle}</p> : null}

            <section className={styles.card} {...tiltHandlers}>
                <dl className={styles.metaList}>
                    {rows.map((row) => (
                        <div key={row.label} className={styles.metaRow}>
                            <dt>{row.label}</dt>
                            <dd>{row.value}</dd>
                        </div>
                    ))}
                    {description ? (
                        <div className={styles.metaRow}>
                            <dt>Opening Crawl</dt>
                            <dd className={styles.description}>
                                {description.split(/\r?\n\r?\n/).map((para, i) => (
                                    <p key={i}>{para.replace(/\r?\n/g, " ")}</p>
                                ))}
                            </dd>
                        </div>
                    ) : null}
                </dl>
            </section>
        </div>
    );
}