# Components

## GameEngine

**Responsibility:** Core Phaser 3 game instance management, scene coordination, and global system initialization

**Key Interfaces:**
- Scene lifecycle management (create, update, destroy)
- Asset loading and management coordination
- Global event bus for cross-system communication
- Performance monitoring and optimization

**Dependencies:** Phaser 3 core, all scene components

**Technology Stack:** Phaser 3 Game instance, TypeScript strict mode, Vite asset pipeline integration

## TowerSystem

**Responsibility:** Tower lifecycle management, attack behavior, targeting logic, and upgrade mechanics

**Key Interfaces:**
- Tower creation and placement API
- Target acquisition and attack execution
- Tower upgrade and equipment management (Epic 5)
- Tower selling and resource recovery

**Dependencies:** Tower data model, CombatSystem, EconomySystem, GameGrid

**Technology Stack:** Phaser 3 GameObjects, Strategy pattern for tower types, Observer pattern for attack events

## EnemySystem

**Responsibility:** Enemy spawning, movement along paths, health management, and death/reward processing

**Key Interfaces:**
- Enemy spawning from wave definitions
- Pathfinding and smooth movement interpolation
- Health/damage state management
- Reward distribution on enemy defeat

**Dependencies:** Enemy data model, WaveSystem, CombatSystem, GameGrid paths

**Technology Stack:** Phaser 3 GameObjects with Tweens, A* pathfinding for complex paths, object pooling for performance

## WaveSystem

**Responsibility:** Wave progression, enemy spawning timing, wave break management, and victory condition detection

**Key Interfaces:**
- Wave definition loading and parsing
- Timed enemy spawning with delays
- Wave completion detection
- Victory/defeat state triggering

**Dependencies:** WaveDefinition data model, EnemySystem, GameState

**Technology Stack:** Phaser 3 Timer events, Promise-based wave flow, JSON wave configuration files

## CombatSystem

**Responsibility:** Damage calculations, projectile simulation, status effects, and combat event coordination

**Key Interfaces:**
- Damage calculation with armor/resistances
- Projectile creation and collision detection
- Status effect application and duration management
- Combat event broadcasting (damage dealt, enemy killed)

**Dependencies:** Tower and Enemy data models, EffectsSystem for visual feedback

**Technology Stack:** Phaser 3 Physics (Arcade) for projectiles, Strategy pattern for damage types, Event system for combat notifications
