# Error Prevention Rules

## 1. Null Safety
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

## 2. Input Validation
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
