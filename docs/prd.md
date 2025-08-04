# Tower Defense Game Product Requirements Document (PRD)

## Goals and Background Context

### Goals
- Create an engaging tower defense game with handcrafted levels and strategic depth
- Implement a progression system through difficulty levels, skill trees, and item drops
- Deliver a complete MVP with basic tower defense mechanics (1 map, 1 tower, 1 enemy)
- Build foundation for future expansion with multiple towers, enemies, and advanced systems
- Create replayable gameplay loop with gold/exp economy and crafting systems

### Background Context
This tower defense game addresses the need for strategic, progression-based gameplay that combines classic TD mechanics with modern RPG elements. The game features handcrafted levels with predetermined enemy paths, requiring players to strategically place towers to prevent enemies from reaching their base. What sets this apart is the integration of passive skill trees, random loot generation, and a crafting system, creating deeper meta-progression beyond traditional tower defense games. The MVP scope focuses on proving the core mechanics work before expanding to the full feature set.

### Change Log
| Date | Version | Description | Author |
|------|---------|-------------|---------|
| 2025-08-04 | 1.0 | Initial PRD creation from planning docs | John (PM Agent) |

## Requirements

### Functional Requirements

**FR1:** The game shall implement a grid-based map system with predefined enemy paths

**FR2:** Players shall be able to place towers on valid grid positions that are not on enemy paths

**FR3:** Towers shall automatically target and attack enemies within their range

**FR4:** Enemies shall follow predetermined paths from spawn points to the player's base

**FR5:** Each enemy that reaches the base shall reduce player HP by a set amount

**FR6:** The game shall end when player HP reaches zero (game over condition)

**FR7:** The game shall track and display player HP, current wave, and game state

**FR8:** Defeated enemies shall provide gold and experience points to the player

**FR9:** The game shall implement a wave system that spawns enemies at timed intervals

**FR10:** Players shall win by surviving all waves with HP > 0

**FR11:** The game shall support different tower types with unique stats (range, damage, attack speed)

**FR12:** The game shall implement different enemy types with varying attributes (HP, speed, resistances)

**FR13:** The game shall include a passive skill tree system for permanent upgrades

**FR14:** The game shall implement random loot generation for tower equipment

**FR15:** The game shall include a crafting system for creating/upgrading items

### Non-Functional Requirements

**NFR1:** The game shall run at minimum 60 FPS on mid-range hardware

**NFR2:** The MVP shall require no external art assets (programmer art acceptable)

**NFR3:** The game shall support future difficulty scaling without major refactoring

**NFR4:** All game systems shall be modular to support easy addition of new content

**NFR5:** The game shall provide clear visual feedback for all player actions

**NFR6:** Game state shall be saved locally to allow session persistence

## User Interface Design Goals

### Overall UX Vision
A clean, intuitive interface that prioritizes strategic gameplay visibility. The UI should clearly display the game grid, enemy paths, and tower placement zones while providing easy access to tower selection and game state information. Visual clarity is paramount - players must instantly understand tower ranges, enemy health, and wave progression.

### Key Interaction Paradigms
- **Drag-and-drop tower placement** with visual range indicators
- **Click-to-select** for towers and enemies to view detailed stats
- **Hover states** showing placement validity and tower effectiveness
- **Real-time visual feedback** for damage numbers, gold earned, and exp gained
- **Quick-access hotkeys** for common actions (sell, upgrade, pause)

### Core Screens and Views
- **Main Menu Screen** - Start game, difficulty selection, options
- **Game Map View** - Primary gameplay screen with grid, paths, and HUD
- **Tower Selection Panel** - Available towers with costs and stats
- **Skill Tree Screen** - Passive upgrade tree with point allocation
- **Inventory/Loot Screen** - Tower equipment and crafting interface
- **Wave Complete Screen** - Results, rewards, and continue option
- **Game Over Screen** - Final stats and retry options

### Accessibility: None
(MVP focus - accessibility features planned for future updates)

### Branding
Minimal visual style for MVP. Future versions will develop unique visual identity distinguishing different tower types, enemy classes, and environmental themes per difficulty level.

### Target Device and Platforms: Desktop Only
Initial release targeting PC (Windows/Mac/Linux) with mouse+keyboard controls. Mobile adaptation possible for future versions.

## Technical Assumptions

### Repository Structure: Monorepo
Single repository containing all game code, assets, and configuration

