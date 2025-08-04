# User Flows

## Flow 1: Core Gameplay Loop

**User Goal:** Successfully defend the base through multiple waves by placing towers strategically

**Entry Points:** "Start Game" button from Main Menu

**Success Criteria:** Complete all waves with base HP > 0, reach Victory screen

**Flow Diagram:**
```mermaid
graph TD
    A[Click Start Game] --> B[Game Scene Loads]
    B --> C[See Grid + Enemy Path]
    C --> D[First Wave Countdown]
    D --> E[Click Tower in Panel]
    E --> F[Hover Grid for Placement]
    F --> G{Valid Placement?}
    G -->|No| H[Red Indicator/Invalid]
    H --> F
    G -->|Yes| I[Green Indicator/Valid]
    I --> J{Enough Gold?}
    J -->|No| K[Show Insufficient Gold]
    K --> F
    J -->|Yes| L[Click to Place Tower]
    L --> M[Tower Appears + Gold Deducted]
    M --> N[Enemies Spawn]
    N --> O[Tower Auto-Attacks]
    O --> P{Enemy Defeated?}
    P -->|Yes| Q[+Gold +XP Visual Feedback]
    P -->|No Enemy Reaches Base| R[Base Takes Damage]
    Q --> S{Wave Complete?}
    R --> T{Base HP > 0?}
    S -->|No| N
    S -->|Yes| U[Wave Complete - Break Time]
    T -->|No| V[Game Over Screen]
    T -->|Yes| S
    U --> W{Final Wave?}
    W -->|No| X[Next Wave Countdown]
    W -->|Yes| Y[Victory Screen]
    X --> N
```

**Edge Cases & Error Handling:**
- Invalid tower placement (on path, on existing tower, outside bounds)
- Insufficient gold for tower purchase
- Base health reaches zero during wave
- Player attempts to place tower during enemy movement
- Network issues (future consideration)

**Notes:** This flow represents the complete MVP game loop. The hover states and visual feedback are critical for player understanding.

## Flow 2: Tower Placement Interaction

**User Goal:** Place a tower in an optimal position with clear feedback

**Entry Points:** Click tower in selection panel during gameplay

**Success Criteria:** Tower successfully placed with visual confirmation

**Flow Diagram:**
```mermaid
graph TD
    A[Click Tower in Panel] --> B[Tower Selected State]
    B --> C[Mouse Cursor Changes]
    C --> D[Hover Over Grid]
    D --> E{Valid Position?}
    E -->|Yes| F[Show Green Range Circle]
    E -->|No| G[Show Red X or Warning]
    F --> H[Click to Confirm]
    G --> I[Hover Different Position]
    I --> D
    H --> J{Sufficient Gold?}
    J -->|Yes| K[Place Tower + Deduct Gold]
    J -->|No| L[Show Error Message]
    K --> M[Tower Appears with Range]
    M --> N[Selection Cleared]
    L --> O[Return to Selection State]
    O --> B
```

**Edge Cases & Error Handling:**
- ESC key cancels tower selection
- Right-click cancels tower selection
- Click outside grid area cancels selection
- Gold changes during selection process
- Multiple rapid clicks prevention

**Notes:** The visual feedback system is crucial - players need immediate understanding of placement validity.
