import { pokedex } from "../lib/pokedex.js";

export async function suggestMoves(nameOrId: string | number) {
  try {
    const pokemon = await pokedex.getPokemonByName(nameOrId);
    const mainType = pokemon.types[0].type.name;

    const stabMoves = pokemon.moves.filter((m: any) => {
      const moveType = m.move.name;
      return moveType.includes(mainType.toLowerCase());
    }).slice(0, 10);

    const highPowerMoves = pokemon.moves.slice(0, 50);

    const suggestions = {
      stab: stabMoves.slice(0, 5).map((m: any) => ({
        name: m.move.name,
        category: "Same Type Attack Bonus (STAB)",
        note: "Boosted damage due to type match",
      })),
      coverage: highPowerMoves.slice(0, 5).map((m: any) => ({
        name: m.move.name,
        category: "Coverage",
        note: "Diversified move for type coverage",
      })),
    };

    return {
      pokemon: pokemon.name,
      types: pokemon.types.map((t: any) => t.type.name),
      suggestedMoves: suggestions,
      learnableMoves: pokemon.moves.length,
      strategy: "Prioritize STAB moves for main type, add coverage moves",
    };
  } catch (error: any) {
    throw new Error(`Failed to suggest moves: ${error.message}`);
  }
}
