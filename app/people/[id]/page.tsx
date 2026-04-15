import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import Main from "../../components/sections/Main/Main";
import { getPerson } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref, getResourceSubtitle } from "../../lib/getResourceSubtitle";

type PersonPageProps = {
    params: Promise<{ id: string }>;
};

export default async function PersonPage({ params }: PersonPageProps) {
    const { id } = await params;
    const person = await getPerson(Number(id));

    return (
        <Main topAlign resource="people">
            <DetailLayout
                main={
                    <DetailsCard
                        title={person.name}
                        subtitle={getResourceSubtitle(person.url)}
                        backHref={getResourceListHref(person.url)}
                        backLabel={getResourceBackLabel(person.url)}
                        rows={[
                            { label: "Height", value: person.height },
                            { label: "Mass", value: person.mass },
                            { label: "Hair", value: person.hair_color },
                            { label: "Skin", value: person.skin_color },
                            { label: "Eyes", value: person.eye_color },
                            { label: "Birth Year", value: person.birth_year },
                            { label: "Gender", value: person.gender },
                        ]}
                    />
                }
                aside={
                    <RelatedEntitiesPanel
                        groups={[
                            { title: "Homeworld", urls: person.homeworld ? [person.homeworld] : [] }, // Homeworld is a single URL, so we wrap it in an array if it exists
                            { title: "Films", urls: person.films }, // Films is already an array of URLs, so we can just use it directly
                            { title: "Species", urls: person.species },
                            { title: "Vehicles", urls: person.vehicles },
                            { title: "Starships", urls: person.starships },
                        ]}
                    />
                }
            />
        </Main>
    );
}