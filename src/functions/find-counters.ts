import { pokedex } from "../lib/pokedex.js";

export async function findCounters(targetPokemon: string | number, limit: number = 10) {
  try {
    const target = await pokedex.getPokemonByName(targetPokemon);
    const targetTypeNames = target.types.map((t: any) => t.type.name);

    const targetTypeData = await Promise.all(
      targetTypeNames.map((type) => pokedex.getTypeByName(type))
    );

    const effectiveTypes = new Set<string>();
    targetTypeData.forEach((type: any) => {
      type.damage_relations.double_damage_to.forEach((t: any) => {
        effectiveTypes.add(t.name);
      });
    });

    const counters = await Promise.all(
      Array.from(effectiveTypes).slice(0, limit).map(async (type) => {
        const typeData = await pokedex.getTypeByName(type);
        const pokemon = typeData.pokemon.slice(0, 5).map((p: any) => p.pokemon.name);
        return {
          type,
          pokemon,
          effectiveness: "2x or better",
        };
      })
    );

    return {
      targetPokemon: target.name,
      targetType: targetTypeNames.join("/"),
      counters: counters,
      strategy: `Look for Pokemon with types: ${Array.from(effectiveTypes).join(", ")}`,
    };
  } catch (error: any) {
    throw new Error(`Failed to find counters: ${error.message}`);
  }
}
