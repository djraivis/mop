import VehicleCard from "./components/cards/VehicleCard/VehicleCard";
import Main from "./components/sections/Main/Main";
import { getVehicle } from "./lib/api";

export default async function Home() {
  const vehicle = await getVehicle(6);

  return (
    <Main>
      <VehicleCard vehicle={vehicle} />
    </Main>
  );
}
