import Link from "next/link";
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
    return (
        <div className={styles.container}>
            {backHref && backLabel ? <Link href={backHref} className={styles.backLink}>{backLabel}</Link> : null}
            <h1 className={styles.heading}>{title}</h1>
            {subtitle ? <p className={styles.text}>{subtitle}</p> : null}

            <section className={styles.card}>
                {description ? <p className={styles.description}>{description}</p> : null}

                <dl className={styles.metaList}>
                    {rows.map((row) => (
                        <div key={row.label} className={styles.metaRow}>
                            <dt>{row.label}</dt>
                            <dd>{row.value}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        </div>
    );
}