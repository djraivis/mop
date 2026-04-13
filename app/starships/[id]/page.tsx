import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import Main from "../../components/sections/Main/Main";
import { getStarship } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref, getResourceSubtitle } from "../../lib/getResourceSubtitle";

function formatDate(date: string) {
    return new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(date));
}

type StarshipPageProps = {
    params: Promise<{ id: string }>;
};

export default async function StarshipPage({ params }: StarshipPageProps) {
    const { id } = await params;
    const starship = await getStarship(Number(id));

    return (
        <Main topAlign resource="starships">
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
                            { label: "Cost", value: starship.cost_in_credits },
                            { label: "Length", value: starship.length },
                            { label: "Max Speed", value: starship.max_atmosphering_speed },
                            { label: "Class", value: starship.starship_class },
                            { label: "Hyperdrive", value: starship.hyperdrive_rating },
                            { label: "MGLT", value: starship.MGLT },
                            { label: "Crew", value: starship.crew },
                            { label: "Passengers", value: starship.passengers },
                            { label: "Cargo", value: starship.cargo_capacity },
                            { label: "Consumables", value: starship.consumables },
                            { label: "Created", value: formatDate(starship.created) },
                            { label: "Edited", value: formatDate(starship.edited) },
                        ]}
                    />
                }
                aside={<RelatedEntitiesPanel groups={[{ title: "Films", urls: starship.films }]} />}
            />
        </Main>
    );
}
