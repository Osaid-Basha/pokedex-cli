import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private static readonly cacheInterval = 5 * 60 * 1000;
  private readonly cache: Cache;

  constructor() {
    this.cache = new Cache(PokeAPI.cacheInterval);
  }

  private getCacheKey(url: string): string {
    const parsedURL = new URL(url);
    parsedURL.searchParams.sort();
    return parsedURL.toString();
  }

  stopCacheReapLoop(): void {
    this.cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
    const cacheKey = this.getCacheKey(url);
    const cachedLocations = this.cache.get<ShallowLocations>(cacheKey);
    if (cachedLocations !== undefined) {
      return cachedLocations;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const locations: ShallowLocations = await response.json();
    this.cache.add(cacheKey, locations);
    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cacheKey = this.getCacheKey(url);
    const cachedLocation = this.cache.get<Location>(cacheKey);
    if (cachedLocation !== undefined) {
      return cachedLocation;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const location: Location = await response.json();
    this.cache.add(cacheKey, location);
    return location;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${encodeURIComponent(pokemonName)}`;
    const cacheKey = this.getCacheKey(url);
    const cachedPokemon = this.cache.get<Pokemon>(cacheKey);
    if (cachedPokemon !== undefined) {
      return cachedPokemon;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const pokemon: Pokemon = await response.json();
    this.cache.add(cacheKey, pokemon);
    return pokemon;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{ name: string; url: string }>;
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: unknown[];
  location: { name: string; url: string };
  names: Array<{ name: string; language: { name: string; url: string } }>;
  pokemon_encounters: Array<{
    pokemon: { name: string; url: string };
    version_details: unknown[];
  }>;
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: { name: string; url: string };
  }>;
  types: Array<{
    slot: number;
    type: { name: string; url: string };
  }>;
};
