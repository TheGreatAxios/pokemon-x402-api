import { pokedex } from "../lib/pokedex.js";

export async function analyzePokemonWeakness(nameOrId: string | number) {
  try {
    const pokemon = await pokedex.getPokemonByName(nameOrId);
    const types = pokemon.types.map((t: any) => t.type.name);

    const typeData = await Promise.all(
      types.map((type) => pokedex.getTypeByName(type))
    );

    const weaknesses: { [key: string]: number } = {};
    const resistances: { [key: string]: number } = {};
    const immunities: string[] = [];

    typeData.forEach((type: any) => {
      type.damage_relations.double_damage_from.forEach((t: any) => {
        weaknesses[t.name] = (weaknesses[t.name] || 1) * 2;
      });
      type.damage_relations.half_damage_from.forEach((t: any) => {
        if (weaknesses[t.name]) {
          weaknesses[t.name] *= 0.5;
        } else {
          resistances[t.name] = (resistances[t.name] || 1) * 0.5;
        }
      });
      type.damage_relations.no_damage_from.forEach((t: any) => {
        immunities.push(t.name);
        delete weaknesses[t.name];
        delete resistances[t.name];
      });
    });

    return {
      pokemon: pokemon.name,
      types: types,
      weaknesses: Object.entries(weaknesses).map(([type, multiplier]) => ({
        type,
        multiplier: multiplier >= 4 ? "4x" : multiplier === 2 ? "2x" : "1.5x",
        severity: multiplier >= 4 ? "critical" : "moderate",
      })),
      resistances: Object.entries(resistances).map(([type, multiplier]) => ({
        type,
        multiplier: multiplier <= 0.25 ? "0.25x" : "0.5x",
      })),
      immunities: immunities,
      bestDefensiveType: Object.keys(weaknesses).length === 0
        ? "none"
        : Object.entries(weaknesses).sort((a, b) => a[1] - b[1])[0]?.[0] || "unknown",
    };
  } catch (error: any) {
    throw new Error(`Failed to analyze weaknesses: ${error.message}`);
  }
}
