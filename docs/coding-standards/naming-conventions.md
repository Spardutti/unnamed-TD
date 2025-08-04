# Naming Conventions

## TypeScript Elements

| Element | Convention | Example | Notes |
|---------|------------|---------|-------|
| **Interfaces** | PascalCase with `I` prefix | `ITowerSystem`, `IGameState` | Distinguishes from classes |
| **Classes** | PascalCase | `TowerService`, `BasicTower` | Clear, descriptive names |
| **Enums** | PascalCase | `TowerType`, `GameStatus` | Singular form |
| **Enum Values** | SCREAMING_SNAKE_CASE | `BASIC`, `CANNON`, `MAGIC` | Consistent with constants |
| **Types** | PascalCase | `GridPosition`, `TowerStats` | Same as interfaces |
| **Methods** | camelCase | `placeTower`, `calculateDamage` | Verb-based, descriptive |
| **Properties** | camelCase | `currentHp`, `attackSpeed` | Noun-based |
| **Constants** | SCREAMING_SNAKE_CASE | `GRID_SIZE`, `MAX_ENEMIES` | Global constants only |
| **Files** | PascalCase | `TowerService.ts`, `BasicTower.ts` | Matches main export |

## Phaser-Specific Elements

| Element | Convention | Example | Notes |
|---------|------------|---------|-------|
| **Scenes** | PascalCase + "Scene" | `GameScene`, `MainMenuScene` | Clear scene identification |
| **GameObjects** | PascalCase | `BasicTower`, `GruntEnemy` | Entity classes |
| **Event Names** | kebab-case | `tower-placed`, `enemy-defeated` | Consistent event naming |
| **Asset Keys** | kebab-case | `basic-tower-sprite`, `enemy-grunt` | Asset identification |

## Folder and File Organization

```
src/features/towers/
├── entities/
│   ├── BaseTower.ts          # PascalCase for classes
│   └── BasicTower.ts
├── services/
│   ├── TowerService.ts       # PascalCase + "Service"
│   └── TowerFactory.ts       # PascalCase + descriptive noun
├── types/
│   ├── TowerTypes.ts         # PascalCase + "Types"
│   ├── TowerInterfaces.ts    # PascalCase + "Interfaces"
│   └── TowerEnums.ts         # PascalCase + "Enums"
└── configs/
    └── tower-configs.json    # kebab-case for JSON files
```
