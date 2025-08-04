# Critical Fullstack Rules

## 1. Type Isolation and Sharing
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

## 2. Service Layer Abstraction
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

## 3. Event-Driven Communication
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

## 4. Consistent Error Handling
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

## 5. State Management Rules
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

## 6. Feature Isolation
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
