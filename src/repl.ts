import { State  } from './state.js';

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(" ").filter(Boolean);
}

export async  function startREPL(state: State) {
  state.readline.prompt();

  state.readline.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      state.readline.prompt();
      return;
    }
    const commandName = words[0];
    const args = words.slice(1);
    const cmd = state.commands[commandName];
    if (cmd) {
      try {
      await cmd.callback(state,...args);
      } catch (err) {
        console.error("Something went wrong:", err);
      }
    } else {
        console.log(`Unknown command: ${words[0]}`);
    }
    state.readline.prompt();
  });
}