# High Level Architecture

## Technical Summary

The Tower Defense Game employs a **modular monolithic architecture** built with TypeScript and Phaser 3, designed for web deployment via HTML5/WebGL. The architecture separates game systems (towers, enemies, waves) from rendering concerns using SOLID principles, enabling rapid feature expansion from Epic 1's basic mechanics through Epic 5's complex progression systems. Core game state management utilizes a centralized event-driven pattern with Phaser's scene management, while maintaining strict type safety through feature-based TypeScript interfaces. The build system leverages Vite for fast development iteration and optimized production bundles, with local storage handling game persistence and no external backend dependencies required for MVP.

## Platform and Infrastructure Choice

**Platform:** Vercel (Static Site + Serverless Functions)  
**Key Services:** Vite build optimization, Vercel Edge Network, Web Analytics  
**Deployment Host and Regions:** Global Edge Network (automatic)

## Repository Structure

**Structure:** Monorepo with feature-based organization  
**Monorepo Tool:** Native npm workspaces (lightweight, fits game development needs)  
**Package Organization:** Feature modules with shared types/utilities, avoiding over-engineering for single-application project

## High Level Architecture Diagram

```mermaid
graph TD
    A[Player Browser] --> B[Vite Dev Server / CDN]
    B --> C[Game Application]
    C --> D[Scene Manager]
    D --> E[Main Menu Scene]
    D --> F[Game Scene]
    D --> G[Game Over Scene]
    
    F --> H[Game Systems Layer]
    H --> I[Tower System]
    H --> J[Enemy System] 
    H --> K[Wave System]
    H --> L[Combat System]
    H --> M[Economy System]
    
    F --> N[Rendering Layer]
    N --> O[Grid Renderer]
    N --> P[Entity Renderer]
    N --> Q[UI/HUD Renderer]
    N --> R[Effects Renderer]
    
    F --> S[State Management]
    S --> T[Game State]
    S --> U[Persistence Layer]
    U --> V[Local Storage]
    
    F --> W[Input System]
    W --> X[Mouse/Keyboard Handler]
    W --> Y[Touch Handler - Future]
```

## Architectural Patterns

- **Component-Entity Pattern:** Each game object (tower, enemy) as discrete entities with components - _Rationale:_ Enables clean separation of concerns and easy addition of new tower/enemy types in Epic 4
- **Observer Pattern:** Event-driven communication between systems - _Rationale:_ Decouples systems allowing independent development and testing of towers, enemies, waves
- **Strategy Pattern:** Different tower types, enemy behaviors, and damage calculations - _Rationale:_ Epic 4-5 require multiple tower variants and enemy types with different mechanics
- **Factory Pattern:** Creation of towers, enemies, and projectiles - _Rationale:_ Centralizes object creation logic and supports runtime type selection
- **State Machine Pattern:** Game states (menu, playing, paused, game over) and enemy AI - _Rationale:_ Clear state transitions and behavior management as complexity grows
- **Repository Pattern:** Abstracted data access for game configs and progression data - _Rationale:_ Prepares for future backend integration and enables easy testing
- **Command Pattern:** User actions (tower placement, upgrades) for undo/redo capability - _Rationale:_ Supports future features like tower selling and replay systems
