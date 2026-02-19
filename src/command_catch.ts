import { State } from "./state.js";

function getCatchChance(baseExperience: number): number {
  return Math.max(0.05, Math.min(0.95, 1 - baseExperience / 500));
}

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const pokemonName = args[0];
  if (!pokemonName) {
    console.log("Please provide a Pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
  const catchChance = getCatchChance(pokemon.base_experience);

  if (Math.random() < catchChance) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemon.name} was caught!`);
    return;
  }

  console.log(`${pokemon.name} escaped!`);
}
