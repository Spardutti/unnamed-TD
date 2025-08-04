# Tower Defense Game Coding Standards

## Overview

This document defines the **critical coding standards** for AI agents and developers working on the Tower Defense game. These standards ensure consistency, maintainability, and successful Epic progression from basic MVP through advanced features.

**Focus:** Essential rules that prevent common mistakes and ensure architectural integrity. Non-negotiable standards for AI-driven development.

## Critical Fullstack Rules

### 1. Type Isolation and Sharing
**Rule:** All types must be defined in feature-specific `types/` folders and imported from there.

```typescript
// ✅ CORRECT - Define types in feature types/ folder
// src/features/towers/types/TowerTypes.ts
export interface Tower {
  id: string;
  towerType: TowerType;
  position: GridPosition;
  stats: TowerStats;
}

// ✅ CORRECT - Import from feature types
// src/features/towers/services/TowerService.ts
import { Tower, TowerType, TowerStats } from '../types/TowerTypes';

// ❌ WRONG - Types defined inline or in wrong location
class TowerService {
  private towers: Array<{id: string, type: string}> = []; // NO!
}
```

**Rationale:** Prevents type duplication, ensures consistency across Epic expansions, enables easy refactoring.

### 2. Service Layer Abstraction
**Rule:** Never make direct localStorage, API calls, or external system calls. Always use the service layer.

```typescript
// ✅ CORRECT - Use service layer
class TowerService {
  constructor(private persistenceService: PersistenceService) {}
  
  async saveTowerState(tower: Tower): Promise<void> {
    await this.persistenceService.save('towers', tower);
  }
}

// ❌ WRONG - Direct storage access
class TowerService {
  async saveTowerState(tower: Tower): Promise<void> {
    localStorage.setItem('tower-' + tower.id, JSON.stringify(tower)); // NO!
  }
}
```

**Rationale:** Enables testing, future backend integration, consistent error handling.

### 3. Event-Driven Communication
**Rule:** Systems communicate via Phaser's event system, never direct method calls between features.

```typescript
// ✅ CORRECT - Event-driven communication
class TowerSystem extends Phaser.Events.EventEmitter {
  attackEnemy(tower: Tower, enemy: Enemy): void {
    const damage = this.calculateDamage(tower, enemy);
    this.emit('enemy-damaged', { enemyId: enemy.id, damage, towerId: tower.id });
  }
}

class EnemySystem extends Phaser.Events.EventEmitter {
  constructor(private towerSystem: TowerSystem) {
    super();
    this.towerSystem.on('enemy-damaged', this.handleEnemyDamage.bind(this));
  }
}

// ❌ WRONG - Direct method calls between systems
class TowerSystem {
  constructor(private enemySystem: EnemySystem) {} // Creates tight coupling
  
  attackEnemy(tower: Tower, enemy: Enemy): void {
    const damage = this.calculateDamage(tower, enemy);
    this.enemySystem.takeDamage(enemy.id, damage); // NO! Direct coupling
  }
}
```

**Rationale:** Reduces coupling, enables Epic expansion, supports testing.

### 4. Consistent Error Handling
**Rule:** All service methods must return `Result<T, Error>` types for consistent error handling.

```typescript
// ✅ CORRECT - Consistent error handling
interface GameResult<T> {
  success: boolean;
  data?: T;
  error?: GameError;
}

class TowerService {
  async placeTower(position: GridPosition, towerType: TowerType): Promise<GameResult<Tower>> {
    try {
      // Validation logic
      if (!this.isValidPlacement(position)) {
        return {
          success: false,
          error: { code: 'INVALID_PLACEMENT', message: 'Cannot place tower here' }
        };
      }
      
      const tower = await this.createTower(towerType, position);
      return { success: true, data: tower };
    } catch (error) {
      return {
        success: false,
        error: { code: 'UNKNOWN_ERROR', message: error.message }
      };
    }
  }
}

// ❌ WRONG - Inconsistent error handling
class TowerService {
  async placeTower(position: GridPosition, towerType: TowerType): Promise<Tower> {
    if (!this.isValidPlacement(position)) {
      throw new Error('Invalid placement'); // Inconsistent with other methods
    }
    return this.createTower(towerType, position);
  }
  
  async upgradeTower(towerId: string): Promise<Tower | null> {
    // Returns null on error - inconsistent!
    return this.findTower(towerId) ? this.doUpgrade(towerId) : null;
  }
}
```

