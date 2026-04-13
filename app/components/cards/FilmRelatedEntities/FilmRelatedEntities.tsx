import Link from "next/link";
import {
    getPeopleByUrls,
    getPlanetsByUrls,
    getSpeciesByUrls,
    getStarshipsByUrls,
    getVehiclesByUrls,
} from "../../../lib/api";
import { Film } from "../../../lib/types/film";
import styles from "./FilmRelatedEntities.module.css";

type Group = {
    title: string;
    items: { label: string; href: string }[];
};

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function FilmRelatedEntities({ film }: { film: Film }) {
    const [people, planets, starships, vehicles, species] = await Promise.all([
        film.characters.length > 0 ? getPeopleByUrls(film.characters) : Promise.resolve([]),
        film.planets.length > 0 ? getPlanetsByUrls(film.planets) : Promise.resolve([]),
        film.starships.length > 0 ? getStarshipsByUrls(film.starships) : Promise.resolve([]),
        film.vehicles.length > 0 ? getVehiclesByUrls(film.vehicles) : Promise.resolve([]),
        film.species.length > 0 ? getSpeciesByUrls(film.species) : Promise.resolve([]),
    ]);

    const groups: Group[] = [
        {
            title: "Characters",
            items: people.map((person) => ({
                label: person.name,
                href: `/people/${getIdFromUrl(person.url)}`,
            })),
        },
        {
            title: "Planets",
            items: planets.map((planet) => ({
                label: planet.name,
                href: `/planets/${getIdFromUrl(planet.url)}`,
            })),
        },
        {
            title: "Starships",
            items: starships.map((starship) => ({
                label: starship.name,
                href: `/starships/${getIdFromUrl(starship.url)}`,
            })),
        },
        {
            title: "Vehicles",
            items: vehicles.map((vehicle) => ({
                label: vehicle.name,
                href: `/vehicles/${getIdFromUrl(vehicle.url)}`,
            })),
        },
        {
            title: "Species",
            items: species.map((speciesItem) => ({
                label: speciesItem.name,
                href: `/species/${getIdFromUrl(speciesItem.url)}`,
            })),
        },
    ].filter((group) => group.items.length > 0);

    return (
        <section className={styles.panel}>
            <h2 className={styles.heading}>{"// Related Entities"}</h2>

            {groups.length === 0 ? (
                <p className={styles.empty}>No related entities.</p>
            ) : (
                <div className={styles.groups}>
                    {groups.map((group) => (
                        <section key={group.title} className={styles.group}>
                            <h3 className={styles.groupTitle}>{group.title}</h3>
                            <ul className={styles.list}>
                                {group.items.map((item) => (
                                    <li key={`${group.title}-${item.href}`} className={styles.item}>
                                        <Link href={item.href} className={styles.link}>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            )}
        </section>
    );
}