### Service Architecture
**Monolithic game application** built with TypeScript and Phaser 3, following SOLID principles for scalability. The architecture will use a feature-based folder structure where each game system (towers, enemies, waves, etc.) is encapsulated in its own module with dedicated type definitions.

### Testing Requirements
**No automated testing for MVP phase.** Testing will be manual playtesting during development. Test infrastructure can be added post-MVP when core mechanics are stable.

### Additional Technical Assumptions and Requests
- **Language & Framework:** TypeScript with Phaser 3 game framework
- **Code Organization:** Feature folder layout with centralized types per feature
- **Design Principles:** Strict adherence to SOLID principles for future scalability
- **Type Safety:** All features must have dedicated `types/` folders containing ALL type definitions
- **Build System:** TypeScript compiler with webpack/vite for web bundling
- **Development Environment:** VSCode with TypeScript extensions
- **Deployment:** Web-based (HTML5/WebGL) - compatible with modern browsers
- **Asset Management:** Phaser's built-in asset loader for sprites, audio, and data files
- **State Management:** Implement clean separation between game state and rendering
- **Module Pattern:** Each feature should export clear interfaces following dependency inversion

## Epic List

### Epic 1: Foundation & Core Game Loop
Establish TypeScript/Phaser project with basic tower defense mechanics - one tower defending against one enemy type on a single map

### Epic 2: Combat & Economy Systems  
Implement damage calculations, enemy defeat rewards (gold/exp), and basic resource management

### Epic 3: Wave System & Win Conditions
Create wave spawning logic, progression through multiple waves, and game over/victory states

### Epic 4: Tower Variety & Enemy Types
Expand beyond MVP with multiple tower types and diverse enemy characteristics

### Epic 5: Progression Systems
Add skill tree, random loot generation, and tower equipment/crafting systems

## Epic 1: Foundation & Core Game Loop

**Goal:** Establish the TypeScript/Phaser project infrastructure and implement the fundamental tower defense mechanic. By the end of this epic, we'll have a playable prototype where a single tower type can detect, target, and destroy a single enemy type moving along a predefined path on one map. This proves our core game loop works and provides the foundation for all future features.

### Story 1.1: Project Setup & Basic Game Scene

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

### Story 1.2: Grid-Based Map System

**As a** player,  
**I want** to see a grid-based game map with visible paths,  
**so that** I understand where enemies will travel and where I can place towers.

**Acceptance Criteria:**
1: Grid system implemented with configurable dimensions (e.g., 20x15 tiles)
2: Visual grid overlay showing individual tiles (can be simple lines/rectangles)
3: Path data structure defined and one hardcoded path visible on the grid
4: Path tiles visually distinct from placement tiles (different color/shade)
5: Map feature folder created with proper types/ subfolder containing all type definitions

### Story 1.3: Basic Tower Implementation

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

### Story 1.4: Enemy Movement System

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

### Story 1.5: Tower Combat Mechanics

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

## Epic 2: Combat & Economy Systems

**Goal:** Implement the damage calculation system and basic economy mechanics. This epic transforms the prototype into a game with meaningful choices by adding resource management through gold and experience points. Players will need to balance spending resources on new towers while managing their base HP as enemies breach defenses.

### Story 2.1: Base Health System

**As a** player,  
**I want** my base to have health that decreases when enemies reach it,  
**so that** there are consequences for failing to stop enemies.

**Acceptance Criteria:**
1: Base health system implemented with configurable starting HP
2: Enemy reaching path end triggers base damage event
3: Base takes damage equal to enemy's damage value (default 1 for now)
4: Current base HP displayed prominently in game HUD
5: Visual/audio feedback when base takes damage
6: Game state manager updated to track base health

### Story 2.2: Game Over Condition

**As a** player,  
**I want** the game to end when my base health reaches zero,  
**so that** there's a clear failure state requiring strategy improvement.

**Acceptance Criteria:**
1: Game monitors base health and triggers game over when HP ≤ 0
2: Game over screen displays with clear "Game Over" message
3: Final statistics shown (enemies defeated, time survived)
4: "Retry" button returns player to main menu
5: All game systems properly cleanup/reset on game over
6: Game timer stops and no new enemies spawn after game over

### Story 2.3: Gold Economy Implementation

