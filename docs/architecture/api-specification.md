# API Specification

Based on the chosen tech stack, this Tower Defense game operates as a **monolithic client-side application** with no external API requirements for MVP. All game logic, state management, and data persistence occurs locally within the browser.

**API Approach:** Local function calls and event system - no HTTP APIs required for Epic 1-3 MVP implementation.

## Local API Pattern

Since there's no traditional REST/GraphQL API, the game uses an **internal service layer pattern** that mimics API interactions for future backend integration:

```typescript
// Internal "API" service layer for game operations
interface GameAPI {
  // Tower operations
  placeTower(position: GridPosition, towerType: TowerType): Promise<PlaceTowerResult>;
  sellTower(towerId: string): Promise<SellTowerResult>;
  upgradeTower(towerId: string): Promise<UpgradeTowerResult>;
  
  // Wave operations
  startWave(): Promise<WaveStartResult>;
  pauseGame(): Promise<void>;
  resumeGame(): Promise<void>;
  
  // Game state operations
  saveGameState(): Promise<void>;
  loadGameState(): Promise<GameState | null>;
  resetGame(): Promise<void>;
  
  // Query operations
  getGameState(): GameState;
  getTowerInfo(towerId: string): Tower | null;
  getWaveProgress(): WaveProgress;
}
```
