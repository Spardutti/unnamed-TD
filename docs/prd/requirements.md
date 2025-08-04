# Requirements

## Functional Requirements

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

## Non-Functional Requirements

**NFR1:** The game shall run at minimum 60 FPS on mid-range hardware

**NFR2:** The MVP shall require no external art assets (programmer art acceptable)

**NFR3:** The game shall support future difficulty scaling without major refactoring

**NFR4:** All game systems shall be modular to support easy addition of new content

**NFR5:** The game shall provide clear visual feedback for all player actions

**NFR6:** Game state shall be saved locally to allow session persistence