**As a** player,  
**I want** to earn gold for defeating enemies and spend it on towers,  
**so that** I must make strategic decisions about tower placement.

**Acceptance Criteria:**
1: Gold system implemented with starting amount (e.g., 100 gold)
2: Each enemy type has configurable gold reward value
3: Gold awarded immediately when enemy is defeated
4: Current gold displayed in game HUD
5: Towers have purchase cost that deducts from gold
6: Tower placement blocked if insufficient gold
7: Visual feedback for gold earned (+10 gold popup)

### Story 2.4: Experience Point System

**As a** player,  
**I want** to gain experience points for defeating enemies,  
**so that** I can track my progress toward future progression unlocks.

**Acceptance Criteria:**
1: Experience system implemented with counter starting at 0
2: Each enemy type has configurable XP reward value
3: XP awarded when enemy is defeated
4: Current XP displayed in HUD (can be simple counter for now)
5: XP persists through the level (unlike gold which is spent)
6: Experience data structure supports future level/unlock calculations

### Story 2.5: Enhanced Damage System

**As a** player,  
**I want** different damage types and calculations,  
**so that** combat has more depth than simple HP reduction.

**Acceptance Criteria:**
1: Damage calculation system supporting multiple damage types
2: Physical damage type implemented as baseline
3: Armor system for enemies (flat damage reduction)
4: Damage formula: Final Damage = Tower Damage - Enemy Armor (minimum 1)
5: Different enemy types can have different armor values
6: Damage numbers show actual damage dealt after reductions
7: Types folder includes all damage calculation interfaces

## Epic 3: Wave System & Win Conditions

**Goal:** Create the wave-based enemy spawning system that provides structured challenge progression and clear victory conditions. This epic completes the MVP by adding the time-based pressure and pacing that defines tower defense gameplay, culminating in a winnable game with multiple waves of increasing difficulty.

### Story 3.1: Wave Definition System

**As a** player,  
**I want** enemies to come in defined waves with breaks between them,  
**so that** I can prepare defenses and experience paced gameplay.

**Acceptance Criteria:**
1: Wave data structure defined with enemy types, counts, and spawn delays
2: Wave configuration file/system for easy wave design
3: Current wave number displayed in HUD
4: Wave system supports multiple enemy types per wave
5: Configurable delay between enemy spawns within a wave
6: Configurable break time between waves
7: Wave feature folder with types/ subfolder for all wave-related types

### Story 3.2: Wave Spawning Logic

**As a** player,  
**I want** waves to automatically start and spawn enemies according to their definition,  
**so that** the game provides consistent challenge progression.

**Acceptance Criteria:**
1: Wave manager initiates first wave after game start delay
2: Enemies spawn according to wave definition timing
3: Wave manager tracks remaining enemies in current wave
4: Next wave triggers after all enemies defeated + wave break time
5: "Wave 1 Starting" notification displayed at wave start
6: Spawn points properly queue enemies if spawning same location
7: Wave state (active/break) tracked and accessible to other systems

### Story 3.3: Victory Condition

**As a** player,  
**I want** to win the game by surviving all waves,  
**so that** I have a clear goal and sense of accomplishment.

**Acceptance Criteria:**
1: Final wave marked in wave configuration
2: Victory triggered when final wave completed with base HP > 0
3: Victory screen displays with "Victory!" message
4: Statistics shown: total enemies defeated, gold earned, final HP
5: "Return to Menu" button on victory screen
6: Victory state prevents new waves from starting
7: Optional: Time to complete displayed on victory screen

### Story 3.4: Wave Progress UI

**As a** player,  
**I want** to see my progress through the waves,  
**so that** I can strategize based on remaining challenges.

**Acceptance Criteria:**
1: Wave counter shows "Wave X/Y" format
2: Enemy counter for current wave "Enemies: 5/10"
3: Next wave preview during wave breaks (enemy types coming)
4: Time until next wave during break periods
5: Visual indicator for wave state (active vs break)
6: Progress bar showing overall game completion
7: Clean UI layout integrating with existing HUD elements

### Story 3.5: MVP Polish & Game Loop

**As a** player,  
**I want** a complete, polished game loop from start to finish,  
**so that** I can enjoy a full tower defense experience.

