import { pokedex } from "../lib/pokedex.js";

export async function getEggGroupByName(eggGroupName: string) {
  try {
    const eggGroup = await pokedex.getEggGroupByName(eggGroupName.toLowerCase());
    return {
      name: eggGroup.name,
      id: eggGroup.id,
      pokemonSpecies: eggGroup.pokemon_species.map((p: any) => ({
        name: p.name,
        url: p.url,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch egg group: ${error.message}`);
  }
}
