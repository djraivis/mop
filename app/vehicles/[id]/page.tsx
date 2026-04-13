import DetailsCard from "../../components/cards/DetailsCard/DetailsCard";
import RelatedEntitiesPanel from "../../components/cards/RelatedEntitiesPanel/RelatedEntitiesPanel";
import DetailLayout from "../../components/sections/DetailLayout/DetailLayout";
import Main from "../../components/sections/Main/Main";
import { getVehicle } from "../../lib/api";
import { getResourceBackLabel, getResourceListHref, getResourceSubtitle } from "../../lib/getResourceSubtitle";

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
                    <DetailsCard
                        title={vehicle.name}
                        subtitle={getResourceSubtitle(vehicle.url)}
                        backHref={getResourceListHref(vehicle.url)}
                        backLabel={getResourceBackLabel(vehicle.url)}
                        rows={[
                            { label: "Model", value: vehicle.model },
                            { label: "Manufacturer", value: vehicle.manufacturer },
                            { label: "Cost", value: vehicle.cost_in_credits },
                            { label: "Length", value: vehicle.length },
                            { label: "Max Speed", value: vehicle.max_atmosphering_speed },
                            { label: "Class", value: vehicle.vehicle_class },
                            { label: "Crew", value: vehicle.crew },
                            { label: "Passengers", value: vehicle.passengers },
                            { label: "Cargo", value: vehicle.cargo_capacity },
                        ]}
                    />
                }
                aside={<RelatedEntitiesPanel groups={[{ title: "Films", urls: vehicle.films }]} />}
            />
        </Main>
    );
}
