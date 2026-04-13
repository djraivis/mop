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

type RelatedEntity = {
  url: string
  resource: string
  label: string
}

let apiIndexPromise: Promise<ApiIndex> | null = null

type ApiResourceKey = keyof ApiIndex

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: FETCH_CACHE,
  })

  return response.json()
}

function getResourceFromUrl(url: string): string {
  const segments = url.split("/").filter(Boolean)
  return segments.at(-2) ?? "resource"
}

function normalizeApiUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url
  }

  const base = trimTrailingSlash(API_BASE_URL)

  if (url.startsWith("/")) {
    return `${base}${url}`
  }

  return `${base}/${url}`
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

async function getResourcesByUrls<T>(resource: ApiResourceKey, urls: string[]): Promise<T[]> {
  const resourceBaseUrl = await getResourceUrl(resource)

  return Promise.all(
    urls.map((url) => {
      const resourceUrl = url.startsWith("http") ? url : `${resourceBaseUrl}/${url}`
      return getJson<T>(resourceUrl)
    }),
  )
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
  return getResourcesByUrls<Starship>("starships", urls)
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

export async function getPeopleByUrls(urls: string[]): Promise<Person[]> {
  return getResourcesByUrls<Person>("people", urls)
}

export async function getPlanetsByUrls(urls: string[]): Promise<Planet[]> {
  return getResourcesByUrls<Planet>("planets", urls)
}

export async function getVehiclesByUrls(urls: string[]): Promise<Vehicle[]> {
  return getResourcesByUrls<Vehicle>("vehicles", urls)
}

export async function getSpeciesByUrls(urls: string[]): Promise<Species[]> {
  return getResourcesByUrls<Species>("species", urls)
}

export async function getFilms(urls: string[]): Promise<Film[]> {
  return getResourcesByUrls<Film>("films", urls)
}

export async function getRelatedEntitiesByUrls(urls: string[]): Promise<RelatedEntity[]> {
  const results = await Promise.allSettled(
    urls.map(async (url) => {
      const requestUrl = normalizeApiUrl(url)
      const data = await getJson<Record<string, unknown>>(requestUrl)
      const labelValue = data.name ?? data.title ?? url

      return {
        url: requestUrl,
        resource: getResourceFromUrl(requestUrl),
        label: String(labelValue),
      }
    }),
  )

  return results
    .filter((result): result is PromiseFulfilledResult<RelatedEntity> => result.status === "fulfilled")
    .map((result) => result.value)
}
