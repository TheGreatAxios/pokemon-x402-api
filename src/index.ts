import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { prettyJSON } from "hono/pretty-json";
import { createX402Middleware } from "./middleware/x402.js";
// import * as functions from "./functions/index.js";

const app = new Hono();
const x402Middleware = createX402Middleware();

app.use("*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization", "X-402-Payment", "X-402-Token"],
}));

app.use("*", logger());
app.use("*", prettyJSON());

app.get("/", (c) => c.json({
  name: "Pokemon X402 API",
  version: "1.0.0",
  endpoints: {
    pokemon: "/pokemon/:id",
    pokemon_moves: "/pokemon/:id/moves",
    pokemon_desc: "/pokemon/:id/description",
    pokemon_forms: "/pokemon/:id/forms",
    pokemon_locations: "/pokemon/:id/locations",
    pokemon_games: "/pokemon/:id/games",
    pokemon_abilities: "/pokemon/:id/abilities",
    pokemon_search: "/pokemon/search/:nameOrId",
    pokemon_random: "/pokemon/random",
    pokemon_colors: "/pokemon/colors",
    pokemon_habitats: "/pokemon/habitats",
    pokemon_shapes: "/pokemon/shapes",
    pokemon_stats: "/pokemon/search/stats (POST)",
    type: "/type/:name",
    type_effectiveness: "/type/:name/effectiveness",
    move: "/move/:name",
    ability: "/ability/:name",
    item: "/item/:name",
    berry: "/berry/:name",
    berries: "/berries",
    nature: "/nature/:name",
    natures: "/natures",
    growth_rate: "/growth-rate/:name",
    characteristic: "/characteristic/:id",
    egg_group: "/egg-group/:name",
    region: "/region/:name",
    stat: "/stat/:name",
    generation: "/generation/:name",
    compare: "/compare/:name1/:name2",
    analyze_weakness: "/analyze/weakness/:id",
    analyze_counters: "/analyze/counters/:id",
    analyze_moves: "/analyze/moves/:id",
    analyze_team: "/analyze/team-synergy (POST)",
    analyze_matchup: "/analyze/type-matchup/:p1/:p2",
    battle: "/battle/:p1/:p2",
    recommend_team: "/recommend/team (POST)",
  },
  payment: {
    cost: process.env.PAYMENT_AMOUNT ?? "100000",
    network: process.env.NETWORK ?? "base-sepolia",
  },
}));

app.get("/health", (c) => c.json({ status: "ok", timestamp: new Date().toISOString() }));

const pokemon = new Hono();
pokemon.use("*", x402Middleware);
pokemon.get("/:nameOrId", (c) => c.json(functions.getPokemon(c.req.param("nameOrId"))));
pokemon.get("/:nameOrId/description", (c) => c.json(functions.getPokemonDescription(c.req.param("nameOrId"))));
pokemon.get("/:nameOrId/moves", (c) => c.json(functions.getPokemonMoves(c.req.param("nameOrId"))));
pokemon.get("/:nameOrId/evolution", (c) => c.json(functions.getEvolutionChain(c.req.param("nameOrId"))));
pokemon.get("/:nameOrId/forms", (c) => c.json(functions.getPokemonForms(c.req.param("nameOrId"))));
pokemon.get("/:nameOrId/locations", (c) => c.json(functions.getPokemonLocations(c.req.param("nameOrId"))));
pokemon.get("/:nameOrId/games", (c) => c.json(functions.getPokemonGames(c.req.param("nameOrId"))));
pokemon.get("/:nameOrId/abilities", (c) => c.json(functions.getPokemonAbilities(c.req.param("nameOrId"))));
pokemon.get("/search/:query", (c) => c.json(functions.searchPokemon(c.req.param("query"))));
pokemon.get("/random", (c) => c.json(functions.getRandomPokemon()));
pokemon.get("/colors", (c) => c.json(functions.getPokemonColors()));
pokemon.get("/habitats", (c) => c.json(functions.getPokemonHabitats()));
pokemon.get("/shapes", (c) => c.json(functions.getPokemonShapes()));
pokemon.post("/search/stats", async (c) => {
  const { minHp, minAttack, minDefense, minSpeed, type } = await c.req.json();
  return c.json(functions.findPokemonByStats(minHp, minAttack, minDefense, minSpeed, type));
});
app.route("/pokemon", pokemon);

const typeRouter = new Hono();
typeRouter.use("*", x402Middleware);
typeRouter.get("/", (c) => c.json(functions.getPokemonTypes()));
typeRouter.get("/:name", (c) => c.json(functions.getPokemonByType(c.req.param("name"))));
typeRouter.get("/:name/effectiveness", (c) => c.json(functions.getTypeEffectiveness(c.req.param("name"))));
app.route("/type", typeRouter);

