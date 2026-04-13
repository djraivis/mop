import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import Main from "../../components/sections/Main/Main";
import { getStarship } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref, getResourceSubtitle } from "../../lib/getResourceSubtitle";

type StarshipPageProps = {
    params: Promise<{ id: string }>;
};

export default async function StarshipPage({ params }: StarshipPageProps) {
    const { id } = await params;
    const starship = await getStarship(Number(id));

    return (
        <Main topAlign lockToViewport resource="starships">
            <DetailLayout
                main={
                    <DetailsCard
                        title={starship.name}
                        subtitle={getResourceSubtitle(starship.url)}
                        backHref={getResourceListHref(starship.url)}
                        backLabel={getResourceBackLabel(starship.url)}
                        rows={[
                            { label: "Model", value: starship.model },
                            { label: "Manufacturer", value: starship.manufacturer },
                            { label: "Cost in credits", value: starship.cost_in_credits },
                            { label: "Length", value: starship.length },
                            { label: "Crew", value: starship.crew },
                            { label: "Passengers", value: starship.passengers },
                            { label: "Cargo capacity", value: starship.cargo_capacity },
                        ]}
                    />
                }
                aside={<RelatedEntitiesPanel groups={[{ title: "Films", urls: starship.films }]} />}
            />
        </Main>
    );
}
