import CategoryList from "../components/sections/CategoryList/CategoryList";
import Main from "../components/sections/Main/Main";
import { getStarships } from "../lib/api";

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function StarshipsPage() {
    const starships = await getStarships();
    const items = starships.map((starship) => ({
        key: starship.url,
        name: starship.name,
        meta: starship.starship_class,
        href: `/starships/${getIdFromUrl(starship.url)}`,
    }));

    return (
        <Main topAlign resource="starships">
            <CategoryList heading="Starships" items={items} />
        </Main>
    );
}
