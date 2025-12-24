# Pokemon X402 Nanoservice

A pay-per-use AI agent for Pokemon information using DreamsAI's x402 nanoservice infrastructure with built-in micropayments.

## Features

- **x402 Micropayments**: Automatically handles USDC payments on multiple networks
- **PokeAPI Integration**: Fetch real Pokemon data from [PokeAPI](https://pokeapi.co/)
- **CLI Interface**: Interactive chat interface for testing
- **Multiple Payment Networks**: Base, Base Sepolia, Ethereum, Sepolia, Polygon, Mumbai
- **40+ Pokemon Actions**: Comprehensive PokeAPI integration + Custom Bespoke APIs

## Pokemon Actions (40+)

### Basic Information
- `getPokemon(nameOrId)` - Get detailed Pokemon information (stats, types, abilities, sprites, held items)
- `getPokemonDescription(nameOrId)` - Get Pokemon lore, descriptions, habitat, generation info
- `searchPokemon(query)` - Quick search for a Pokemon by name
- `getPokemonTypes()` - List all Pokemon types
- `getPokemonForms(nameOrId)` - Get all form variations of a Pokemon
- `getRandomPokemon()` - Get a random Pokemon with fun facts and description

### Moves & Abilities
- `getPokemonMoves(nameOrId)` - Get learnable moves with learning methods
- `getMoveByName(moveName)` - Get move details (power, PP, accuracy, effect, damage class)
- `getPokemonAbilities(nameOrId)` - Get Pokemon abilities with descriptions
- `getAbilityByName(abilityName)` - Get ability details and which Pokemon have it
- `suggestMoves(nameOrId)` - Suggest best moves (STAB and coverage moves)

### Evolution & Types
- `getEvolutionChain(speciesNameOrId)` - Get full evolution chain with evolution requirements
- `getPokemonByType(typeName)` - Get all Pokemon of a specific type with type effectiveness
- `getTypeEffectiveness(typeName)` - Get detailed type effectiveness (super/not very/no effect)
- `pokemonTypeMatchup(pokemon1, pokemon2)` - Compare two Pokemon by type matchups

### Items & Locations
- `getItemByName(itemName)` - Get item details (cost, effect, held by Pokemon)
- `getPokemonLocations(nameOrId)` - Find where Pokemon can be found
- `getPokemonGames(nameOrId)` - List games/appearances of a Pokemon

### Berries & Natures
- `getBerryByName(berryName)` - Get berry details (size, growth time, flavors, natural gift)
- `getBerriesList()` - List all available berries
- `getNatureByName(natureName)` - Get nature details (stat increases/decreases, flavor preferences)
- `getNaturesList()` - List all Pokemon natures
- `getGrowthRateByName(growthRateName)` - Get growth rate curves and experience tables

### Stats & Attributes
- `getStatByName(statName)` - Get stat details with affecting moves and natures
- `getPokemonColors()` - List all Pokemon colors
- `getPokemonHabitats()` - List all Pokemon habitats
- `getPokemonShapes()` - List all Pokemon body shapes
- `getCharacteristicById(id)` - Get characteristic for IVs
- `getEggGroupByName(eggGroupName)` - Get egg group and breeding compatibility
- `getRegionByName(regionName)` - Get region details (locations, pokedexes, generations)

### Advanced
- `comparePokemon(nameOrId1, nameOrId2)` - Compare two Pokemon by stats and determine winner
- `getPokemonByGeneration(generationName)` - Get Pokemon from a specific generation
- `findPokemonByStats(minHp, minAttack, minDefense, minSpeed, type)` - Find Pokemon by stat requirements

## 🎮 Bespoke Cool APIs

### Battle & Competitive
- `battleSimulator(pokemon1, pokemon2, move1?, move2?)` - Simulate a battle with stat calculations
  - Calculates HP, Attack, Defense, Sp. Atk, Sp. Def, Speed
  - Determines who goes first based on Speed
  - Predicts winner with confidence percentage
  - **Example**: "Simulate battle between Charizard and Blastoise"

- `analyzePokemonWeakness(nameOrId)` - Complete weakness/resistance/immunity analysis
  - Shows 4x, 2x, 0.5x, 0.25x, and 0x damage interactions
  - Identifies critical weaknesses
  - Suggestes best defensive type
  - **Example**: "Analyze weaknesses of Tyranitar"

- `findCounters(targetPokemon, limit)` - Find Pokemon that counter a specific Pokemon
  - Identifies types that deal 2x+ damage
  - Lists specific Pokemon of those types
  - Provides strategy recommendations
  - **Example**: "Find counters for Dragonite"

### Team Building
- `teamTypeSynergy(pokemonNames)` - Analyze team type distribution and synergy
  - Calculates type variety score (A/B/C rating)
  - Identifies shared weaknesses
  - Provides improvement suggestions
  - **Example**: "Analyze synergy of [Charizard, Blastoise, Venusaur, Pikachu]"

- `recommendTeam(types)` - Get Pokemon recommendations for specific types
  - Suggests top Pokemon for each requested type
  - Provides team building tips
  - Includes strategy for competitive play
  - **Example**: "Recommend team with fire, water, grass, electric types"

### Battle Analysis
- `pokemonTypeMatchup(pokemon1, pokemon2)` - Compare two Pokemon by type effectiveness
  - Shows which Pokemon has type advantage
  - Based purely on type matchups
  - **Example**: "Compare type matchup: Fire vs Water"

## Setup

1. Install dependencies:
```bash
bun install
```

2. Create a `.env` file:
```bash
cp .env.example .env
# Edit .env with your configuration
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PRIVATE_KEY` | Your wallet private key (required) | - |
| `NETWORK` | Payment network | `base-sepolia` |
| `PAYMENT_AMOUNT` | Payment amount per request | `100000` (~$0.10) |
| `MODEL` | AI model | `google-vertex/gemini-2.5-flash` |
| `NODE_ENV` | Environment | `development` |

### Supported Networks

- **Testnets (Recommended for development)**
  - `base-sepolia` - Base testnet (default)
  - `sepolia` - Ethereum testnet
  - `mumbai` - Polygon testnet

- **Mainnets (Use with caution)**
  - `base` - Base mainnet
  - `ethereum` - Ethereum mainnet
  - `polygon` - Polygon mainnet

## Usage

### Start the agent:
```bash
# Default network (base-sepolia)
bun run start

# Custom network (via .env)
NETWORK=base bun run start

# Development mode with auto-reload
bun run dev
```

### Example Queries:

#### Basic Pokemon Information
```
> Tell me about Pikachu
> What are the abilities of Charizard?
> Describe Bulbasaur and tell me about its evolution chain
> Show me a random Pokemon
```

#### Battle & Competitive
```
> Simulate battle between Mewtwo and Mew
> Analyze weaknesses of Tyranitar
> Find counters for Garchomp
> Compare type matchup: Fire vs Water
```

#### Moves & Abilities
```
> Get information about Thunderbolt
> What Pokemon can learn Flamethrower?
> Suggest moves for Lucario
```

#### Locations & Items
```
> Where can I find Eevee?
> What are the stats of a Master Ball?
> Get berry details for Oran Berry
```

#### Team Building
```
> Analyze synergy of [Charizard, Blastoise, Venusaur, Pikachu, Eevee, Snorlax]
> Recommend team with fire, water, grass, electric types
> Find Pokemon with HP > 100 and Attack > 80
```

#### Advanced
```
> Show me the evolution chain of Squirtle
> Which Pokemon are of type dragon?
> What is the Static ability?
> Get nature details for Adamant nature
> What Pokemon colors exist?
> List all berries
```

## Payment Configuration

Each AI request costs the configured `PAYMENT_AMOUNT` on the selected `NETWORK`. The agent automatically:
1. Deducts the configured amount from your wallet balance
2. Routes the request to the specified AI model
3. Returns the response with Pokemon data

**Example costs:**
- 100,000 USDC = ~$0.10 (testnet tokens)
- Amounts are in smallest unit (wei/atto-eth) per network

## Nanoservice Architecture

Based on [DreamsAI x402 Nanoservice Tutorial](https://docs.dreams.fun/docs/tutorials/x402/nanoservice)

```typescript
// Authentication with wallet
const { dreamsRouter, user } = await createDreamsRouterAuth(
  privateKeyToAccount(privateKey),
  { 
    payments: { 
      amount: "100000", 
      network: "base-sepolia" // or "base", "sepolia", etc.
    } 
  }
);

// Create agent with PokeAPI actions
const agent = createDreams({
  model: dreamsRouter("google-vertex/gemini-2.5-flash"),
  extensions: [cliExtension, pokemonApiExtension]
});
```

## Project Structure

```
pokemon-x402-api/
├── src/
│   ├── index.ts           # Entry point
│   └── pokemon-agent.ts   # Agent with all Pokemon actions (40+)
├── .env.example           # Environment template
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript config
```

## Dependencies

- `@daydreamsai/core` - DreamsAI agent framework
- `@daydreamsai/cli` - CLI extension
- `@daydreamsai/ai-sdk-provider` - x402 payment provider
- `viem` - Ethereum wallet utilities
- `pokedex-promise-v2` - PokeAPI wrapper

## Setup

1. Install dependencies:
```bash
bun install
```

2. Create a `.env` file:
```bash
cp .env.example .env
# Edit .env with your configuration
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PRIVATE_KEY` | Your wallet private key (required) | - |
| `NETWORK` | Payment network | `base-sepolia` |
| `PAYMENT_AMOUNT` | Payment amount per request | `100000` (~$0.10) |
| `MODEL` | AI model | `google-vertex/gemini-2.5-flash` |
| `NODE_ENV` | Environment | `development` |

### Supported Networks

- **Testnets (Recommended for development)**
  - `base-sepolia` - Base testnet (default)
  - `sepolia` - Ethereum testnet
  - `mumbai` - Polygon testnet

- **Mainnets (Use with caution)**
  - `base` - Base mainnet
  - `ethereum` - Ethereum mainnet
  - `polygon` - Polygon mainnet

## Usage

### Start the agent:
```bash
# Default network (base-sepolia)
bun run start

# Custom network (via .env)
NETWORK=base bun run start

# Development mode with auto-reload
bun run dev
```

### Example Queries:
```
> Tell me about Pikachu
> What are the abilities of Charizard?
> Describe Bulbasaur and tell me about its evolution chain
> What Pokemon types exist?
> What's the difference between fire and water types?
> Compare Mewtwo and Mew
> Get information about Thunderbolt
> What Pokemon can learn Flamethrower?
> Where can I find Eevee?
> Show me the evolution chain of Squirtle
> Which Pokemon are of type fire?
> What is the Static ability?
```

## Payment Configuration

Each AI request costs the configured `PAYMENT_AMOUNT` on the selected `NETWORK`. The agent automatically:
1. Deducts the configured amount from your wallet balance
2. Routes the request to the specified AI model
3. Returns the response with Pokemon data

**Example costs:**
- 100,000 USDC = ~$0.10 (testnet tokens)
- Amounts are in smallest unit (wei/atto-eth) per network

## Nanoservice Architecture

Based on [DreamsAI x402 Nanoservice Tutorial](https://docs.dreams.fun/docs/tutorials/x402/nanoservice)

```typescript
// Authentication with wallet
const { dreamsRouter, user } = await createDreamsRouterAuth(
  privateKeyToAccount(privateKey),
  { 
    payments: { 
      amount: "100000", 
      network: "base-sepolia" // or "base", "sepolia", etc.
    } 
  }
);

// Create agent with PokeAPI actions
const agent = createDreams({
  model: dreamsRouter("google-vertex/gemini-2.5-flash"),
  extensions: [cliExtension, pokemonApiExtension]
});
```

## Project Structure

```
pokemon-x402-api/
├── src/
│   ├── index.ts           # Entry point
│   └── pokemon-agent.ts   # Agent with all Pokemon actions
├── .env.example           # Environment template
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript config
```

## Dependencies

- `@daydreamsai/core` - DreamsAI agent framework
- `@daydreamsai/cli` - CLI extension
- `@daydreamsai/ai-sdk-provider` - x402 payment provider
- `viem` - Ethereum wallet utilities
- `pokedex-promise-v2` - PokeAPI wrapper

