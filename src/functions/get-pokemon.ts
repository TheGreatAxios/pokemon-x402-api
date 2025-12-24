import { pokedex } from "../lib/pokedex.js";

interface PokemonResponse {
  name: string;
  id: number;
  order: number;
  types: Array<{ type: { name: string } }>;
  abilities: Array<{
    ability: { name: string };
    is_hidden: boolean;
    slot: number;
  }>;
  forms: Array<{ name: string }>;
  height: number;
  weight: number;
  base_experience: number;
  sprites: {
    front_default: string | null;
    back_default: string | null;
    front_shiny: string | null;
    back_shiny: string | null;
    other?: { "official-artwork": { front_default: string | null } };
  };
  stats: Array<{
    stat: { name: string };
    base_stat: number;
    effort: number;
  }>;
  species: { name: string };
  held_items: Array<{
    item: { name: string };
    version_details: Array<{ rarity: number }>;
  }>;
}

export async function getPokemon(nameOrId: string | number) {
  const pokemon = await pokedex.getPokemonByName(nameOrId) as PokemonResponse;

  return {
    name: pokemon.name,
    id: pokemon.id,
    order: pokemon.order,
    types: pokemon.types.map((t) => t.type.name),
    abilities: pokemon.abilities.map((a) => ({
      name: a.ability.name,
      isHidden: a.is_hidden,
      slot: a.slot,
    })),
    forms: pokemon.forms.map((f) => f.name),
    height: pokemon.height,
    weight: pokemon.weight,
    baseExperience: pokemon.base_experience,
    sprites: {
      frontDefault: pokemon.sprites.front_default,
      backDefault: pokemon.sprites.back_default,
      frontShiny: pokemon.sprites.front_shiny,
      backShiny: pokemon.sprites.back_shiny,
      officialArtwork: pokemon.sprites.other?.["official-artwork"]?.front_default,
    },
    stats: pokemon.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
      effort: s.effort,
    })),
    species: pokemon.species.name,
    heldItems: pokemon.held_items.map((h) => ({
      name: h.item.name,
      rarity: h.version_details[0]?.rarity ?? 0,
    })),
  };
}
