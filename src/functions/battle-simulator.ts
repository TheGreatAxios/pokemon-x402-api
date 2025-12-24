import { pokedex } from "../lib/pokedex.js";

export async function battleSimulator(
  pokemon1: string | number,
  pokemon2: string | number,
  move1?: string,
  move2?: string
) {
  try {
    const [p1, p2] = await Promise.all([
      pokedex.getPokemonByName(pokemon1),
      pokedex.getPokemonByName(pokemon2),
    ]);

    const getStat = (stats: any[], name: string) =>
      stats.find((s: any) => s.stat.name === name)?.base_stat || 0;

    const p1Stats = {
      hp: getStat(p1.stats, "hp") * 2 + 100,
      attack: getStat(p1.stats, "attack") * 2 + 5,
      defense: getStat(p1.stats, "defense") * 2 + 5,
      spAttack: getStat(p1.stats, "special-attack") * 2 + 5,
      spDefense: getStat(p1.stats, "special-defense") * 2 + 5,
      speed: getStat(p1.stats, "speed") * 2 + 5,
    };

    const p2Stats = {
      hp: getStat(p2.stats, "hp") * 2 + 100,
      attack: getStat(p2.stats, "attack") * 2 + 5,
      defense: getStat(p2.stats, "defense") * 2 + 5,
      spAttack: getStat(p2.stats, "special-attack") * 2 + 5,
      spDefense: getStat(p2.stats, "special-defense") * 2 + 5,
      speed: getStat(p2.stats, "speed") * 2 + 5,
    };

    const speedAdvantage = p1Stats.speed >= p2Stats.speed ? 1 : 2;

    const p1Power = p1Stats.attack + p1Stats.spAttack;
    const p2Power = p2Stats.attack + p2Stats.spAttack;

    const p1Defense = p1Stats.defense + p1Stats.spDefense;
    const p2Defense = p2Stats.defense + p2Stats.spDefense;

    const p1Effectiveness = p1Power / Math.max(p2Defense, 1);
    const p2Effectiveness = p2Power / Math.max(p1Defense, 1);

    const winner = p1Effectiveness >= p2Effectiveness ? p1.name : p2.name;
    const confidence = Math.abs(p1Effectiveness - p2Effectiveness) / Math.max(p1Effectiveness, 1) * 100;

    return {
      match: `${p1.name} vs ${p2.name}`,
      pokemon1: {
        name: p1.name,
        types: p1.types.map((t: any) => t.type.name),
        estimatedStats: p1Stats,
        offensePower: p1Power,
        defensePower: p1Defense,
        speed: p1Stats.speed,
        goesFirst: speedAdvantage === 1,
      },
      pokemon2: {
        name: p2.name,
        types: p2.types.map((t: any) => t.type.name),
        estimatedStats: p2Stats,
        offensePower: p2Power,
        defensePower: p2Defense,
        speed: p2Stats.speed,
        goesFirst: speedAdvantage === 2,
      },
      prediction: {
        winner: winner,
        confidence: `${Math.min(confidence, 100).toFixed(1)}%`,
        analysis: confidence > 50
          ? `${winner} has clear advantage`
          : "Very close match, could go either way",
      },
    };
  } catch (error: any) {
    throw new Error(`Failed to simulate battle: ${error.message}`);
  }
}
