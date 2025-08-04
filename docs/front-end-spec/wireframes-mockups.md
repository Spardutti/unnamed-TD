# Wireframes & Mockups

## Primary Design Files
**Primary Design Files:** Will be created in Figma once this specification is approved - focusing on programmer art layouts with simple shapes and clear hierarchy

## Key Screen Layouts

### Game Scene (Primary Screen)

**Purpose:** The main gameplay interface where players place towers, monitor resources, and watch waves unfold

**Key Elements:**
- **Game Grid Area (60% of screen):** 20x15 tile grid with visible enemy path, centered for optimal viewing
- **Tower Selection Panel (15% width, right side):** Vertical list of available towers with cost and basic stats
- **HUD Panel (Top 10% height):** Horizontal bar showing Base HP, Gold, XP, Wave progress, and game controls
- **Visual Feedback Overlay:** Damage numbers, range indicators, and placement validation appearing over grid

**Interaction Notes:** 
- Click tower in panel → cursor changes → hover grid shows range preview → click to place
- Hover enemies/towers shows detailed stats as tooltip
- All critical info visible without scrolling

**Design File Reference:** [Future: Figma frame - Game Scene Layout]

### Main Menu Screen

**Purpose:** Entry point and navigation hub for game options

**Key Elements:**
- **Game Title (Top center):** Large, prominent heading
- **Primary Action Button:** "Start Game" - most prominent element
- **Secondary Actions:** Settings, possibly Quit
- **Simple Background:** Subtle grid pattern or solid color to hint at gameplay

**Interaction Notes:** 
- Single-click actions, no complex navigation
- Clear visual hierarchy with Start Game as primary CTA

**Design File Reference:** [Future: Figma frame - Main Menu]

### Game Over Screen

**Purpose:** Show failure state with clear restart options and statistics

**Key Elements:**
- **"Game Over" Message:** Clear, prominent heading
- **Final Statistics:** Enemies defeated, waves survived, time played, final gold/XP
- **Action Buttons:** "Retry" (restart same game) and "Main Menu"
- **Semi-transparent Overlay:** Keep game grid visible but dimmed in background

**Interaction Notes:** 
- Appears as overlay on game scene
- Clear path forward with prominent buttons
- Statistics provide sense of progress/achievement

**Design File Reference:** [Future: Figma frame - Game Over Overlay]

### Victory Screen

**Purpose:** Celebrate success and provide path to continued gameplay

**Key Elements:**
- **"Victory!" Message:** Celebratory heading
- **Success Statistics:** Final HP, total enemies defeated, completion time
- **Gold and XP Earned:** Prominent display of rewards
- **Action Buttons:** "Main Menu" and future "Next Difficulty" option
- **Achievement Feel:** Visual distinction from Game Over screen

**Interaction Notes:** 
- Similar overlay pattern to Game Over but with positive styling
- Emphasize rewards and accomplishment

**Design File Reference:** [Future: Figma frame - Victory Overlay]
