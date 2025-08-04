# Information Architecture (IA)

## Site Map / Screen Inventory

```mermaid
graph TD
    A[Main Menu] --> B[Game Scene]
    A --> C[Settings]
    B --> D[Pause Menu]
    B --> E[Game Over Screen]
    B --> F[Victory Screen]
    D --> B
    D --> A
    E --> A
    E --> G[Retry - Back to Game Scene]
    F --> A
    F --> H[Continue - New Difficulty]
    C --> A
    
    subgraph "Game Scene Components"
    B --> I[Game Grid Area]
    B --> J[HUD Panel]
    B --> K[Tower Selection Panel]
    end
    
    subgraph "HUD Elements"
    J --> L[Base HP Display]
    J --> M[Gold Counter]
    J --> N[XP Counter]
    J --> O[Wave Progress]
    J --> P[Game Controls]
    end
```

## Navigation Structure

**Primary Navigation:** 
- Main Menu → Game Scene (primary flow)
- In-game: Pause button always accessible
- Game end states lead back to Main Menu

**Secondary Navigation:**
- Settings accessible from Main Menu
- Tower Selection Panel embedded in Game Scene
- HUD provides quick access to game state information

**Breadcrumb Strategy:**
- No traditional breadcrumbs needed - game has clear state-based navigation
- Current wave/progress shown in HUD serves as context indicator
- Pause menu shows current game status
