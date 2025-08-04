# Responsiveness Strategy

## Breakpoints

| Breakpoint | Min Width | Max Width | Target Devices |
|------------|-----------|-----------|----------------|
| Small Desktop | 1024px | 1366px | Small laptops, older monitors |
| Medium Desktop | 1367px | 1920px | Standard desktop monitors |
| Large Desktop | 1921px | 2560px | Large desktop monitors |
| Ultra-wide | 2561px | - | Ultra-wide and 4K monitors |

## Adaptation Patterns

**Layout Changes:** 
- Game grid remains centered at all sizes with proportional scaling
- HUD maintains fixed pixel heights but expands width proportionally
- Tower selection panel scales width based on available space
- Minimum game area: 800x600px (ensures playability on smallest supported screens)

**Navigation Changes:**
- No navigation changes needed - single-screen game design
- Menu buttons scale proportionally with screen size
- Maintain minimum 44px touch targets even on desktop for future-proofing

**Content Priority:**
- Game grid always gets priority for screen real estate
- HUD information remains fully visible at all breakpoints
- Tower selection panel may compress vertically on small screens but never becomes unusable
- Secondary information (detailed stats) appears in tooltips on smaller screens

**Interaction Changes:**
- Hover states remain consistent across all screen sizes
- Click targets scale appropriately with screen size
- Range indicators scale with game grid proportions
- No touch-specific interactions for desktop MVP

## Responsive Grid System

### Game Grid Scaling Strategy
- **Base Grid Size:** 32x32px tiles at 1920px screen width
- **Scaling Formula:** Tile size = (Screen Width * 0.6) / 20 tiles (maintaining 60% width allocation)
- **Minimum Tile Size:** 24x24px (prevents tiles from becoming too small)
- **Maximum Tile Size:** 48x48px (prevents tiles from becoming too large on ultra-wide)

### UI Scaling Approach
- **Fixed Elements:** Text sizes, button dimensions (maintain readability)
- **Proportional Elements:** Panel widths, spacing between major sections
- **Smart Scaling:** HUD elements compress or expand based on available space
