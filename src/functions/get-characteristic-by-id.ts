import { pokedex } from "../lib/pokedex.js";

export async function getCharacteristicById(id: number) {
  try {
    const characteristic = await pokedex.getCharacteristicById(id);
    return {
      id: characteristic.id,
      geneModulo: characteristic.gene_modulo,
      possibleValues: characteristic.possible_values.map((v: any) => ({
        highestStat: v.highest_stat?.name || null,
        description: v.description,
      })),
    };
  } catch (error: any) {
    throw new Error(`Failed to fetch characteristic: ${error.message}`);
  }
}
