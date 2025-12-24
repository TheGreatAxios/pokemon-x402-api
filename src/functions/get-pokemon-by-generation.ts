import { pokedex } from "../lib/pokedex.js";

export async function getPokemonByGeneration(generationName: string) {
  try {
    const pokemonList = await pokedex.getPokemonByName(generationName);
    return {
      generation: generationName,
      pokemon: pokemonList.results?.slice(0, 20).map((p: any) => ({
        name: p.name,
        url: p.url,
      })) || [],
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon by generation: ${error.message}`);
  }
}
