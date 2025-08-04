# Branding & Style Guide

## Visual Identity
**Brand Guidelines:** Minimal style focused on functional clarity. Primary brand element is the grid-based visual language that reinforces the strategic, tactical nature of tower defense gameplay.

## Color Palette

| Color Type | Hex Code | Usage |
|------------|----------|--------|
| Primary | #4A90E2 | Towers, player elements, primary UI |
| Secondary | #7ED321 | Valid placement indicators, positive feedback |
| Accent | #F5A623 | Gold/currency, highlighting, attention |
| Success | #50E3C2 | Victory states, completion indicators |
| Warning | #F8E71C | Low health warnings, caution states |
| Error | #D0021B | Invalid placement, damage, game over |
| Neutral Dark | #4A4A4A | Text, borders, grid lines |
| Neutral Medium | #9B9B9B | Secondary text, inactive elements |
| Neutral Light | #F5F5F5 | Backgrounds, empty spaces |
| Enemy Red | #BD10E0 | Enemy units, threats, hostile elements |
| Path Gray | #E5E5E5 | Enemy movement paths, neutral zones |

## Typography

### Font Families
- **Primary:** Arial, Helvetica, sans-serif (web-safe, highly legible)
- **Secondary:** Consolas, Monaco, monospace (for numerical displays)
- **Monospace:** Same as secondary - consistent number spacing critical for resources

### Type Scale

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 32px | Bold | 1.2 |
| H2 | 24px | Bold | 1.3 |
| H3 | 18px | Semibold | 1.4 |
| Body | 14px | Normal | 1.5 |
| Small | 12px | Normal | 1.4 |
| Resource Numbers | 16px | Bold | 1.0 |
| HUD Labels | 13px | Semibold | 1.2 |

## Iconography
**Icon Library:** Simple geometric shapes and Unicode symbols for MVP. Future versions will use custom icon set.

**Usage Guidelines:** 
- Minimize icon complexity - prefer text labels where space allows
- Use consistent sizing (16px, 24px, 32px)
- Ensure icons work at small sizes for HUD elements

## Spacing & Layout
**Grid System:** 8px base unit system aligned with 32px game tiles

**Spacing Scale:** 
- Micro: 4px (element padding)
- Small: 8px (component spacing)  
- Medium: 16px (section spacing)
- Large: 32px (major layout gaps)
- XL: 64px (screen margins)

## Game-Specific Visual Hierarchy

### Visual Priority System
1. **Critical Alerts:** Red, large size, animation (base under attack)
2. **Player Actions:** High contrast, clear borders (tower placement)
3. **Game State:** Consistent positioning, readable typography (HUD)
4. **Background Elements:** Low contrast, minimal visual weight (grid, paths)

### Animation Principles
- **Functional Animation Only:** Every animation serves gameplay communication
- **Quick Feedback:** State changes visible within 100ms
- **Smooth Movement:** Enemy/projectile motion at 60fps
- **Subtle Transitions:** UI state changes with 200ms ease-in-out
