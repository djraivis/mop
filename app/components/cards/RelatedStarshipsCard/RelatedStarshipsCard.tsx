import Link from "next/link";
import { getStarshipsByUrls } from "../../../lib/api";
import styles from "./RelatedStarshipsCard.module.css";

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function RelatedStarshipsCard({ starshipUrls }: { starshipUrls: string[] }) {
    const starships = starshipUrls.length > 0 ? await getStarshipsByUrls(starshipUrls) : [];

    return (
        <section className={styles.card}>
            <h2 className={styles.heading}>{"// Related Starships"}</h2>

            {starships.length > 0 ? (
                <ul className={styles.list}>
                    {starships.map((starship) => (
                        <li key={starship.url} className={styles.item}>
                            <Link className={styles.link} href={`/starships/${getIdFromUrl(starship.url)}`}>
                                <span className={styles.badge}>Ship</span>
                                <span className={styles.title}>{starship.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className={styles.empty}>No related starships.</p>
            )}
        </section>
    );
}