**Rationale:** Predictable error handling, easier debugging, consistent UI error display.

### 5. State Management Rules
**Rule:** Never mutate GameState directly. Use GameStateManager methods with proper event emission.

```typescript
// ✅ CORRECT - Managed state updates
class GameStateManager extends Phaser.Events.EventEmitter {
  private state: GameState;
  
  public updateGold(amount: number): void {
    const oldGold = this.state.gold;
    this.state.gold = Math.max(0, this.state.gold + amount);
    
    if (oldGold !== this.state.gold) {
      this.emit('gold-changed', { old: oldGold, new: this.state.gold, change: amount });
    }
  }
  
  public getState(): Readonly<GameState> {
    return this.state; // Readonly prevents external mutation
  }
}

// Usage in services
class EconomyService {
  constructor(private gameState: GameStateManager) {}
  
  spendGold(amount: number): boolean {
    if (this.gameState.getState().gold >= amount) {
      this.gameState.updateGold(-amount);
      return true;
    }
    return false;
  }
}

// ❌ WRONG - Direct state mutation
class EconomyService {
  constructor(private gameState: GameState) {} // Direct access to mutable state
  
  spendGold(amount: number): boolean {
    if (this.gameState.gold >= amount) {
      this.gameState.gold -= amount; // NO! Direct mutation
      return true;
    }
    return false;
  }
}
```

**Rationale:** Prevents race conditions, enables proper event handling, supports debugging.

### 6. Feature Isolation
**Rule:** Features can only depend on shared utilities and their own components. No cross-feature imports except through interfaces.

```typescript
// ✅ CORRECT - Interface-based dependencies
// src/features/towers/services/TowerService.ts
import { ICombatSystem } from '../../combat/types/CombatInterfaces';
import { Tower, TowerType } from '../types/TowerTypes';

class TowerService {
  constructor(private combatSystem: ICombatSystem) {}
}

// ✅ CORRECT - Shared utility usage
import { MathUtils } from '../../shared/utils/MathUtils';
import { GRID_SIZE } from '../../shared/constants/GameConstants';

// ❌ WRONG - Direct feature imports
// src/features/towers/services/TowerService.ts
import { EnemyService } from '../../enemies/services/EnemyService'; // NO! Direct coupling
import { WaveDefinition } from '../../waves/types/WaveTypes'; // NO! Outside scope
```

**Rationale:** Maintains feature boundaries, enables independent development, supports Epic expansion.

## Naming Conventions

### TypeScript Elements

| Element | Convention | Example | Notes |
|---------|------------|---------|-------|
| **Interfaces** | PascalCase with `I` prefix | `ITowerSystem`, `IGameState` | Distinguishes from classes |
| **Classes** | PascalCase | `TowerService`, `BasicTower` | Clear, descriptive names |
| **Enums** | PascalCase | `TowerType`, `GameStatus` | Singular form |
| **Enum Values** | SCREAMING_SNAKE_CASE | `BASIC`, `CANNON`, `MAGIC` | Consistent with constants |
| **Types** | PascalCase | `GridPosition`, `TowerStats` | Same as interfaces |
| **Methods** | camelCase | `placeTower`, `calculateDamage` | Verb-based, descriptive |
| **Properties** | camelCase | `currentHp`, `attackSpeed` | Noun-based |
| **Constants** | SCREAMING_SNAKE_CASE | `GRID_SIZE`, `MAX_ENEMIES` | Global constants only |
| **Files** | PascalCase | `TowerService.ts`, `BasicTower.ts` | Matches main export |

### Phaser-Specific Elements

