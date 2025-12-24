import { pokedex } from "../lib/pokedex.js";

export async function getPokemonLocations(nameOrId: string | number) {
  try {
    const pokemon = await pokedex.getPokemonByName(nameOrId);
    const locationDetails = await pokedex.getLocationAreaByName(pokemon.location_area_encounters);
    return {
      name: pokemon.name,
      id: pokemon.id,
      locations: Array.isArray(locationDetails)
        ? locationDetails.slice(0, 10).map((l: any) => ({
            name: l.location_area?.name || l.name,
            encounterDetails: l.encounter_details?.slice(0, 5).map((e: any) => ({
              minLevel: e.min_level,
              maxLevel: e.max_level,
              chance: e.chance,
              method: e.method?.name || "unknown",
              version: e.version_details?.[0]?.version?.name || "unknown",
            })),
          }))
        : [],
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch pokemon locations: ${error.message}`);
  }
}
