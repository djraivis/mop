import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import Main from "../../components/sections/Main/Main";
import { getPlanet } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref, getResourceSubtitle } from "../../lib/getResourceSubtitle";

type PlanetPageProps = {
    params: Promise<{ id: string }>;
};

export default async function PlanetPage({ params }: PlanetPageProps) {
    const { id } = await params;
    const planet = await getPlanet(Number(id));

    return (
        <Main topAlign lockToViewport resource="planets">
            <DetailLayout
                main={
                    <DetailsCard
                        title={planet.name}
                        subtitle={getResourceSubtitle(planet.url)}
                        backHref={getResourceListHref(planet.url)}
                        backLabel={getResourceBackLabel(planet.url)}
                        rows={[
                            { label: "Climate", value: planet.climate },
                            { label: "Terrain", value: planet.terrain },
                            { label: "Gravity", value: planet.gravity },
                            { label: "Population", value: planet.population },
                            { label: "Diameter", value: planet.diameter },
                            { label: "Rotation", value: planet.rotation_period },
                            { label: "Orbit", value: planet.orbital_period },
                            { label: "Surface Water", value: planet.surface_water },
                        ]}
                    />
                }
                aside={
                    <RelatedEntitiesPanel
                        groups={[
                            { title: "Residents", urls: planet.residents },
                            { title: "Films", urls: planet.films },
                        ]}
                    />
                }
            />
        </Main>
    );
}