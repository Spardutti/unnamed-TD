# Performance Rules

## 1. Object Pooling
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

## 2. Event Listener Management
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
