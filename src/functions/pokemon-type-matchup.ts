import { pokedex } from "../lib/pokedex.js";

export async function pokemonTypeMatchup(pokemon1: string | number, pokemon2: string | number) {
  try {
    const [p1, p2] = await Promise.all([
      pokedex.getPokemonByName(pokemon1),
      pokedex.getPokemonByName(pokemon2),
    ]);

    const p1Types = p1.types.map((t: any) => t.type.name);
    const p2Types = p2.types.map((t: any) => t.type.name);

    const matchType = (type: string, relations: any) => {
      const double = relations.double_damage_to?.map((t: any) => t.name) || [];
      const half = relations.half_damage_to?.map((t: any) => t.name) || [];
      const none = relations.no_damage_to?.map((t: any) => t.name) || [];

      if (double.includes(type)) return 2;
      if (half.includes(type)) return 0.5;
      if (none.includes(type)) return 0;
      return 1;
    };

    const p1Advantage = p1Types.reduce((sum, type) => {
      return sum + p2Types.reduce((tSum, t) => tSum + (matchType(t, { double_damage_to: [type] }) ? 1 : 0), 0);
    }, 0);

    const p2Advantage = p2Types.reduce((sum, type) => {
      return sum + p1Types.reduce((tSum, t) => tSum + (matchType(t, { double_damage_to: [type] }) ? 1 : 0), 0);
    }, 0);

    return {
      match: `${p1.name} vs ${p2.name}`,
      pokemon1: {
        name: p1.name,
        types: p1Types,
        matchupAgainstP2: p1Advantage >= p2Advantage ? "Advantage" : "Disadvantage",
      },
      pokemon2: {
        name: p2.name,
        types: p2Types,
        matchupAgainstP1: p2Advantage >= p1Advantage ? "Advantage" : "Disadvantage",
      },
      overallWinner: p1Advantage >= p2Advantage ? p1.name : p2.name,
      note: "Based on type matchups only. Actual battle depends on stats, abilities, and moves.",
    };
  } catch (error: any) {
    throw new Error(`Failed to analyze type matchup: ${error.message}`);
  }
}
