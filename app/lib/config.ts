export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://swapi.info/api";

export const FETCH_CACHE =
  (process.env.NEXT_PUBLIC_CACHE_MODE as RequestCache) || "no-store";
