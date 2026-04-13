import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import Main from "../../components/sections/Main/Main";
import { getSpeciesById } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref, getResourceSubtitle } from "../../lib/getResourceSubtitle";

type SpeciesPageProps = {
    params: Promise<{ id: string }>;
};

export default async function SpeciesPage({ params }: SpeciesPageProps) {
    const { id } = await params;
    const species = await getSpeciesById(Number(id));

    return (
        <Main topAlign lockToViewport resource="species">
            <DetailLayout
                main={
                    <DetailsCard
                        title={species.name}
                        subtitle={getResourceSubtitle(species.url)}
                        backHref={getResourceListHref(species.url)}
                        backLabel={getResourceBackLabel(species.url)}
                        rows={[
                            { label: "Classification", value: species.classification },
                            { label: "Designation", value: species.designation },
                            { label: "Avg Height", value: species.average_height },
                            { label: "Avg Lifespan", value: species.average_lifespan },
                            { label: "Language", value: species.language },
                            { label: "Skin Colors", value: species.skin_colors },
                            { label: "Hair Colors", value: species.hair_colors },
                            { label: "Eye Colors", value: species.eye_colors },
                        ]}
                    />
                }
                aside={
                    <RelatedEntitiesPanel
                        groups={[
                            { title: "Homeworld", urls: species.homeworld ? [species.homeworld] : [] },
                            { title: "People", urls: species.people },
                            { title: "Films", urls: species.films },
                        ]}
                    />
                }
            />
        </Main>
    );
}