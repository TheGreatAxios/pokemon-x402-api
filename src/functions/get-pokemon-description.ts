import { pokedex } from "../lib/pokedex.js";

interface PokemonSpecies {
  name: string;
  id: number;
  flavor_text_entries: Array<{
    flavor_text: string;
    language: { name: string };
    version: { name: string };
  }>;
  generation: { name: string };
  growth_rate: { name: string };
  is_legendary: boolean;
  is_mythical: boolean;
  is_baby: boolean;
  habitat: { name: string } | null;
  egg_groups: Array<{ name: string }>;
  color: { name: string };
  shape: { name: string } | null;
  pokedex_numbers: Array<{
    entry_number: number;
    pokedex: { name: string };
  }>;
}

export async function getPokemonDescription(nameOrId: string | number) {
  const pokemonSpecies = await pokedex.getPokemonSpeciesByName(nameOrId) as PokemonSpecies;
  const englishEntries = pokemonSpecies.flavor_text_entries.filter((e) => e.language.name === "en");

  return {
    name: pokemonSpecies.name,
    id: pokemonSpecies.id,
    descriptions: englishEntries.slice(0, 3).map((e) => ({
      text: e.flavor_text.replace(/\f/g, " "),
      version: e.version.name,
      game: e.version.name,
    })),
    generation: pokemonSpecies.generation.name,
    growthRate: pokemonSpecies.growth_rate.name,
    isLegendary: pokemonSpecies.is_legendary,
    isMythical: pokemonSpecies.is_mythical,
    isBaby: pokemonSpecies.is_baby,
    habitat: pokemonSpecies.habitat?.name ?? "Unknown",
    eggGroups: pokemonSpecies.egg_groups.map((g) => g.name),
    color: pokemonSpecies.color.name,
    shape: pokemonSpecies.shape?.name ?? "Unknown",
    pokedexNumbers: pokemonSpecies.pokedex_numbers.map((n) => ({
      entryNumber: n.entry_number,
      pokedex: n.pokedex.name,
    })),
  };
}
