# Type Safety Rules

## 1. Strict TypeScript Configuration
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

## 2. Union Types and Type Guards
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

## 3. Generic Constraints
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
