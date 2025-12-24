import { pokedex } from "../lib/pokedex.js";

export async function getPokemonByType(typeName: string) {
  try {
    const type = await pokedex.getTypeByName(typeName.toLowerCase());
    const pokemonList = type.pokemon.slice(0, 20).map((p: any) => ({
      name: p.pokemon.name,
      slot: p.slot,
    }));
    return {
      name: type.name,
      id: type.id,
      damageRelations: {
        noDamageTo: type.damage_relations.no_damage_to.map((t: any) => t.name),
        halfDamageTo: type.damage_relations.half_damage_to.map((t: any) => t.name),
        doubleDamageTo: type.damage_relations.double_damage_to.map((t: any) => t.name),
        noDamageFrom: type.damage_relations.no_damage_from.map((t: any) => t.name),
        halfDamageFrom: type.damage_relations.half_damage_from.map((t: any) => t.name),
        doubleDamageFrom: type.damage_relations.double_damage_from.map((t: any) => t.name),
      },
      pokemon: pokemonList,
      moves: type.moves.slice(0, 20).map((m: any) => m.name),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon by type: ${error.message}`);
  }
}
