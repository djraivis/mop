import CategoryList from "../components/sections/CategoryList/CategoryList";
import Main from "../components/sections/Main/Main";
import { getVehicles } from "../lib/api";

function getIdFromUrl(url: string) {
    return url.split("/").filter(Boolean).pop();
}

export default async function VehiclesPage() {
    const vehicles = await getVehicles();
    const items = vehicles.map((vehicle) => ({
        key: vehicle.url,
        name: vehicle.name,
        meta: vehicle.vehicle_class,
        href: `/vehicles/${getIdFromUrl(vehicle.url)}`,
    }));

    return (
        <Main topAlign resource="vehicles">
            <CategoryList heading="Vehicles" items={items} />
        </Main>
    );
}