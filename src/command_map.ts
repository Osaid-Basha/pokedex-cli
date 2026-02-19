import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  const pageURL = state.nextLocationsURL ?? undefined;
  const locations = await state.pokeapi.fetchLocations(pageURL);

  for (const result of locations.results) {
    console.log(result.name);
  }

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;
}