| Element | Convention | Example | Notes |
|---------|------------|---------|-------|
| **Scenes** | PascalCase + "Scene" | `GameScene`, `MainMenuScene` | Clear scene identification |
| **GameObjects** | PascalCase | `BasicTower`, `GruntEnemy` | Entity classes |
| **Event Names** | kebab-case | `tower-placed`, `enemy-defeated` | Consistent event naming |
| **Asset Keys** | kebab-case | `basic-tower-sprite`, `enemy-grunt` | Asset identification |

### Folder and File Organization

```
src/features/towers/
├── entities/
│   ├── BaseTower.ts          # PascalCase for classes
│   └── BasicTower.ts
├── services/
│   ├── TowerService.ts       # PascalCase + "Service"
│   └── TowerFactory.ts       # PascalCase + descriptive noun
├── types/
│   ├── TowerTypes.ts         # PascalCase + "Types"
│   ├── TowerInterfaces.ts    # PascalCase + "Interfaces"
│   └── TowerEnums.ts         # PascalCase + "Enums"
└── configs/
    └── tower-configs.json    # kebab-case for JSON files
```

## Code Organization Rules

### 1. Import Organization
**Rule:** Organize imports in specific order with clear separation.

```typescript
// ✅ CORRECT - Organized imports
// 1. External libraries
import Phaser from 'phaser';

// 2. Shared utilities and constants
import { MathUtils } from '../../shared/utils/MathUtils';
import { GRID_SIZE } from '../../shared/constants/GameConstants';

// 3. Feature-specific types and interfaces
import { Tower, TowerType, TowerStats } from '../types/TowerTypes';
import { ITowerSystem } from '../types/TowerInterfaces';

// 4. Feature-specific implementations
import { BaseTower } from '../entities/BaseTower';

// ❌ WRONG - Random import order
import { BaseTower } from '../entities/BaseTower';
import { GRID_SIZE } from '../../shared/constants/GameConstants';
import Phaser from 'phaser';
import { Tower } from '../types/TowerTypes';
```

### 2. Class Structure
**Rule:** Consistent class member organization.

```typescript
// ✅ CORRECT - Organized class structure
class TowerService extends BaseGameService {
  // 1. Static members
  private static readonly DEFAULT_RANGE = 100;
  
  // 2. Public properties
  public readonly serviceId = 'TowerService';
  
  // 3. Private properties
  private activeTowers: Map<string, Tower> = new Map();
  private towerConfigs: Map<TowerType, TowerConfig> = new Map();
  
  // 4. Constructor
  constructor(
    private combatSystem: ICombatSystem,
    private economyService: EconomyService
  ) {
    super('TowerService');
  }
  
  // 5. Public methods (lifecycle first)
  async onInitialize(): Promise<void> {
    await this.loadConfigurations();
  }
  
  public async placeTower(position: GridPosition, towerType: TowerType): Promise<GameResult<Tower>> {
    // Implementation
  }
  
  // 6. Private methods
  private async loadConfigurations(): Promise<void> {
    // Implementation
  }
  
  private validatePlacement(position: GridPosition): ValidationResult {
    // Implementation
  }
}
```

### 3. Function/Method Rules
**Rule:** Clear, single-responsibility functions with consistent signatures.

```typescript
// ✅ CORRECT - Clear, focused methods
class CombatService {
  /**
   * Calculates final damage after armor reduction
   * @param baseDamage Raw damage from tower
   * @param armor Enemy armor value
   * @returns Final damage (minimum 1)
   */
  public calculateDamage(baseDamage: number, armor: number): number {
    return Math.max(1, baseDamage - armor);
  }
  
  /**
   * Checks if tower can target enemy based on range and line of sight
   */
  public canTargetEnemy(tower: Tower, enemy: Enemy): boolean {
    const distance = this.calculateDistance(tower.position, enemy.position);
    const inRange = distance <= tower.stats.range;
    const hasLineOfSight = this.checkLineOfSight(tower.position, enemy.position);
    
    return inRange && hasLineOfSight;
  }
}

// ❌ WRONG - Unclear, multi-responsibility methods
class CombatService {
  // No documentation, unclear name, does too much
  public doAttack(t: any, e: any): any {
    const d = t.damage - e.armor;
    if (d > 0) {
      e.hp -= d;
      if (e.hp <= 0) {
        // Remove enemy, give rewards, play sound, update UI - TOO MUCH!
        this.enemies.delete(e.id);
        this.gold += e.reward;
        this.playSound('enemy-death');
        this.updateGoldDisplay();
      }
    }
    return d;
  }
}
```

