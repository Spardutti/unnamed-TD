# Epic 2: Combat & Economy Systems

**Goal:** Implement the damage calculation system and basic economy mechanics. This epic transforms the prototype into a game with meaningful choices by adding resource management through gold and experience points. Players will need to balance spending resources on new towers while managing their base HP as enemies breach defenses.

## Story 2.1: Base Health System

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

## Story 2.2: Game Over Condition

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

## Story 2.3: Gold Economy Implementation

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

## Story 2.4: Experience Point System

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

## Story 2.5: Enhanced Damage System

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
