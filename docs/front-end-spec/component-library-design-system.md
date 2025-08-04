# Component Library / Design System

## Design System Approach
**Design System Approach:** Custom lightweight system using basic geometric shapes, consistent spacing, and color coding for game states. Focus on functional clarity over aesthetic sophistication, with all components designed for easy implementation using HTML5 Canvas/Phaser 3 rendering.

## Core Components

### Grid Tile Component

**Purpose:** Fundamental building block for the game board - represents individual placeable/path spaces

**Variants:** 
- Empty tile (placeable)
- Path tile (enemy movement)
- Occupied tile (has tower)

**States:** 
- Default, Hover (placement preview), Invalid (red indicator), Valid (green indicator)

**Usage Guidelines:** 32x32px squares, 1px border, distinct colors for each variant. Hover states only appear during tower placement mode.

### Tower Component

**Purpose:** Visual representation of defensive units with range and stats display

**Variants:** 
- Basic Tower (circle shape for MVP)
- Future: Different shapes for different tower types

**States:** 
- Idle, Attacking (brief animation/color change), Selected (highlight border), Upgrading (future)

**Usage Guidelines:** Centered in grid tile, clear visual distinction from background, range circle appears on hover/selection.

### Enemy Component

**Purpose:** Visual representation of attacking units moving along paths

**Variants:** 
- Basic Enemy (rectangle shape for MVP)
- Future: Different shapes/sizes for enemy types

**States:** 
- Moving, Taking Damage (brief red flash), Dying (fade animation), Frozen/Slowed (future)

**Usage Guidelines:** Smooth movement between waypoints, health bar appears when damaged, clear contrast against path color.

### HUD Panel Component

**Purpose:** Container for game state information and controls

**Variants:** 
- Top horizontal bar layout

**States:** 
- Normal, Critical (low HP warning), Paused

**Usage Guidelines:** Fixed position, semi-transparent background, clear typography hierarchy, color coding for different resource types.

### Resource Display Component

**Purpose:** Shows current gold, XP, HP, and wave information

**Variants:** 
- Gold counter (yellow/gold color theme)
- XP counter (blue/purple color theme)  
- HP counter (red color theme, warning states)
- Wave progress (neutral theme)

**States:** 
- Normal, Increasing (brief animation), Decreasing, Critical (HP only)

**Usage Guidelines:** Icon + number format, consistent sizing, positive/negative change animations.

### Action Button Component

**Purpose:** Primary interaction elements for menus and game controls

**Variants:** 
- Primary (Start Game, Retry)
- Secondary (Settings, Main Menu)
- Tower Selection (specialized for gameplay)

**States:** 
- Default, Hover, Active/Pressed, Disabled

**Usage Guidelines:** Clear visual hierarchy, sufficient touch targets (44px minimum), consistent spacing patterns.

### Projectile Component

**Purpose:** Visual representation of tower attacks

**Variants:** 
- Basic projectile (small circle/dot)
- Future: Different projectile types

**States:** 
- Flying (animated movement), Impact (brief flash/explosion effect)

**Usage Guidelines:** Fast, smooth animation from tower to target, clear visual path, brief impact feedback.