## Type Safety Rules

### 1. Strict TypeScript Configuration
**Rule:** Use strict TypeScript settings and never use `any`.

```typescript
// ✅ CORRECT - Strict typing
interface TowerStats {
  damage: number;
  range: number;
  attackSpeed: number;
  cost: number;
}

class TowerService {
  private towerStats: Map<TowerType, TowerStats> = new Map();
  
  public getTowerStats(towerType: TowerType): TowerStats | undefined {
    return this.towerStats.get(towerType);
  }
  
  public createTower(towerType: TowerType, position: GridPosition): Tower {
    const stats = this.getTowerStats(towerType);
    if (!stats) {
      throw new GameError('INVALID_TOWER_TYPE', `Unknown tower type: ${towerType}`);
    }
    
    return {
      id: generateUUID(),
      towerType,
      position,
      stats: { ...stats }, // Defensive copy
      level: 1,
      equipment: [],
      lastAttackTime: 0,
      targetEnemy: null
    };
  }
}

// ❌ WRONG - Loose typing
class TowerService {
  private towers: any[] = []; // NO! Use proper types
  
  public createTower(type: string, pos: any): any { // NO! Specify types
    return {
      type,
      pos,
      stats: {} // NO! Incomplete type
    };
  }
}
```

### 2. Union Types and Type Guards
**Rule:** Use union types and type guards for type safety.

```typescript
// ✅ CORRECT - Union types with type guards
type GameResult<T> = 
  | { success: true; data: T }
  | { success: false; error: GameError };

function isSuccessResult<T>(result: GameResult<T>): result is { success: true; data: T } {
  return result.success === true;
}

// Usage
const result = await towerService.placeTower(position, towerType);
if (isSuccessResult(result)) {
  // TypeScript knows result.data exists
  console.log('Tower placed:', result.data.id);
} else {
  // TypeScript knows result.error exists
  console.error('Failed to place tower:', result.error.message);
}

// ❌ WRONG - Unsafe type assumptions
const result: any = await towerService.placeTower(position, towerType);
if (result.success) {
  console.log('Tower placed:', result.data.id); // Might crash!
}
```

### 3. Generic Constraints
**Rule:** Use generic constraints for flexible, type-safe APIs.

```typescript
// ✅ CORRECT - Generic constraints
interface BaseEntity {
  id: string;
  position: Position;
}

interface EntityFactory<T extends BaseEntity> {
  create(config: Partial<T>): T;
  destroy(entity: T): void;
}

class TowerFactory implements EntityFactory<Tower> {
  create(config: Partial<Tower>): Tower {
    return {
      id: generateUUID(),
      position: { x: 0, y: 0 },
      towerType: TowerType.BASIC,
      stats: defaultTowerStats,
      level: 1,
      equipment: [],
      lastAttackTime: 0,
      targetEnemy: null,
      ...config // Override with provided config
    };
  }
  
  destroy(tower: Tower): void {
    // Cleanup logic
  }
}
```

## Performance Rules

### 1. Object Pooling
**Rule:** Use object pooling for frequently created/destroyed objects.

```typescript
// ✅ CORRECT - Object pooling for projectiles
class ProjectilePool {
  private available: Projectile[] = [];
  private active: Set<Projectile> = new Set();
  
  public acquire(type: ProjectileType): Projectile {
    let projectile = this.available.pop();
    
    if (!projectile) {
      projectile = this.createNewProjectile(type);
    } else {
      this.resetProjectile(projectile, type);
    }
    
    this.active.add(projectile);
    return projectile;
  }
  
  public release(projectile: Projectile): void {
    if (this.active.has(projectile)) {
      this.active.delete(projectile);
      this.available.push(projectile);
      projectile.setVisible(false);
    }
  }
}

// ❌ WRONG - Creating/destroying objects every frame
class CombatSystem {
  fireProjectile(tower: Tower, target: Enemy): void {
    // Creates new object every time - causes GC pressure
    const projectile = new Projectile(tower.position, target.position);
    this.scene.add.existing(projectile);
    
    projectile.on('complete', () => {
      projectile.destroy(); // Frequent destruction causes GC
    });
  }
}
```

