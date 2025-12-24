import { pokedex } from "../lib/pokedex.js";

export async function getMoveByName(moveName: string) {
  try {
    const move = await pokedex.getMoveByName(moveName.toLowerCase());
    return {
      name: move.name,
      id: move.id,
      type: move.type.name,
      power: move.power,
      pp: move.pp,
      accuracy: move.accuracy,
      damageClass: move.damage_class.name,
      effect: move.effect_entries.find((e: any) => e.language.name === "en")?.short_effect || "",
      target: move.target.name,
      priority: move.priority,
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch move: ${error.message}`);
  }
}
