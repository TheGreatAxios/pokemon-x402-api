import { pokedex } from "../lib/pokedex.js";

export async function getRegionByName(regionName: string) {
  try {
    const region = await pokedex.getRegionByName(regionName.toLowerCase());
    return {
      name: region.name,
      id: region.id,
      locations: region.locations.map((l: any) => ({
        name: l.name,
        url: l.url,
      })),
      mainGeneration: region.main_generation?.name || null,
      pokedexes: region.pokedexes.map((p: any) => ({
        name: p.name,
        url: p.url,
      })),
      versionGroups: region.version_groups.map((v: any) => ({
        name: v.name,
        url: v.url,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch region: ${error.message}`);
  }
}
