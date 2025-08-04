# Code Organization Rules

## 1. Import Organization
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

## 2. Class Structure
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

## 3. Function/Method Rules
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
