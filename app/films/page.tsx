import CategoryList from "../components/sections/CategoryList/CategoryList";
import Main from "../components/sections/Main/Main";
import { getAllFilms } from "../lib/api";

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function FilmsPage() {
    const films = await getAllFilms();
    const items = films.map((film) => ({
        key: film.url,
        name: film.title,
        meta: `Episode ${film.episode_id}`,
        href: `/films/${getIdFromUrl(film.url)}`,
    }));

    return (
        <Main topAlign resource="films">
            <CategoryList heading="Films" items={items} />
        </Main>
    );
}