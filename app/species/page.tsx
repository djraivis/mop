import CategoryList from "../components/sections/CategoryList/CategoryList";
import Main from "../components/sections/Main/Main";
import { getSpecies } from "../lib/api";

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function SpeciesPage() {
    const species = await getSpecies();
    const items = species.map((speciesItem) => ({
        key: speciesItem.url,
        name: speciesItem.name,
        meta: speciesItem.classification,
        href: `/species/${getIdFromUrl(speciesItem.url)}`,
    }));

    return (
        <Main topAlign resource="species">
            <CategoryList heading="Species" items={items} />
        </Main>
    );
}