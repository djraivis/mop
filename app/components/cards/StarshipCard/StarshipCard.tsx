import Link from "next/link";
import styles from "./StarshipCard.module.css";
import { getResourceSubtitle } from "../../../lib/getResourceSubtitle";
import { Starship } from "../../../lib/types/starship";

function formatDate(date: string) {
    return new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(date));
}

export default function StarshipCard({
    starship,
    backHref,
    backLabel,
}: {
    starship: Starship;
    backHref?: string;
    backLabel?: string;
}) {
    return (
        <div className={styles.container}>
            {backHref && backLabel ? <Link href={backHref} className={styles.backLink}>{backLabel}</Link> : null}
            <h1 className={styles.heading}>{starship.name}</h1>
            <p className={styles.text}>{getResourceSubtitle(starship.url)}</p>

            <section className={styles.card}>
                <dl className={styles.metaList}>
                    <div className={styles.metaRow}>
                        <dt>Model</dt>
                        <dd>{starship.model}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Manufacturer</dt>
                        <dd>{starship.manufacturer}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Cost</dt>
                        <dd>{starship.cost_in_credits}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Length</dt>
                        <dd>{starship.length}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Max Speed</dt>
                        <dd>{starship.max_atmosphering_speed}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Class</dt>
                        <dd>{starship.starship_class}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Hyperdrive</dt>
                        <dd>{starship.hyperdrive_rating}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>MGLT</dt>
                        <dd>{starship.MGLT}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Crew</dt>
                        <dd>{starship.crew}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Passengers</dt>
                        <dd>{starship.passengers}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Cargo</dt>
                        <dd>{starship.cargo_capacity}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Consumables</dt>
                        <dd>{starship.consumables}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Created</dt>
                        <dd>{formatDate(starship.created)}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Edited</dt>
                        <dd>{formatDate(starship.edited)}</dd>
                    </div>
                </dl>
            </section>
        </div>
    );
}
