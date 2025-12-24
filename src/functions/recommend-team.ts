const TYPE_RECOMMENDATIONS: Record<string, string[]> = {
  fire: ["Charizard", "Arcanine", "Blaziken", "Incineroar"],
  water: ["Blastoise", "Gyarados", "Swampert", "Primarina"],
  grass: ["Venusaur", "Sceptile", "Serperior", "Decidueye"],
  electric: ["Pikachu", "Raichu", "Luxray", "Zeraora"],
  psychic: ["Alakazam", "Mewtwo", "Espeon", "Gardevoir"],
  dragon: ["Dragonite", "Salamence", "Garchomp", "Kommo-o"],
  ice: ["Articuno", "Mamoswine", "Weavile", "Glaceon"],
  fighting: ["Machamp", "Lucario", "Conkeldurr", "Hawlucha"],
  ghost: ["Gengar", "Chandelure", "Aegislash", "Mimikyu"],
  dark: ["Umbreon", "Tyranitar", "Weavile", "Greninja"],
  fairy: ["Clefable", "Togekiss", "Sylveon", "Grimmsnarl"],
  steel: ["Steelix", "Lucario", "Excadrill", "Aegislash"],
  bug: ["Scizor", "Volcarona", "Heracross", "Ribombee"],
  rock: ["Golem", "Tyranitar", "Rhyperior", "Aerodactyl"],
  ground: ["Golem", "Swampert", "Rhyperior", "Garchomp"],
  flying: ["Pidgeot", "Dragonite", "Salamence", "Togekiss"],
  poison: ["Vileplume", "Muk", "Tentacruel", "Dragalge"],
  normal: ["Snorlax", "Slaking", "Porygon-Z", "Arceus"],
};

export async function recommendTeam(types: string[]) {
  const recommendations = types
    .map((type) => {
      const pokemon = TYPE_RECOMMENDATIONS[type.toLowerCase()];
      return pokemon ? { type, pokemon: pokemon.slice(0, 3) } : null;
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  const synergyRating =
    types.length >= 4
      ? "Good type variety"
      : types.length >= 2
      ? "Consider adding more types"
      : "Very limited type coverage";

  return {
    requestedTypes: types,
    recommendations,
    teamBuildingTips: [
      "Aim for 6 Pokemon with varied types",
      "Include special and physical attackers",
      "Add defensive walls and special walls",
      "Don't forget entry hazard setup",
      "Include a revenge killer/scarf user",
    ],
    synergyRating,
  };
}
