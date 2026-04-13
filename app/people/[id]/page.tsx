import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import RelatedFilmsCard from "../../components/cards/RelatedFilmsCard/RelatedFilmsCard";
import RelatedStarshipsCard from "../../components/cards/RelatedStarshipsCard/RelatedStarshipsCard";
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
        <Main topAlign>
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
                    <>
                        <RelatedFilmsCard filmUrls={person.films} />
                        <RelatedStarshipsCard starshipUrls={person.starships} />
                    </>
                }
            />
        </Main>
    );
}