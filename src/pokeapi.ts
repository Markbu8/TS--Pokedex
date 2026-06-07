import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  #cache = new Cache(60 * 1000 * 2)

  async fetchPokemon(name: string): Promise<Pokemon> {
      const fullUrl = "https://pokeapi.co/api/v2/pokemon/" + name
      return this.getOrCache<Pokemon>(fullUrl)
  }

  async fetchLocationArea(pageURL?: string): Promise<NamedAPIResourceList> {
      const fullUrl = pageURL ?? "https://pokeapi.co/api/v2/location-area"
      return this.getOrCache<NamedAPIResourceList>(fullUrl)
  }

  async fetchLocationAreaByID(ID?: string): Promise<LocationArea> {
      const fullUrl = "https://pokeapi.co/api/v2/location-area/" + ID
      return this.getOrCache<LocationArea>(fullUrl)
  }

  async fetchLocation(locationName: string): Promise<Location> {
      const fullUrl = "https://pokeapi.co/api/v2/location/" + locationName
      return this.getOrCache<Location>(fullUrl)  
  }

  async getOrCache<T>(fullUrl:string): Promise<T> {
      const val = this.getfromCache(fullUrl)  
      if (val) {
          return val as T;
      }
      const response = await fetch(fullUrl);
      const data = await response.json();
      this.setinCache(fullUrl, data);
      return data as T;
  }

  getfromCache(key:string|undefined): any {
    if (!key) {
      return undefined;
    } 
    const val = this.#cache.get(key)
    if (val) {
      return val;
    }
  }

  setinCache(key:string,val:any): void {
    this.#cache.add(key,val)
  }
}

export type Pokemon = {
  id:number;
  name: string;
  base_experience: number;
    height: string;
      weight: string;
        stats: PokemonStat[];
};

export type PokemonStat  = {
  stat:NamedAPIResource;
  base_stat: number;
};

export type NamedAPIResourceList  = {
  count:number;
  next: string;
  previous: string;
  results: NamedAPIResource[];
};

export type Location = {
  id:number;
  name: string;
  region: NamedAPIResource;
  areas: NamedAPIResource;
};

export type LocationArea  = {
  id:number;
  name: string;
  game_index: number;
  pokemon_encounters: PokemonEncounter[];
};

export type PokemonEncounter  = {
  pokemon:NamedAPIResource;
};

export type NamedAPIResource = {
  name:string;
  url:string;
}