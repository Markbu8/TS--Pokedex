import { State  } from './state.js';
import { NamedAPIResourceList,LocationArea  } from './pokeapi.js';

export async function commandExplore(state: State, ...args: string[]): Promise<void>  {
    if (args.length < 1) {
        console.log("Please provide a location area ID");
    }
    const locationArea:LocationArea = await state.PokeAPI.fetchLocationAreaByID(args[0])
    for (const pokemonEncounter of locationArea.pokemon_encounters) {
        console.log(`  ${pokemonEncounter.pokemon.name}`);
    }
}