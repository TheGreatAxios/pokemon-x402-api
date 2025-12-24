import { pokedex } from "../lib/pokedex.js";

export async function getPokemonGames(nameOrId: string | number) {
  try {
    const pokemon = await pokedex.getPokemonByName(nameOrId);
    return {
      name: pokemon.name,
      id: pokemon.id,
      gameIndices: pokemon.game_indices.map((g: any) => ({
        gameIndex: g.game_index,
        version: g.version.name,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon games: ${error.message}`);
  }
}
