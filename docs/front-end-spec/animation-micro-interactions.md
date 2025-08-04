# Animation & Micro-interactions

## Motion Principles
**Functional Communication First:** Every animation serves to communicate game state, player actions, or system feedback. No decorative animations in MVP - motion must enhance strategic understanding or provide essential feedback.

## Key Animations

- **Tower Placement Preview:** Range circle fades in smoothly when hovering valid position (Duration: 150ms, Easing: ease-out)
- **Tower Attack Cycle:** Brief color flash when tower fires, return to normal (Duration: 100ms, Easing: linear)
- **Enemy Movement:** Smooth linear interpolation between path waypoints (Duration: varies by enemy speed, Easing: linear)
- **Projectile Travel:** Linear movement from tower to target with slight arc (Duration: 200-500ms based on distance, Easing: ease-in)
- **Damage Feedback:** Enemy briefly flashes red when taking damage (Duration: 100ms, Easing: ease-in-out)
- **Resource Gain:** Gold/XP numbers fly up from enemy position and fade (Duration: 800ms, Easing: ease-out)
- **Base Damage Alert:** Screen edge briefly flashes red when base takes damage (Duration: 200ms, Easing: ease-in-out)
- **Wave Transition:** "Wave X Starting" text slides in from top, holds, fades out (Duration: 2000ms total, Easing: ease-in-out)
- **Game Over/Victory:** Overlay fades in with scale animation (Duration: 400ms, Easing: ease-out)
- **Button Hover:** Subtle scale increase on interactive elements (Duration: 100ms, Easing: ease-out)
- **Invalid Placement:** Red X icon bounces briefly at invalid location (Duration: 300ms, Easing: bounce)
- **Tower Range Indicator:** Circle scales in when tower selected, out when deselected (Duration: 200ms, Easing: ease-in-out)

## Animation Performance Guidelines

### Performance Targets
- **All animations maintain 60fps** without frame drops
- **Maximum 5 simultaneous animations** during heavy combat
- **Projectile pooling** to prevent garbage collection during waves
- **Efficient easing functions** using Phaser 3's built-in tweening system

### Animation States and Priorities
1. **Critical Gameplay:** Enemy movement, projectile travel (never drop frames)
2. **Player Feedback:** Damage numbers, placement feedback (moderate priority)  
3. **UI Polish:** Button hovers, transitions (lowest priority, can skip frames if needed)
