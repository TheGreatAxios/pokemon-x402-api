import { pokedex } from "../lib/pokedex.js";

export async function getNatureByName(natureName: string) {
  try {
    const nature = await pokedex.getNatureByName(natureName.toLowerCase());
    return {
      name: nature.name,
      id: nature.id,
      decreasedStat: nature.decreased_stat?.name || null,
      increasedStat: nature.increased_stat?.name || null,
      hatesFlavor: nature.hates_flavor?.name || null,
      likesFlavor: nature.likes_flavor?.name || null,
      pokeathlonStatChanges: nature.pokeathlon_stat_changes?.map((c: any) => ({
        maxChange: c.max_change,
        name: c.name,
      })) || [],
      moveBattleStylePreferences: nature.move_battle_style_preferences?.map((p: any) => ({
        name: p.name,
        lowHpPreference: p.low_hp_preference,
        highHpPreference: p.high_hp_preference,
      })) || [],
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch nature: ${error.message}`);
  }
}
