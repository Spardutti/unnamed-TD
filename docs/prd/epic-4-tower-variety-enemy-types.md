# Epic 4: Tower Variety & Enemy Types

**Goal:** Expand the game beyond MVP by introducing multiple tower types with unique characteristics and diverse enemy types with different behaviors. This epic transforms the game from a simple prototype into a strategic experience where players must match tower types to enemy weaknesses and adapt their defense strategies based on varied threats.

## Story 4.1: Tower Type Architecture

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

## Story 4.2: Projectile Tower Variants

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

## Story 4.3: Enemy Type Architecture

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

## Story 4.4: Enemy Variety Implementation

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

## Story 4.5: Special Enemy - Flying Type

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
