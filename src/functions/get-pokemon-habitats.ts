import { pokedex } from "../lib/pokedex.js";

export async function getPokemonHabitats() {
  try {
    const habitats = await pokedex.getPokemonHabitatsList();
    return {
      count: habitats.count,
      habitats: habitats.results.map((h: any) => h.name),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon habitats: ${error.message}`);
  }
}