**Acceptance Criteria:**
1: Main menu → Game → Victory/Game Over → Main menu flow works smoothly
2: All UI elements have consistent styling
3: Basic sound effects for key events (enemy death, base damage, wave start)
4: Tower selling feature to reclaim partial gold cost
5: Pause functionality with visible pause menu
6: FPS counter and performance optimizations for 60 FPS
7: README with how to run the game locally

## Epic 4: Tower Variety & Enemy Types

**Goal:** Expand the game beyond MVP by introducing multiple tower types with unique characteristics and diverse enemy types with different behaviors. This epic transforms the game from a simple prototype into a strategic experience where players must match tower types to enemy weaknesses and adapt their defense strategies based on varied threats.

### Story 4.1: Tower Type Architecture

**As a** developer,  
**I want** a flexible tower system supporting multiple tower types,  
**so that** new towers can be added easily following SOLID principles.

**Acceptance Criteria:**
1: Abstract tower interface/base class following open-closed principle
2: Tower factory pattern for creating different tower types
3: Tower type registry system for managing available towers
4: Configuration system for tower stats (damage, range, cost, attack speed)
5: Tower selection UI supporting multiple tower buttons
6: Each tower type has unique visual representation
7: Refactor existing tower code to use new architecture

### Story 4.2: Projectile Tower Variants

**As a** player,  
**I want** different projectile-based towers with varied stats,  
**so that** I can choose towers based on strategic needs.

**Acceptance Criteria:**
1: "Arrow Tower" - basic, balanced stats, single target
2: "Cannon Tower" - slow, high damage, small AOE explosion
3: "Magic Tower" - medium speed, medium damage, ignores armor
4: Each tower has distinct projectile visuals
5: Proper damage calculations based on tower type
6: Cost balanced to encourage strategic choices
7: Tower upgrade paths defined (for future implementation)

### Story 4.3: Enemy Type Architecture

**As a** developer,  
**I want** a flexible enemy system supporting multiple enemy types,  
**so that** new enemies can be added easily with different behaviors.

**Acceptance Criteria:**
1: Abstract enemy interface/base class with behavior hooks
2: Enemy factory pattern for creating different enemy types
3: Enemy type registry with spawn configurations
4: Configuration system for enemy stats (HP, speed, armor, rewards)
5: Enemy type integrated into wave definitions
6: Each enemy type has unique visual representation
7: Refactor existing enemy code to use new architecture

### Story 4.4: Enemy Variety Implementation

**As a** player,  
**I want** different enemy types requiring different strategies,  
**so that** gameplay remains engaging and challenging.

**Acceptance Criteria:**
1: "Grunt" - basic enemy, low HP, normal speed
2: "Tank" - high HP, high armor, slow speed, higher gold reward
3: "Runner" - very low HP, no armor, very fast speed
4: "Swarm" - spawns in groups of 3-5, very low individual HP
5: Visual size/color differences between enemy types
6: Wave configurations updated to mix enemy types
7: Enemy health bars scale with max HP for clarity

### Story 4.5: Special Enemy - Flying Type

**As a** player,  
**I want** flying enemies that bypass ground obstacles,  
**so that** I need to plan tower placement more carefully.

**Acceptance Criteria:**
1: Flying enemy type that follows air path (straight line to base)
2: Flying enemies cannot be hit by certain tower types (e.g., cannon)
3: Visual indicator that enemy is flying (height offset, wings)
4: "Anti-Air Tower" that specifically targets flying enemies
5: Mixed waves with both ground and flying enemies
6: UI indicator showing which towers can hit flying enemies
7: Flying enemy stats balanced for fair challenge

## Epic 5: Progression Systems

**Goal:** Implement the meta-progression systems that provide long-term player engagement through passive skill trees, random loot generation, and tower equipment. This epic transforms the game from a series of isolated levels into a continuous journey where players grow stronger over time, creating the "one more run" compelling gameplay loop that defines modern tower defense games.

### Story 5.1: Skill Tree Architecture

**As a** developer,  
**I want** a flexible skill tree system with node-based progression,  
**so that** players can customize their playstyle with permanent upgrades.

**Acceptance Criteria:**
1: Skill tree data structure supporting nodes, connections, and prerequisites
2: Skill node types: stat boosts, new abilities, multipliers
3: Skill point allocation system using earned XP
4: Persistent storage of skill tree progress (localStorage)
5: Skill tree UI scene with node visualization
6: Node states: locked, available, purchased
7: Skill effect system that modifies game stats at runtime

### Story 5.2: Core Skill Tree Implementation

