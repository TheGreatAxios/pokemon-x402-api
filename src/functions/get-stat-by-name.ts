import { pokedex } from "../lib/pokedex.js";

export async function getStatByName(statName: string) {
  try {
    const stat = await pokedex.getStatByName(statName.toLowerCase());
    return {
      name: stat.name,
      id: stat.id,
      isBattleOnly: stat.is_battle_only,
      gameIndex: stat.game_index,
      affectingMoves: stat.affecting_moves.map((m: any) => ({
        name: m.move.name,
        change: m.change,
      })),
      affectingNatures: stat.affecting_natures.map((n: any) => ({
        name: n.name,
        increase: n.increased,
        decrease: n.decreased,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch stat: ${error.message}`);
  }
}
