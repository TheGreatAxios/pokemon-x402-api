import { pokedex } from "../lib/pokedex.js";

export async function getPokemonAbilities(nameOrId: string | number) {
  try {
    const pokemon = await pokedex.getPokemonByName(nameOrId);
    const abilityDetails = await Promise.all(
      pokemon.abilities.map(async (a: any) => {
        try {
          const ability = await pokedex.getAbilityByName(a.ability.name);
          const englishEntry = ability.effect_entries.find((e: any) => e.language.name === "en");
          return {
            name: ability.name,
            isHidden: a.is_hidden,
            slot: a.slot,
            shortEffect: englishEntry?.short_effect || "",
            generation: ability.generation.name,
          };
        } catch {
          return {
            name: a.ability.name,
            isHidden: a.is_hidden,
            slot: a.slot,
            shortEffect: "",
            generation: "unknown",
          };
        }
      })
    );
    return {
      name: pokemon.name,
      abilities: abilityDetails,
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon abilities: ${error.message}`);
  }
}
