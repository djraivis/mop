import { getVehicle } from "../../lib/api";
import Main from "../../components/sections/Main/Main";
import VehicleCard from "../../components/cards/VehicleCard/VehicleCard";

type VehiclePageProps = {
    params: Promise<{ id: string }>;
};

export default async function VehiclePage({ params }: VehiclePageProps) {
    const { id } = await params;
    const vehicle = await getVehicle(Number(id));

    return (
        <Main>
            <VehicleCard vehicle={vehicle} />
        </Main>
    );
}