**As a** player,  
**I want** to spend XP on passive skills that improve my towers and economy,  
**so that** I feel progression between game sessions.

**Acceptance Criteria:**
1: Basic skill tree with 10-15 nodes implemented
2: Tower skills: +10% damage, +10% range, +10% attack speed
3: Economy skills: +10% gold earned, reduced tower costs, starting gold bonus
4: Defense skills: +10 starting HP, base regeneration
5: XP cost scaling for deeper tree nodes
6: Visual connections between prerequisite nodes
7: Immediate effect application when skills purchased

### Story 5.3: Loot System Architecture

**As a** developer,  
**I want** a random loot generation system for tower equipment,  
**so that** players have exciting rewards and build variety.

**Acceptance Criteria:**
1: Item data structure with rarity, stats, and tower compatibility
2: Loot table system with weighted random generation
3: Item rarity tiers: Common, Uncommon, Rare, Epic
4: Item stat modifiers: damage%, range%, special effects
5: Inventory system to store collected items
6: Item feature folder with complete type definitions
7: Loot drop animations and collection feedback

### Story 5.4: Tower Equipment System

**As a** player,  
**I want** to equip items to my towers to enhance their abilities,  
**so that** I can create unique tower builds and strategies.

**Acceptance Criteria:**
1: Tower equipment slots (1 slot per tower for MVP)
2: Drag-and-drop item equipping interface
3: Equipment stats properly modify tower performance
4: Visual indicator on towers with equipped items
5: Item effects stack with skill tree bonuses
6: Equipment persists between waves but not games (for now)
7: Unequip option to move items between towers

### Story 5.5: Basic Crafting System

**As a** player,  
**I want** to combine items to create better equipment,  
**so that** I have control over my progression and can target specific upgrades.

**Acceptance Criteria:**
1: Crafting recipes combining 3 items of same rarity
2: Result is one item of next rarity tier
3: Simple crafting UI with slots and craft button
4: Crafting preserves item type (tower compatibility)
5: Some stat inheritance from crafting materials
6: Recipe discovery system (recipes unlock through gameplay)
7: Crafting tutorial on first recipe unlock

### Story 5.6: New Game+ Preparation

**As a** player,  
**I want** to unlock higher difficulty modes after victory,  
**so that** I can continue progressing with greater challenges.

**Acceptance Criteria:**
1: Difficulty system with locked/unlocked states
2: Each difficulty has enemy stat multipliers
3: Higher difficulties offer better rewards (more XP, better loot)
4: "New Game+" enemies with enhanced abilities per difficulty
5: Difficulty selection on main menu after first victory
6: Progress tracking per difficulty level
7: Visual distinction for enhanced difficulty enemies

## Checklist Results Report

### Summary
- **PRD Completeness:** 85%
- **MVP Scope:** Just Right - True minimum viable (1 map, 1 tower, 1 enemy)
- **Architecture Readiness:** Nearly Ready - Strong technical direction, minor gaps in user research

### Key Strengths
- Excellent epic/story structure with proper sizing for AI implementation
- Clear technical stack (TypeScript/Phaser 3) with SOLID principles
- Well-defined MVP that proves core loop before expansion
- Comprehensive functional requirements with testable acceptance criteria

### Areas for Improvement
- Missing user personas and target audience definition
- No quantified success metrics or KPIs
- Limited security/data protection considerations
- "Mid-range hardware" needs specific definition

### Recommendation
The PRD provides strong technical direction and scope definition. Consider adding user research and success metrics before final architecture, but current state is sufficient to begin technical design.

## Next Steps

### UX Expert Prompt
Please review the Tower Defense Game PRD at docs/prd.md and create detailed UX designs focusing on the MVP scope (Epic 1-3). Prioritize the core game loop: grid-based map display, tower placement interaction, enemy path visualization, and HUD elements showing HP, gold, and waves. Consider the technical constraint of no art assets for MVP - use simple shapes and clear visual hierarchy.

### Architect Prompt
Please review the Tower Defense Game PRD at docs/prd.md docs/front-end-spec and create the technical architecture. Focus on TypeScript/Phaser 3 implementation with SOLID principles and feature-based folder structure. Each feature must have dedicated types/ folders. Start with Epic 1 stories, ensuring the foundation supports future expansion to multiple towers, enemies, and progression systems outlined in Epic 4-5.