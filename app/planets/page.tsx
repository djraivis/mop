import CategoryList from "../components/sections/CategoryList/CategoryList";
import Main from "../components/sections/Main/Main";
import { getPlanets } from "../lib/api";

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function PlanetsPage() {
    const planets = await getPlanets();
    const items = planets.map((planet) => ({
        key: planet.url,
        name: planet.name,
        meta: planet.climate,
        href: `/planets/${getIdFromUrl(planet.url)}`,
    }));

    return (
        <Main topAlign resource="planets">
            <CategoryList heading="Planets" items={items} />
        </Main>
    );
}