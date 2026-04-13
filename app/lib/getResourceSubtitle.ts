const resourceLabels: Record<string, string> = {
  films: "Films",
  people: "People",
  planets: "Planets",
  species: "Species",
  vehicles: "Vehicles",
  starships: "Starships",
}

export function getResourceSubtitle(url: string): string {
  const segments = url.split("/").filter(Boolean)
  const resource = segments.at(-2)
  const id = segments.at(-1)

  if (!resource) {
    return "Resource"
  }

  const label = resourceLabels[resource] || resource

  return id ? `${label} / ${id}` : label
}

export function getResourceListHref(url: string): string {
  const segments = url.split("/").filter(Boolean)
  const resource = segments.at(-2)

  return resource ? `/${resource}` : "/"
}

export function getResourceBackLabel(url: string): string {
  const segments = url.split("/").filter(Boolean)
  const resource = segments.at(-2)

  if (!resource) {
    return "Back to list"
  }

  const label = resourceLabels[resource] || resource

  return `Back to ${label}`
}
