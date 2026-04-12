import styles from "./VehicleCard.module.css";
import { Vehicle } from "../../../lib/types/vehicle";

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>{vehicle.name}</h1>
            <p className={styles.text}>{vehicle.url}</p>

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
                </dl>
            </section>
        </div>
    );
}
