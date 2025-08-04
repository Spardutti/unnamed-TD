# Frontend Architecture

## Component Architecture

Based on the Phaser 3 framework choice, the frontend uses a **game-centric component architecture**:

### Component Organization
```
src/
├── scenes/                     # Phaser scene components
├── entities/                   # Game object components
├── ui/                         # UI component layer
├── systems/                    # Game system components
└── shared/                     # Shared components
```

## State Management Architecture

The game uses a **centralized event-driven state management** approach optimized for real-time gameplay:

```typescript
class GameStateManager extends Phaser.Events.EventEmitter {
  private state: GameState;
  
  public updateHP(newHP: number): void {
    const oldHP = this.state.currentHp;
    this.state.currentHp = Math.max(0, newHP);
    
    if (oldHP !== this.state.currentHp) {
      this.emit('hp-changed', { old: oldHP, new: this.state.currentHp });
    }
  }
}
```