### 2. Event Listener Management
**Rule:** Always clean up event listeners to prevent memory leaks.

```typescript
// ✅ CORRECT - Proper event cleanup
class TowerSystem extends Phaser.Events.EventEmitter {
  private activeTowers: Map<string, Tower> = new Map();
  private eventCleanup: Array<() => void> = [];
  
  public initialize(): void {
    // Store cleanup functions
    const enemyDamagedHandler = (event: EnemyDamagedEvent) => this.handleEnemyDamaged(event);
    this.combatSystem.on('enemy-damaged', enemyDamagedHandler);
    this.eventCleanup.push(() => this.combatSystem.off('enemy-damaged', enemyDamagedHandler));
    
    const waveCompleteHandler = () => this.handleWaveComplete();
    this.waveSystem.on('wave-complete', waveCompleteHandler);
    this.eventCleanup.push(() => this.waveSystem.off('wave-complete', waveCompleteHandler));
  }
  
  public cleanup(): void {
    // Clean up all event listeners
    this.eventCleanup.forEach(cleanup => cleanup());
    this.eventCleanup.length = 0;
    
    // Clean up tower-specific listeners
    this.activeTowers.forEach(tower => {
      tower.removeAllListeners();
    });
    
    this.removeAllListeners();
  }
}

// ❌ WRONG - Memory leaks from uncleaned listeners
class TowerSystem {
  public initialize(): void {
    this.combatSystem.on('enemy-damaged', this.handleEnemyDamaged);
    this.waveSystem.on('wave-complete', this.handleWaveComplete);
    // No cleanup - memory leak!
  }
}
```

## Testing Rules

### 1. Test Organization
**Rule:** Tests mirror source structure and focus on behavior, not implementation.

```typescript
// ✅ CORRECT - Behavior-focused testing
// tests/unit/features/towers/services/TowerService.test.ts
describe('TowerService', () => {
  let towerService: TowerService;
  let mockCombatSystem: jest.Mocked<ICombatSystem>;
  let mockEconomyService: jest.Mocked<EconomyService>;
  
  beforeEach(() => {
    mockCombatSystem = createMockCombatSystem();
    mockEconomyService = createMockEconomyService();
    towerService = new TowerService(mockCombatSystem, mockEconomyService);
  });
  
  describe('when placing a tower', () => {
    it('should successfully place tower with valid position and sufficient gold', async () => {
      // Arrange
      const position = { x: 5, y: 5, tileType: TileType.EMPTY };
      const towerType = TowerType.BASIC;
      mockEconomyService.canAfford.mockReturnValue(true);
      
      // Act
      const result = await towerService.placeTower(position, towerType);
      
      // Assert
      expect(result.success).toBe(true);
      expect(result.data?.towerType).toBe(towerType);
      expect(result.data?.position).toEqual(position);
      expect(mockEconomyService.spendGold).toHaveBeenCalledWith(BASIC_TOWER_COST);
    });
    
    it('should fail when position is on enemy path', async () => {
      // Arrange
      const position = { x: 5, y: 5, tileType: TileType.PATH };
      
      // Act
      const result = await towerService.placeTower(position, TowerType.BASIC);
      
      // Assert
      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('INVALID_PLACEMENT');
    });
  });
});

// ❌ WRONG - Implementation-focused testing
describe('TowerService', () => {
  it('should call private method loadConfigurations', () => {
    // Testing implementation details, not behavior
    const spy = jest.spyOn(towerService as any, 'loadConfigurations');
    towerService.initialize();
    expect(spy).toHaveBeenCalled();
  });
});
```

### 2. Mock Usage
**Rule:** Mock external dependencies, not internal logic.

