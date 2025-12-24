import { pokedex } from "../lib/pokedex.js";

export async function getPokemonTypes() {
  try {
    const types = await pokedex.getTypesList();
    return {
      count: types.count,
      types: types.results.map((t: any) => ({
        name: t.name,
        url: t.url,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon types: ${error.message}`);
  }
}
