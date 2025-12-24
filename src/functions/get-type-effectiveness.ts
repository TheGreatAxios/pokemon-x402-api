import { pokedex } from "../lib/pokedex.js";

export async function getTypeEffectiveness(typeName: string) {
  try {
    const type = await pokedex.getTypeByName(typeName.toLowerCase());
    return {
      name: type.name,
      id: type.id,
      damageRelations: {
        doubleDamageTo: type.damage_relations.double_damage_to.map((t: any) => ({
          name: t.name,
          multiplier: 2,
        })),
        halfDamageTo: type.damage_relations.half_damage_to.map((t: any) => ({
          name: t.name,
          multiplier: 0.5,
        })),
        noDamageTo: type.damage_relations.no_damage_to.map((t: any) => ({
          name: t.name,
          multiplier: 0,
        })),
        doubleDamageFrom: type.damage_relations.double_damage_from.map((t: any) => ({
          name: t.name,
          multiplier: 2,
        })),
        halfDamageFrom: type.damage_relations.half_damage_from.map((t: any) => ({
          name: t.name,
          multiplier: 0.5,
        })),
        noDamageFrom: type.damage_relations.no_damage_from.map((t: any) => ({
          name: t.name,
          multiplier: 0,
        })),
      },
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch type effectiveness: ${error.message}`);
  }
}
