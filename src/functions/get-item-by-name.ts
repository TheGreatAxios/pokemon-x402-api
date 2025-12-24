import { pokedex } from "../lib/pokedex.js";

export async function getItemByName(itemName: string) {
  try {
    const item = await pokedex.getItemByName(itemName.toLowerCase());
    const englishEffect = item.effect_entries.find((e: any) => e.language.name === "en");
    const englishFlavor = item.flavor_text_entries.find((e: any) => e.language.name === "en");
    return {
      name: item.name,
      id: item.id,
      category: item.category.name,
      cost: item.cost,
      sprites: item.sprites.default,
      effect: englishEffect?.effect || englishEffect?.short_effect || "",
      shortEffect: englishEffect?.short_effect || "",
      description: englishFlavor?.text || "",
      attributes: item.attributes.map((a: any) => a.name),
      heldByPokemon: item.held_by_pokemon.slice(0, 10).map((h: any) => ({
        name: h.pokemon.name,
        versionDetails: h.version_details.map((v: any) => ({
          rarity: v.rarity,
          version: v.version.name,
        })),
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch item: ${error.message}`);
  }
}
