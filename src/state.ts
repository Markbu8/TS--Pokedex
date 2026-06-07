import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandExplore } from "./command_expore.js";
import { commandMap,commandMapb } from "./command_map.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { PokeAPI,Pokemon } from "./pokeapi.js";
import { commandPokedex } from "./command_pokedex.js";

import { createInterface, type Interface } from "readline";

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    PokeAPI:PokeAPI;
    nextLocationsURL:string | undefined;
    prevLocationsURL:string| undefined;
    caughtpokemon: Record<string, Pokemon>;
};

export function initState(): State {
    return {
        readline:createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
        }),
        commands:getCommands(),
        PokeAPI:new PokeAPI(),
        nextLocationsURL:undefined,
        prevLocationsURL:undefined,
        caughtpokemon:{},
    }
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a list of available commands",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Display next 20 locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Display prev 20 locations",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "explore a location area",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a pokemon from a location area",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a caught Pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Displays your caught Pokemons",
      callback: commandPokedex,
    },
  };
}