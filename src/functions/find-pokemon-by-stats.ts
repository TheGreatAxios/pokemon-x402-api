import { pokedex } from "../lib/pokedex.js";

export async function findPokemonByStats(
  minHp?: number,
  minAttack?: number,
  minDefense?: number,
  minSpeed?: number,
  type?: string
) {
  try {
    const constraints: { [key: string]: number } = {};
    if (minHp) constraints.hp = minHp;
    if (minAttack) constraints.attack = minAttack;
    if (minDefense) constraints.defense = minDefense;
    if (minSpeed) constraints.speed = minSpeed;

    if (Object.keys(constraints).length === 0) {
      throw new Error("At least one stat constraint is required");
    }

    const samplePokemon = [1, 25, 38, 94, 130, 149, 150, 151, 248, 251, 384, 385, 448, 487];
    const pokemonList = await Promise.all(
      samplePokemon.map((id) => pokedex.getPokemonByName(id))
    );

    const filtered = pokemonList.filter((p) => {
      const stats: { [key: string]: number } = {};
      p.stats.forEach((s: any) => {
        stats[s.stat.name] = s.base_stat;
      });

      for (const [stat, min] of Object.entries(constraints)) {
        if ((stats[stat] || 0) < min) return false;
      }

      if (type) {
        const hasType = p.types.some((t: any) => t.type.name === type.toLowerCase());
        if (!hasType) return false;
      }

      return true;
    });

    return {
      criteria: constraints,
      typeFilter: type || "none",
      foundCount: filtered.length,
      pokemon: filtered.map((p) => ({
        name: p.name,
        id: p.id,
        types: p.types.map((t: any) => t.type.name),
        stats: p.stats.reduce((acc: any, s: any) => {
          acc[s.stat.name] = s.base_stat;
          return acc;
        }, {}),
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to find pokemon by stats: ${error.message}`);
  }
}