```typescript
// ✅ CORRECT - Mock external dependencies
const createMockEconomyService = (): jest.Mocked<EconomyService> => ({
  canAfford: jest.fn(),
  spendGold: jest.fn(),
  earnGold: jest.fn(),
  getCurrentGold: jest.fn(),
  getCurrentExperience: jest.fn()
});

// ❌ WRONG - Over-mocking internal logic
const towerService = new TowerService(combatSystem, economyService);
jest.spyOn(towerService as any, 'validatePlacement').mockReturnValue(true);
// This mocks internal logic, making the test less valuable
```

## Documentation Rules

### 1. Code Comments
**Rule:** Document WHY, not WHAT. Use JSDoc for public APIs.

```typescript
// ✅ CORRECT - Explains reasoning and context
class CombatService {
  /**
   * Calculates damage with armor mitigation
   * @param baseDamage Raw damage before armor reduction
   * @param armor Enemy armor value (flat reduction)
   * @returns Final damage (minimum 1 to ensure progress)
   */
  public calculateDamage(baseDamage: number, armor: number): number {
    // Ensure minimum 1 damage so players always make progress against high-armor enemies
    return Math.max(1, baseDamage - armor);
  }
  
  private findTargetsInRange(tower: Tower): Enemy[] {
    // Use squared distance to avoid expensive sqrt calculation in inner loop
    const rangeSquared = tower.stats.range * tower.stats.range;
    
    return this.activeEnemies.filter(enemy => {
      const distanceSquared = this.getDistanceSquared(tower.position, enemy.position);
      return distanceSquared <= rangeSquared;
    });
  }
}

// ❌ WRONG - Obvious comments that don't add value
class CombatService {
  public calculateDamage(baseDamage: number, armor: number): number {
    // Subtract armor from base damage
    const damage = baseDamage - armor;
    // Return 1 if damage is less than 1
    return damage < 1 ? 1 : damage;
  }
}
```

### 2. Type Documentation
**Rule:** Document complex types and their constraints.

```typescript
// ✅ CORRECT - Well-documented types
/**
 * Represents a tower's current statistics and capabilities
 * All values must be positive numbers
 */
interface TowerStats {
  /** Raw damage per attack (before armor mitigation) */
  damage: number;
  
  /** Attack range in grid units (typical: 50-200) */
  range: number;
  
  /** Attacks per second (typical: 0.5-3.0) */
  attackSpeed: number;
  
  /** Gold cost to purchase this tower */
  cost: number;
  
  /** Gold refunded when selling (typically 70% of cost) */
  sellValue: number;
}

/**
 * Epic 5: Equipment that can be attached to towers
 * Items provide percentage-based stat bonuses
 */
interface TowerEquipment {
  id: string;
  name: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  
  /** Stat modifiers applied as percentages (0.1 = 10% increase) */
  bonuses: {
    damage?: number;
    range?: number;
    attackSpeed?: number;
  };
}
```

## Error Prevention Rules

### 1. Null Safety
**Rule:** Use optional chaining and nullish coalescing for safe property access.

```typescript
// ✅ CORRECT - Safe property access
class TowerSystem {
  public getTowerTarget(towerId: string): Enemy | null {
    const tower = this.activeTowers.get(towerId);
    return tower?.targetEnemy ?? null;
  }
  
  public updateTowerTarget(towerId: string): void {
    const tower = this.activeTowers.get(towerId);
    if (!tower) return;
    
    const nearestEnemy = this.findNearestEnemy(tower.position);
    tower.targetEnemy = nearestEnemy?.id ?? null;
  }
}

// ❌ WRONG - Unsafe property access
class TowerSystem {
  public getTowerTarget(towerId: string): Enemy | null {
    const tower = this.activeTowers.get(towerId);
    return tower.targetEnemy; // Could crash if tower is undefined
  }
}
```

### 2. Input Validation
**Rule:** Validate all inputs at service boundaries.

