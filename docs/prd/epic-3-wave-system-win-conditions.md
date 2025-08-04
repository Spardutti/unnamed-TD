# Epic 3: Wave System & Win Conditions

**Goal:** Create the wave-based enemy spawning system that provides structured challenge progression and clear victory conditions. This epic completes the MVP by adding the time-based pressure and pacing that defines tower defense gameplay, culminating in a winnable game with multiple waves of increasing difficulty.

## Story 3.1: Wave Definition System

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

## Story 3.2: Wave Spawning Logic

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

## Story 3.3: Victory Condition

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

## Story 3.4: Wave Progress UI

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

## Story 3.5: MVP Polish & Game Loop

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
