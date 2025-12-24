import { pokedex } from "../lib/pokedex.js";

export async function getPokemonMoves(nameOrId: string | number) {
  try {
    const pokemon = await pokedex.getPokemonByName(nameOrId);
    const moves = pokemon.moves.slice(0, 20).map((m: any) => ({
      name: m.move.name,
      learnMethod: m.version_group_details[0]?.move_learn_method.name,
      levelLearnedAt: m.version_group_details[0]?.level_learned_at || 0,
      versionGroup: m.version_group_details[0]?.version_group.name,
    }));
    return {
      name: pokemon.name,
      id: pokemon.id,
      totalMoves: pokemon.moves.length,
      moves: moves,
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon moves: ${error.message}`);
  }
}
