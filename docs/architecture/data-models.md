# Data Models

## GameState

**Purpose:** Central game state management for current session, wave progress, and player resources

**Key Attributes:**
- currentHp: number - Player base health remaining
- gold: number - Current gold for purchasing towers
- experience: number - Total experience points earned
- currentWave: number - Current wave number in progress
- gameStatus: GameStatus - Current game state (playing, paused, victory, defeat)
- placedTowers: Tower[] - Array of all towers on the map
- activeEnemies: Enemy[] - Array of all enemies currently on the map
- waveProgress: WaveProgress - Current wave spawning status

### TypeScript Interface
```typescript
interface GameState {
  currentHp: number;
  gold: number;
  experience: number;
  currentWave: number;
  gameStatus: GameStatus;
  placedTowers: Tower[];
  activeEnemies: Enemy[];
  waveProgress: WaveProgress;
  settings: GameSettings;
}

enum GameStatus {
  MENU = 'menu',
  PLAYING = 'playing',
  PAUSED = 'paused',
  WAVE_BREAK = 'wave_break',
  VICTORY = 'victory',
  DEFEAT = 'defeat'
}
```

### Relationships
- Contains collections of Tower and Enemy entities
- References WaveDefinition for current wave configuration
- Persisted to local storage for session continuity

## Tower

**Purpose:** Represents defensive units with attack capabilities, range, and upgrade potential for Epic 4-5 expansion

**Key Attributes:**
- id: string - Unique tower identifier
- position: GridPosition - Tower location on game grid
- towerType: TowerType - Tower variant (basic, cannon, magic, etc.)
- stats: TowerStats - Current damage, range, attack speed
- level: number - Upgrade level (for future Epic progression)
- equipment: TowerEquipment[] - Equipped items (Epic 5)
- lastAttackTime: number - For attack cooldown calculations

### TypeScript Interface
```typescript
interface Tower {
  id: string;
  position: GridPosition;
  towerType: TowerType;
  stats: TowerStats;
  level: number;
  equipment: TowerEquipment[];
  lastAttackTime: number;
  targetEnemy: string | null;
}

interface TowerStats {
  damage: number;
  range: number;
  attackSpeed: number; // attacks per second
  cost: number;
  sellValue: number;
}

enum TowerType {
  BASIC = 'basic',
  CANNON = 'cannon',
  MAGIC = 'magic',
  ANTI_AIR = 'anti_air'
}
```

### Relationships
- Positioned on GameGrid
- Can target Enemy entities within range
- References TowerEquipment for Epic 5 item system
- Created by TowerFactory pattern

## Enemy

**Purpose:** Represents attacking units with movement, health, and varied characteristics supporting Epic 4 enemy diversity

**Key Attributes:**
- id: string - Unique enemy identifier
- enemyType: EnemyType - Enemy variant (grunt, tank, runner, flyer)
- position: Position - Current world position
- pathIndex: number - Current waypoint in path
- stats: EnemyStats - Health, speed, armor, rewards
- statusEffects: StatusEffect[] - Buffs/debuffs (for future expansion)

### TypeScript Interface
```typescript
interface Enemy {
  id: string;
  enemyType: EnemyType;
  position: Position;
  pathIndex: number;
  stats: EnemyStats;
  currentHp: number;
  statusEffects: StatusEffect[];
  spawnTime: number;
}

interface EnemyStats {
  maxHp: number;
  speed: number;
  armor: number;
  goldReward: number;
  xpReward: number;
  damageToBase: number;
}

enum EnemyType {
  GRUNT = 'grunt',
  TANK = 'tank', 
  RUNNER = 'runner',
  FLYER = 'flyer',
  SWARM = 'swarm'
}
```

### Relationships
- Follows predefined Path waypoints
- Takes damage from Tower attacks
- Provides rewards to GameState when defeated
- Spawned by WaveSystem according to WaveDefinition

## WaveDefinition

**Purpose:** Configures enemy spawning patterns, timing, and progression for Epic 3 wave system

**Key Attributes:**
- waveNumber: number - Wave identifier
- enemies: EnemySpawn[] - Enemy types and quantities to spawn
- spawnDelay: number - Time between enemy spawns
- waveBreakDuration: number - Time before next wave starts
- isLastWave: boolean - Victory condition trigger

### TypeScript Interface
```typescript
interface WaveDefinition {
  waveNumber: number;
  enemies: EnemySpawn[];
  spawnDelay: number;
  waveBreakDuration: number;
  isLastWave: boolean;
}

interface EnemySpawn {
  enemyType: EnemyType;
  count: number;
  spawnDelay: number;
}
```

### Relationships
- Used by WaveSystem to spawn Enemy entities
- References EnemyType configurations
- Drives GameState wave progression

## GridPosition

**Purpose:** Standardized grid coordinate system for tower placement and pathfinding

**Key Attributes:**
- x: number - Grid column (0-19 for 20-wide grid)
- y: number - Grid row (0-14 for 15-tall grid)
- tileType: TileType - Placement validity and path information

### TypeScript Interface
```typescript
interface GridPosition {
  x: number;
  y: number;
  tileType: TileType;
}

interface Position {
  x: number;
  y: number;
}

enum TileType {
  EMPTY = 'empty',
  PATH = 'path',
  OCCUPIED = 'occupied',
  SPAWN = 'spawn',
  BASE = 'base'
}
```

### Relationships
- Used by Tower for placement validation
- Referenced by Path system for enemy movement
- Central to GameGrid rendering system
