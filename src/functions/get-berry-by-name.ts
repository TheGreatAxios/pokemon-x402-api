import { pokedex } from "../lib/pokedex.js";

export async function getBerryByName(berryName: string) {
  try {
    const berry = await pokedex.getBerryByName(berryName.toLowerCase());
    return {
      name: berry.name,
      id: berry.id,
      size: berry.size,
      maxHarvest: berry.max_harvest,
      growthTime: berry.growth_time,
      naturalGiftPower: berry.natural_gift_power,
      naturalGiftType: berry.natural_gift_type.name,
      flavors: berry.flavors.map((f: any) => ({
        flavor: f.flavor.name,
        potency: f.potency,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch berry: ${error.message}`);
  }
}
