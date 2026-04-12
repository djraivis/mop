import styles from "./VehicleCard.module.css";
import { Vehicle } from "../../../lib/types/vehicle";

function formatDate(date: string) {
    return new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(date));
}

function getFilmLabel(filmUrl: string) {
    const filmId = filmUrl.split("/").filter(Boolean).pop();

    return filmId ? `Film ${filmId}` : "Film";
}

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
                    <div className={styles.metaRow}>
                        <dt>Consumables</dt>
                        <dd>{vehicle.consumables}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Films</dt>
                        <dd>
                            <ul className={styles.filmList}>
                                {vehicle.films.map((film) => (
                                    <li key={film} className={styles.filmItem}>
                                        <a className={styles.filmLink} href={film} target="_blank" rel="noreferrer">
                                            {getFilmLabel(film)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Created</dt>
                        <dd>{formatDate(vehicle.created)}</dd>
                    </div>
                    <div className={styles.metaRow}>
                        <dt>Edited</dt>
                        <dd>{formatDate(vehicle.edited)}</dd>
                    </div>
                </dl>
            </section>
        </div>
    );
}
