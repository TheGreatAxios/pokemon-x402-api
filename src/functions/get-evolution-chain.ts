import { pokedex } from "../lib/pokedex.js";

export async function getEvolutionChain(speciesNameOrId: string | number) {
  const pokemonSpecies = await pokedex.getPokemonSpeciesByName(speciesNameOrId);
  const evolutionChainId = parseInt(
    pokemonSpecies.evolution_chain.url.split("/").filter(Boolean).pop() ?? "0"
  );
  const evolutionChain = await pokedex.getEvolutionChainById(evolutionChainId);

  const extractEvolutionDetails = (chain: any): any[] => {
    const result: any[] = [];
    if (chain.species) {
      result.push({
        name: chain.species.name,
        is_baby: chain.is_baby ?? false,
        evolves_to: chain.evolves_to.map((e: any) => ({
          name: e.species.name,
          evolutionDetails: e.evolution_details.map((d: any) => ({
            trigger: d.trigger.name,
            minLevel: d.min_level,
            item: d.item?.name,
            heldItem: d.held_item?.name,
            knownMove: d.known_move?.name,
            knownMoveType: d.known_move_type?.name,
            location: d.location?.name,
            minAffection: d.min_affection,
            minBeauty: d.min_beauty,
            minHappiness: d.min_happiness,
            needsOverworldRain: d.needs_overworld_rain,
            partySpecies: d.party_species?.name,
            partyType: d.party_type?.name,
            timeOfDay: d.time_of_day,
            tradeSpecies: d.trade_species?.name,
          })),
        })),
      });
    }
    for (const evolvesTo of chain.evolves_to) {
      result.push(...extractEvolutionDetails(evolvesTo));
    }
    return result;
  };

  return {
    chainId: evolutionChain.id,
    babyTriggerItem: evolutionChain.baby_trigger_item?.name ?? null,
    evolutionChain: extractEvolutionDetails(evolutionChain.chain),
  };
}
