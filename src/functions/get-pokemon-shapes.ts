import { pokedex } from "../lib/pokedex.js";

export async function getPokemonShapes() {
  try {
    const shapes = await pokedex.getPokemonShapesList();
    return {
      count: shapes.count,
      shapes: shapes.results.map((s: any) => s.name),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon shapes: ${error.message}`);
  }
}
