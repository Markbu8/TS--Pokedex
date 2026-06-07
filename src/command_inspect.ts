import { State  } from './state.js';
import { Pokemon  } from './pokeapi.js';

export async function commandInspect(state: State,...args: string[]): Promise<void> {
        if (args.length < 1) {
            console.log("Please provide a Pokemon name");
        }
        const pokemon = state.caughtpokemon[args[0]]
        if (pokemon === undefined) {
            console.log("You haven't caught" +args[0])
            return
        }
            console.log(`"stats:"`);
            for (const stat of pokemon.stats) {
                console.log(` -${stat.stat.name}+${stat.base_stat}`);
            }
}