import { pokedex } from "../lib/pokedex.js";

export async function getNaturesList() {
  try {
    const natures = await pokedex.getNaturesList();
    return {
      count: natures.count,
      natures: natures.results.map((n: any) => n.name),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch natures list: ${error.message}`);
  }
}
