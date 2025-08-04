# Epic 5: Progression Systems

**Goal:** Implement the meta-progression systems that provide long-term player engagement through passive skill trees, random loot generation, and tower equipment. This epic transforms the game from a series of isolated levels into a continuous journey where players grow stronger over time, creating the "one more run" compelling gameplay loop that defines modern tower defense games.

## Story 5.1: Skill Tree Architecture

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

## Story 5.2: Core Skill Tree Implementation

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

## Story 5.3: Loot System Architecture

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

## Story 5.4: Tower Equipment System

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

## Story 5.5: Basic Crafting System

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

## Story 5.6: New Game+ Preparation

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
