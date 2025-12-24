import { pokedex } from "../lib/pokedex.js";

export async function getPokemonColors() {
  try {
    const colors = await pokedex.getPokemonColorsList();
    return {
      count: colors.count,
      colors: colors.results.map((c: any) => c.name),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon colors: ${error.message}`);
  }
}
