import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import VehicleCard from "../../components/cards/VehicleCard/VehicleCard";
import Main from "../../components/sections/Main/Main";
import { getVehicle } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref } from "../../lib/getResourceSubtitle";

type VehiclePageProps = {
    params: Promise<{ id: string }>;
};

export default async function VehiclePage({ params }: VehiclePageProps) {
    const { id } = await params;
    const vehicle = await getVehicle(Number(id));

    return (
        <Main topAlign resource="vehicles">
            <DetailLayout
                main={
                    <VehicleCard
                        vehicle={vehicle}
                        backHref={getResourceListHref(vehicle.url)}
                        backLabel={getResourceBackLabel(vehicle.url)}
                    />
                }
                aside={<RelatedEntitiesPanel groups={[{ title: "Films", urls: vehicle.films }]} />}
            />
        </Main>
    );
}
