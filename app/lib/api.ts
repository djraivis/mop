import { Vehicle } from "./types/vehicle"
import { API_BASE_URL, FETCH_CACHE } from "./config"

export async function getVehicle(id: number): Promise<Vehicle> {
  const response = await fetch(`${API_BASE_URL}/vehicles/${id}`, {
    cache: FETCH_CACHE,
  })
  return response.json()
}
