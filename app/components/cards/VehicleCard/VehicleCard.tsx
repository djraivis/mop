import Link from "next/link";
import styles from "./VehicleCard.module.css";
import { getResourceSubtitle } from "../../../lib/getResourceSubtitle";
import { Vehicle } from "../../../lib/types/vehicle";

export default function VehicleCard({
    vehicle,
    backHref,
    backLabel,
}: {
    vehicle: Vehicle;
    backHref?: string;
    backLabel?: string;
}) {
    return (
        <div className={styles.container}>
            {backHref && backLabel ? <Link href={backHref} className={styles.backLink}>{backLabel}</Link> : null}
            <h1 className={styles.heading}>{vehicle.name}</h1>
            <p className={styles.text}>{getResourceSubtitle(vehicle.url)}</p>

            <section className={styles.card}>
                <dl className={styles.metaList}>
                    <div className={styles.metaRow}>
                        <dt>Model</dt>
                        <dd>{vehicle.model}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Manufacturer</dt>
                        <dd>{vehicle.manufacturer}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Cost</dt>
                        <dd>{vehicle.cost_in_credits}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Length</dt>
                        <dd>{vehicle.length}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Max Speed</dt>
                        <dd>{vehicle.max_atmosphering_speed}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Class</dt>
                        <dd>{vehicle.vehicle_class}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Crew</dt>
                        <dd>{vehicle.crew}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Passengers</dt>
                        <dd>{vehicle.passengers}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Cargo</dt>
                        <dd>{vehicle.cargo_capacity}</dd>
                    </div>
                </dl>
            </section>
        </div>
    );
}