```typescript
// ✅ CORRECT - Input validation
class TowerService {
  public async placeTower(position: GridPosition, towerType: TowerType): Promise<GameResult<Tower>> {
    // Validate inputs
    if (!this.isValidGridPosition(position)) {
      return {
        success: false,
        error: { code: 'INVALID_POSITION', message: 'Position is outside game grid' }
      };
    }
    
    if (!Object.values(TowerType).includes(towerType)) {
      return {
        success: false,
        error: { code: 'INVALID_TOWER_TYPE', message: `Unknown tower type: ${towerType}` }
      };
    }
    
    // Continue with validated inputs...
  }
  
  private isValidGridPosition(position: GridPosition): boolean {
    return position.x >= 0 && position.x < GRID_WIDTH &&
           position.y >= 0 && position.y < GRID_HEIGHT;
  }
}
```

## Epic Progression Rules

### 1. Feature Flag Pattern
**Rule:** Use feature flags for Epic-specific functionality to maintain MVP compatibility.

```typescript
// ✅ CORRECT - Feature flags for Epic progression
// src/shared/constants/FeatureFlags.ts
export const FEATURE_FLAGS = {
  EPIC_4_TOWER_TYPES: true,
  EPIC_4_ENEMY_TYPES: true,
  EPIC_5_SKILL_TREE: false,
  EPIC_5_LOOT_SYSTEM: false,
  EPIC_5_CRAFTING: false
} as const;

// Usage in services
class TowerService {
  public getAvailableTowerTypes(): TowerType[] {
    const basicTypes = [TowerType.BASIC];
    
    if (FEATURE_FLAGS.EPIC_4_TOWER_TYPES) {
      basicTypes.push(TowerType.CANNON, TowerType.MAGIC, TowerType.ANTI_AIR);
    }
    
    return basicTypes;
  }
  
  public async createTower(towerType: TowerType, position: GridPosition): Promise<Tower> {
    const tower = this.buildBasicTower(towerType, position);
    
    // Epic 5: Equipment system
    if (FEATURE_FLAGS.EPIC_5_LOOT_SYSTEM) {
      tower.equipment = [];
      tower.equipmentSlots = this.getEquipmentSlots(towerType);
    }
    
    return tower;
  }
}
```

### 2. Interface Evolution
**Rule:** Design interfaces to support Epic expansion without breaking changes.

```typescript
// ✅ CORRECT - Extensible interface design
// Epic 1: Basic tower interface
interface BaseTower {
  id: string;
  position: GridPosition;
  towerType: TowerType;
  stats: TowerStats;
  level: number;
  lastAttackTime: number;
  targetEnemy: string | null;
}

// Epic 5: Extended interface (backwards compatible)
interface ExtendedTower extends BaseTower {
  equipment?: TowerEquipment[];        // Optional for backwards compatibility
  skillBonuses?: SkillBonusMap;       // Applied from skill tree
  upgradeHistory?: UpgradeRecord[];   // Track upgrade path
}

// Services use the extended interface but handle missing properties
class TowerService {
  public calculateEffectiveStats(tower: ExtendedTower): TowerStats {
    let stats = { ...tower.stats };
    
    // Epic 5: Apply equipment bonuses if available
    if (tower.equipment && FEATURE_FLAGS.EPIC_5_LOOT_SYSTEM) {
      stats = this.applyEquipmentBonuses(stats, tower.equipment);
    }
    
    // Epic 5: Apply skill bonuses if available
    if (tower.skillBonuses && FEATURE_FLAGS.EPIC_5_SKILL_TREE) {
      stats = this.applySkillBonuses(stats, tower.skillBonuses);
    }
    
    return stats;
  }
}
```

## Summary

These coding standards ensure:

✅ **Type Safety** - Strict TypeScript usage prevents runtime errors
✅ **Feature Isolation** - Clean boundaries support Epic expansion
✅ **Event-Driven Architecture** - Loose coupling enables independent development
✅ **Consistent Error Handling** - Predictable error patterns across all systems
✅ **Performance Optimization** - Object pooling and cleanup prevent memory leaks
✅ **Epic Progression** - Feature flags and extensible interfaces support seamless expansion

**Remember:** These are not suggestions - they are **critical requirements** for AI agents working on this codebase. Violating these standards will cause integration issues and technical debt that becomes more expensive to fix in later Epics.