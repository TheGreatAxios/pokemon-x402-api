import { pokedex } from "../lib/pokedex.js";

export async function getRandomPokemon() {
  try {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    const pokemon = await pokedex.getPokemonByName(randomId);

    const species = await pokedex.getPokemonSpeciesByName(randomId);
    const englishEntry = species.flavor_text_entries.find(
      (e: any) => e.language.name === "en"
    );

    return {
      name: pokemon.name,
      id: pokemon.id,
      types: pokemon.types.map((t: any) => t.type.name),
      description: englishEntry?.flavor_text.replace(/\f/g, " ") || "No description",
      sprites: {
        front: pokemon.sprites.front_default,
        official: pokemon.sprites.other?.["official-artwork"]?.front_default,
      },
      stats: pokemon.stats.map((s: any) => ({
        stat: s.stat.name,
        value: s.base_stat,
      })),
      abilities: pokemon.abilities.map((a: any) => a.ability.name),
      funFact: [
        `Order in Pokedex: ${pokemon.order}`,
        `Base Experience: ${pokemon.base_experience}`,
        pokemon.base_experience > 200 ? "High experience yield!" : "Standard experience yield",
      ].join(" | "),
    };
  } catch (error: any) {
    throw new Error(`Failed to get random pokemon: ${error.message}`);
  }
}
