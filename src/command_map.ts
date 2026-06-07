import { State  } from './state.js';
import { NamedAPIResourceList  } from './pokeapi.js';

export async function commandMap(state: State): Promise<void>  {
    const locationArea:NamedAPIResourceList = await state.PokeAPI.fetchLocationArea(state.nextLocationsURL)
    state.nextLocationsURL = locationArea.next
    state.prevLocationsURL = locationArea.previous
    for (const location of locationArea.results) {
        console.log(`  ${location.name}`);
    }
}

export async function commandMapb(state: State): Promise<void>  {
    const locations:NamedAPIResourceList = await state.PokeAPI.fetchLocationArea(state.prevLocationsURL)
    state.nextLocationsURL = locations.next
    state.prevLocationsURL = locations.previous
    for (const location of locations.results) {
        console.log(`  ${location.name}`);
    }
}