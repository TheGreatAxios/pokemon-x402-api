import { pokedex } from "../lib/pokedex.js";

export async function getGrowthRateByName(growthRateName: string) {
  try {
    const growthRate = await pokedex.getGrowthRateByName(growthRateName.toLowerCase());
    return {
      name: growthRate.name,
      id: growthRate.id,
      formula: growthRate.formula,
      description: growthRate.description,
      levels: growthRate.levels.map((l: any) => ({
        level: l.level,
        experience: l.experience,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch growth rate: ${error.message}`);
  }
}
