# Epic 1: Foundation & Core Game Loop

**Goal:** Establish the TypeScript/Phaser project infrastructure and implement the fundamental tower defense mechanic. By the end of this epic, we'll have a playable prototype where a single tower type can detect, target, and destroy a single enemy type moving along a predefined path on one map. This proves our core game loop works and provides the foundation for all future features.

## Story 1.1: Project Setup & Basic Game Scene

**As a** developer,  
**I want** a properly configured TypeScript/Phaser project with feature-based architecture,  
**so that** I can build a scalable tower defense game following SOLID principles.

**Acceptance Criteria:**
1: TypeScript/Phaser 3 project initialized with proper build configuration (webpack/vite)
2: Feature folder structure implemented with example folders for core systems
3: Basic Phaser game instance running with a main menu scene and game scene
4: VSCode properly configured with TypeScript support and recommended extensions
5: Simple "Start Game" button that transitions from menu to empty game scene
6: Health check route or debug display showing "Game Running" to verify setup

## Story 1.2: Grid-Based Map System

**As a** player,  
**I want** to see a grid-based game map with visible paths,  
**so that** I understand where enemies will travel and where I can place towers.

**Acceptance Criteria:**
1: Grid system implemented with configurable dimensions (e.g., 20x15 tiles)
2: Visual grid overlay showing individual tiles (can be simple lines/rectangles)
3: Path data structure defined and one hardcoded path visible on the grid
4: Path tiles visually distinct from placement tiles (different color/shade)
5: Map feature folder created with proper types/ subfolder containing all type definitions

## Story 1.3: Basic Tower Implementation

**As a** player,  
**I want** to place a tower on the grid that has range and targeting capability,  
**so that** I can set up defenses against incoming enemies.

**Acceptance Criteria:**
1: Tower entity created with position, range, and damage properties
2: Click-to-place functionality on valid grid tiles (not on paths)
3: Visual range indicator shown when hovering over potential placement spots
4: Tower sprite/shape rendered at placed position
5: Tower feature folder with dedicated types/ folder for all tower-related types
6: Placement validation preventing towers on path tiles or existing towers

## Story 1.4: Enemy Movement System

**As a** player,  
**I want** enemies to spawn and follow the predefined path,  
**so that** I have targets for my towers to defend against.

**Acceptance Criteria:**
1: Enemy entity created with HP, speed, and position properties
2: Enemy spawns at path start and moves along path waypoints
3: Smooth movement between waypoints at configured speed
4: Enemy despawns when reaching path end (base)
5: Enemy feature folder with types/ subfolder for all enemy types
6: Visual representation of enemy (can be simple shape) moving along path

## Story 1.5: Tower Combat Mechanics

**As a** player,  
**I want** my towers to automatically attack enemies within range,  
**so that** I can defend my base from incoming threats.

**Acceptance Criteria:**
1: Tower detects enemies entering its range
2: Tower targets nearest enemy and fires projectiles
3: Projectiles travel from tower to enemy position
4: Enemy takes damage when hit by projectile
5: Enemy removed from game when HP reaches zero
6: Attack cooldown implemented based on tower attack speed
7: Basic damage numbers or health bar showing enemy taking damage
