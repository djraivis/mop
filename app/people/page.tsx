import CategoryList from "../components/sections/CategoryList/CategoryList";
import Main from "../components/sections/Main/Main";
import { getPeople } from "../lib/api";

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function PeoplePage() {
    const people = await getPeople();
    const items = people.map((person) => ({
        key: person.url,
        name: person.name,
        meta: person.gender,
        href: `/people/${getIdFromUrl(person.url)}`,
    }));

    return (
        <Main topAlign resource="people">
            <CategoryList heading="People" items={items} />
        </Main>
    );
}