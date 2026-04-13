import { getFilms } from "../../../lib/api";
import styles from "./RelatedFilmsCard.module.css";

export default async function RelatedFilmsCard({ filmUrls }: { filmUrls: string[] }) {
    const films = filmUrls.length > 0 ? await getFilms(filmUrls) : [];

    return (
        <section className={styles.card}>
            <h2 className={styles.heading}>{"// Related Films"}</h2>

            {films.length > 0 ? (
                <ul className={styles.list}>
                    {films.map((film) => (
                        <li key={film.url} className={styles.item}>
                            <a className={styles.link} href={film.url} target="_blank" rel="noreferrer">
                                <span className={styles.episode}>Ep {film.episode_id}</span>
                                <span className={styles.title}>{film.title}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className={styles.empty}>No related films.</p>
            )}
        </section>
    );
}
