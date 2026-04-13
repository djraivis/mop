import { API_BASE_URL, FETCH_CACHE } from "./config"
import { Film } from "./types/film"
import { Person } from "./types/person"
import { Planet } from "./types/planet"
import { Starship } from "./types/starship"
import { Species } from "./types/species"
import { Vehicle } from "./types/vehicle"

type ApiIndex = {
  films: string
  people: string
  planets: string
  species: string
  vehicles: string
  starships: string
}

let apiIndexPromise: Promise<ApiIndex> | null = null

type ApiResourceKey = keyof ApiIndex

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: FETCH_CACHE,
  })

  return response.json()
}

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "")
}

async function getApiIndex(): Promise<ApiIndex> {
  if (!apiIndexPromise) {
    apiIndexPromise = getJson<ApiIndex>(API_BASE_URL)
  }

  return apiIndexPromise
}

async function getResourceUrl(resource: ApiResourceKey): Promise<string> {
  const apiIndex = await getApiIndex()
  return trimTrailingSlash(apiIndex[resource])
}

export async function getVehicle(id: number): Promise<Vehicle> {
  const vehiclesUrl = await getResourceUrl("vehicles")
  return getJson<Vehicle>(`${vehiclesUrl}/${id}`)
}

export async function getVehicles(): Promise<Vehicle[]> {
  const vehiclesUrl = await getResourceUrl("vehicles")
  return getJson<Vehicle[]>(vehiclesUrl)
}

export async function getFilm(id: number): Promise<Film> {
  const filmsUrl = await getResourceUrl("films")
  return getJson<Film>(`${filmsUrl}/${id}`)
}

export async function getStarship(id: number): Promise<Starship> {
  const starshipsUrl = await getResourceUrl("starships")
  return getJson<Starship>(`${starshipsUrl}/${id}`)
}

export async function getStarships(): Promise<Starship[]> {
  const starshipsUrl = await getResourceUrl("starships")
  return getJson<Starship[]>(starshipsUrl)
}

export async function getStarshipsByUrls(urls: string[]): Promise<Starship[]> {
  const starshipsBaseUrl = await getResourceUrl("starships")

  return Promise.all(
    urls.map((url) => {
      const starshipUrl = url.startsWith("http") ? url : `${starshipsBaseUrl}/${url}`
      return getJson<Starship>(starshipUrl)
    }),
  )
}

export async function getAllFilms(): Promise<Film[]> {
  const filmsUrl = await getResourceUrl("films")
  return getJson<Film[]>(filmsUrl)
}

export async function getPeople(): Promise<Person[]> {
  const peopleUrl = await getResourceUrl("people")
  return getJson<Person[]>(peopleUrl)
}

export async function getPerson(id: number): Promise<Person> {
  const peopleUrl = await getResourceUrl("people")
  return getJson<Person>(`${peopleUrl}/${id}`)
}

export async function getPlanets(): Promise<Planet[]> {
  const planetsUrl = await getResourceUrl("planets")
  return getJson<Planet[]>(planetsUrl)
}

export async function getPlanet(id: number): Promise<Planet> {
  const planetsUrl = await getResourceUrl("planets")
  return getJson<Planet>(`${planetsUrl}/${id}`)
}

export async function getSpecies(): Promise<Species[]> {
  const speciesUrl = await getResourceUrl("species")
  return getJson<Species[]>(speciesUrl)
}

export async function getSpeciesById(id: number): Promise<Species> {
  const speciesUrl = await getResourceUrl("species")
  return getJson<Species>(`${speciesUrl}/${id}`)
}

export async function getFilms(urls: string[]): Promise<Film[]> {
  const filmsBaseUrl = await getResourceUrl("films")

  return Promise.all(
    urls.map((url) => {
      const filmUrl = url.startsWith("http") ? url : `${filmsBaseUrl}/${url}`
      return getJson<Film>(filmUrl)
    }),
  )
}
