import { State } from "./state.js";

export function cleanInput(input: string) :string[]{
    return input.split(" ")
        .map(x => x.trim())
        .filter(x => x.length > 0)
        .map(x => x.toLowerCase());
}

export function startREPL(state: State) {
  const rl = state.rl;
  const commands = state.commands;
  const lineQueue: string[] = [];
  let isProcessing = false;

  rl.prompt();

  async function processNextLine() {
    if (isProcessing || lineQueue.length === 0) return;
    isProcessing = true;

    const line = lineQueue.shift()!;
    const input = cleanInput(line);

    if (input.length === 0) {
      isProcessing = false;
      rl.prompt();
      if (lineQueue.length > 0) processNextLine();
      return;
    }

    const commandName = input[0];
    const commandArgs = input.slice(1);
    const command = commands[commandName];

    try {
      if (command) {
        await command.callback(state, ...commandArgs);
      } else {
        console.log("Unknown command");
      }
    } catch (error) {
      console.error("Error:", error instanceof Error ? error.message : error);
    } finally {
      isProcessing = false;
      try {
        rl.prompt();
        if (lineQueue.length > 0) processNextLine();
      } catch {
        // readline may be closed (e.g. by exit command)
      }
    }
  }

  rl.on("line", (line) => {
    lineQueue.push(line);
    processNextLine();
  });
}
