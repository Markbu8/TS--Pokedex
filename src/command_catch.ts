import { State  } from './state.js';
import { NamedAPIResourceList,Pokemon  } from './pokeapi.js';

export async function commandCatch(state: State,...args: string[]): Promise<void> {
        if (args.length < 1) {
            console.log("Please provide a Pokemon name");
        }
        const pokemon:Pokemon = await state.PokeAPI.fetchPokemon(args[0])
        console.log("Throwing a Pokeball at " + args[0]+"...")
        if (Math.floor(Math.random() * 255) > pokemon.base_experience) {
            state.caughtpokemon[args[0]] = pokemon
            console.log("Caught " + args[0])
        }
}