const move = new Hono();
move.use("*", x402Middleware);
move.get("/:name", (c) => c.json(functions.getMoveByName(c.req.param("name"))));
app.route("/move", move);

const ability = new Hono();
ability.use("*", x402Middleware);
ability.get("/:name", (c) => c.json(functions.getAbilityByName(c.req.param("name"))));
app.route("/ability", ability);

const item = new Hono();
item.use("*", x402Middleware);
item.get("/:name", (c) => c.json(functions.getItemByName(c.req.param("name"))));
app.route("/item", item);

const berry = new Hono();
berry.use("*", x402Middleware);
berry.get("/", (c) => c.json(functions.getBerriesList()));
berry.get("/:name", (c) => c.json(functions.getBerryByName(c.req.param("name"))));
app.route("/berry", berry);

const nature = new Hono();
nature.use("*", x402Middleware);
nature.get("/", (c) => c.json(functions.getNaturesList()));
nature.get("/:name", (c) => c.json(functions.getNatureByName(c.req.param("name"))));
app.route("/nature", nature);

const growthRate = new Hono();
growthRate.use("*", x402Middleware);
growthRate.get("/:name", (c) => c.json(functions.getGrowthRateByName(c.req.param("name"))));
app.route("/growth-rate", growthRate);

const characteristic = new Hono();
characteristic.use("*", x402Middleware);
characteristic.get("/:id", (c) => c.json(functions.getCharacteristicById(Number(c.req.param("id"))));
app.route("/characteristic", characteristic);

const eggGroup = new Hono();
eggGroup.use("*", x402Middleware);
eggGroup.get("/:name", (c) => c.json(functions.getEggGroupByName(c.req.param("name"))));
app.route("/egg-group", eggGroup);

const region = new Hono();
region.use("*", x402Middleware);
region.get("/:name", (c) => c.json(functions.getRegionByName(c.req.param("name"))));
app.route("/region", region);

const stat = new Hono();
stat.use("*", x402Middleware);
stat.get("/:name", (c) => c.json(functions.getStatByName(c.req.param("name"))));
app.route("/stat", stat);

const generation = new Hono();
generation.use("*", x402Middleware);
generation.get("/:name", (c) => c.json(functions.getPokemonByGeneration(c.req.param("name"))));
app.route("/generation", generation);

const compare = new Hono();
compare.use("*", x402Middleware);
compare.get("/:name1/:name2", (c) => c.json(functions.comparePokemon(c.req.param("name1"), c.req.param("name2"))));
app.route("/compare", compare);

const analyze = new Hono();
analyze.use("*", x402Middleware);
analyze.get("/weakness/:nameOrId", (c) => c.json(functions.analyzePokemonWeakness(c.req.param("nameOrId"))));
analyze.get("/counters/:nameOrId", (c) => {
  const limit = Number(c.req.query("limit") ?? "10");
  return c.json(functions.findCounters(c.req.param("nameOrId"), limit));
});
analyze.get("/moves/:nameOrId", (c) => c.json(functions.suggestMoves(c.req.param("nameOrId"))));
analyze.post("/team-synergy", async (c) => {
  const { pokemonNames } = await c.req.json();
  return c.json(functions.teamTypeSynergy(pokemonNames));
});
analyze.get("/type-matchup/:pokemon1/:pokemon2", (c) => c.json(functions.pokemonTypeMatchup(c.req.param("pokemon1"), c.req.param("pokemon2"))));
app.route("/analyze", analyze);

const battle = new Hono();
battle.use("*", x402Middleware);
battle.get("/:pokemon1/:pokemon2", (c) => {
  return c.json(functions.battleSimulator(
    c.req.param("pokemon1"),
    c.req.param("pokemon2"),
    c.req.query("move1"),
    c.req.query("move2")
  ));
});
app.route("/battle", battle);

const recommend = new Hono();
recommend.use("*", x402Middleware);
recommend.post("/team", async (c) => {
  const { types } = await c.req.json();
  return c.json(functions.recommendTeam(types));
});
app.route("/recommend", recommend);

app.onError((err, c) => {
  console.error("Error:", err);
  return c.json(
    { error: err instanceof Error ? err.message : "Internal server error", path: c.req.path },
    500
  );
});

const PORT = Number(process.env.PORT ?? 3000);
console.log(`Server running on port ${PORT}`);

export default { port: PORT, fetch: app.fetch };
