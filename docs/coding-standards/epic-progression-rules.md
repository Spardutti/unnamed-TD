# Epic Progression Rules

## 1. Feature Flag Pattern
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

## 2. Interface Evolution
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
