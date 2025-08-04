# Coding Standards

## Critical Fullstack Rules

- **Type Sharing:** Always define types in feature-specific types/ folders and import from there
- **Service Layer:** Never make direct localStorage calls - use the persistence service layer
- **Event Handling:** Use Phaser's event system for cross-system communication, never direct method calls
- **Error Handling:** All service methods must return Result<T, Error> types for consistent error handling
- **State Updates:** Never mutate GameState directly - use GameStateManager methods with events

## Naming Conventions

| Element | Frontend | Backend | Example |
|---------|----------|---------|---------|
| Components | PascalCase | - | `BasicTower.ts` |
| Services | PascalCase with 'Service' | PascalCase with 'Service' | `TowerService.ts` |
| Types | PascalCase | PascalCase | `TowerType`, `EnemyStats` |
| Constants | SCREAMING_SNAKE_CASE | SCREAMING_SNAKE_CASE | `GRID_SIZE`, `MAX_ENEMIES` |
