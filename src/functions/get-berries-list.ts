import { pokedex } from "../lib/pokedex.js";

export async function getBerriesList() {
  try {
    const berries = await pokedex.getBerriesList();
    return {
      count: berries.count,
      berries: berries.results.map((b: any) => b.name),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch berries list: ${error.message}`);
  }
}
