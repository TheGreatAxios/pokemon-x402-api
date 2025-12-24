import { pokedex } from "../lib/pokedex.js";

export async function teamTypeSynergy(pokemonNames: string[]) {
  try {
    const pokemonData = await Promise.all(
      pokemonNames.map((name) => pokedex.getPokemonByName(name.toLowerCase()))
    );

    const typeCount: { [key: string]: number } = {};
    pokemonData.forEach((p) => {
      p.types.forEach((t: any) => {
        typeCount[t.type.name] = (typeCount[t.type.name] || 0) + 1;
      });
    });

    const typeData = await Promise.all(
      Object.keys(typeCount).map((type) => pokedex.getTypeByName(type))
    );

    const teamWeaknesses: { [key: string]: number } = {};
    typeData.forEach((type: any) => {
      type.damage_relations.double_damage_from.forEach((t: any) => {
        teamWeaknesses[t.name] = (teamWeaknesses[t.name] || 0) + typeCount[type.name];
      });
    });

    const topWeaknesses = Object.entries(teamWeaknesses)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([type, count]) => ({ type, affectedPokemon: count }));

    const typeVariety = Object.keys(typeCount).length;
    const maxTypeCount = Math.max(...Object.values(typeCount));

    return {
      team: pokemonNames,
      typeDistribution: typeCount,
      teamSize: pokemonNames.length,
      typeVariety,
      balanceScore: (typeVariety / Math.max(pokemonNames.length, 1)) * 100,
      topWeaknesses,
      rating: typeVariety >= 4 && maxTypeCount <= 2 ? "A" : typeVariety >= 3 ? "B" : "C",
      suggestions: [
        maxTypeCount > 2 && "Consider diversifying types",
        topWeaknesses.length > 0 && `Add Pokemon strong against: ${topWeaknesses[0].type}`,
        typeVariety < 3 && "Add more type variety for better coverage",
      ].filter(Boolean),
    };
  } catch (error: any) {
    throw new Error(`Failed to analyze team synergy: ${error.message}`);
  }
}
