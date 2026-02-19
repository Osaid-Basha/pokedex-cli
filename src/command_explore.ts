import { State } from "./state.js";

export async function commandExplore(
  state: State,
  ...args: string[]
): Promise<void> {
  const locationAreaName = args[0];
  if (!locationAreaName) {
    console.log("Please provide a location area name");
    return;
  }

  console.log(`Exploring ${locationAreaName}...`);
  const location = await state.pokeapi.fetchLocation(locationAreaName);

  console.log("Found Pokemon:");
  for (const encounter of location.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
