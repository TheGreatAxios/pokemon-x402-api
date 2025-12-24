import { pokedex } from "../lib/pokedex.js";

export async function searchPokemon(query: string) {
  try {
    const pokemon = await pokedex.getPokemonByName(query.toLowerCase());
    return {
      name: pokemon.name,
      id: pokemon.id,
      types: pokemon.types.map((t: any) => t.type.name),
      sprites: pokemon.sprites.front_default,
    };
  } catch (error: any) {
    throw new Error(`Pokemon not found: ${query}`);
  }
}
