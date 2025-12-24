import { pokedex } from "../lib/pokedex.js";

export async function getPokemonForms(nameOrId: string | number) {
  try {
    const pokemon = await pokedex.getPokemonByName(nameOrId);
    return {
      name: pokemon.name,
      id: pokemon.id,
      forms: pokemon.forms.map((f: any) => f.name),
      isDefault: pokemon.is_default,
      formOrder: pokemon.form_order,
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon forms: ${error.message}`);
  }
}
