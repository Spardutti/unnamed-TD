# Documentation Rules

## 1. Code Comments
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

## 2. Type Documentation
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
