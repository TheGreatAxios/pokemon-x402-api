import { pokedex } from "../lib/pokedex.js";

export async function getAbilityByName(abilityName: string) {
  try {
    const ability = await pokedex.getAbilityByName(abilityName.toLowerCase());
    const englishEntry = ability.effect_entries.find((e: any) => e.language.name === "en");
    const englishFlavor = ability.flavor_text_entries.find((e: any) => e.language.name === "en");
    return {
      name: ability.name,
      id: ability.id,
      isMainSeries: ability.is_main_series,
      generation: ability.generation.name,
      effect: englishEntry?.effect || "",
      shortEffect: englishEntry?.short_effect || "",
      description: englishFlavor?.flavor_text || "",
      pokemon: ability.pokemon.slice(0, 20).map((p: any) => ({
        name: p.pokemon.name,
        isHidden: p.is_hidden,
        slot: p.slot,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch ability: ${error.message}`);
  }
}
