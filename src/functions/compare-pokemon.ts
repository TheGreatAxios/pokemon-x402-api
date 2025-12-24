import { pokedex } from "../lib/pokedex.js";

export async function comparePokemon(nameOrId1: string | number, nameOrId2: string | number) {
  try {
    const [pokemon1, pokemon2] = await Promise.all([
      pokedex.getPokemonByName(nameOrId1),
      pokedex.getPokemonByName(nameOrId2),
    ]);

    const getStatValue = (stats: any[], statName: string) => {
      return stats.find((s: any) => s.stat.name === statName)?.base_stat || 0;
    };

    const statNames = ["hp", "attack", "defense", "special-attack", "special-defense", "speed"];

    return {
      pokemon1: {
        name: pokemon1.name,
        types: pokemon1.types.map((t: any) => t.type.name),
        baseStats: {
          hp: getStatValue(pokemon1.stats, "hp"),
          attack: getStatValue(pokemon1.stats, "attack"),
          defense: getStatValue(pokemon1.stats, "defense"),
          specialAttack: getStatValue(pokemon1.stats, "special-attack"),
          specialDefense: getStatValue(pokemon1.stats, "special-defense"),
          speed: getStatValue(pokemon1.stats, "speed"),
        },
        totalStats: pokemon1.stats.reduce((sum: number, s: any) => sum + s.base_stat, 0),
      },
      pokemon2: {
        name: pokemon2.name,
        types: pokemon2.types.map((t: any) => t.type.name),
        baseStats: {
          hp: getStatValue(pokemon2.stats, "hp"),
          attack: getStatValue(pokemon2.stats, "attack"),
          defense: getStatValue(pokemon2.stats, "defense"),
          specialAttack: getStatValue(pokemon2.stats, "special-attack"),
          specialDefense: getStatValue(pokemon2.stats, "special-defense"),
          speed: getStatValue(pokemon2.stats, "speed"),
        },
        totalStats: pokemon2.stats.reduce((sum: number, s: any) => sum + s.base_stat, 0),
      },
      winner: pokemon1.stats.reduce((sum: number, s: any) => sum + s.base_stat, 0) >=
        pokemon2.stats.reduce((sum: number, s: any) => sum + s.base_stat, 0)
        ? pokemon1.name
        : pokemon2.name,
      typeMatchup: {
        advantages: pokemon1.types.filter((t1: any) =>
          pokemon2.types.some((t2: any) =>
            t1.type.name !== t2.type.name
          )
        ).map((t: any) => t.type.name),
      },
    };
  } catch (error: any) {
    throw new Error(`Failed to compare pokemon: ${error.message}`);
  }
}
