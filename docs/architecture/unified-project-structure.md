# Unified Project Structure

```
unnamed-TD/
├── .github/                    # CI/CD workflows and GitHub configuration
│   └── workflows/
│       ├── ci.yml
│       ├── deploy-staging.yml
│       └── deploy-prod.yml
├── src/                        # Main application source
│   ├── scenes/                 # Phaser scene management
│   │   ├── MainMenuScene.ts
│   │   ├── GameScene.ts
│   │   ├── GameOverScene.ts
│   │   └── types/
│   │       └── SceneTypes.ts
│   ├── features/               # Feature-based organization (SOLID principle)
│   │   ├── towers/
│   │   │   ├── entities/
│   │   │   ├── services/
│   │   │   ├── types/          # All tower-related types
│   │   │   └── configs/
│   │   ├── enemies/
│   │   │   ├── entities/
│   │   │   ├── services/
│   │   │   ├── types/          # All enemy-related types
│   │   │   └── configs/
│   │   ├── waves/
│   │   │   ├── services/
│   │   │   ├── types/          # All wave-related types
│   │   │   └── configs/
│   │   ├── combat/
│   │   │   ├── entities/
│   │   │   ├── services/
│   │   │   └── types/          # All combat-related types
│   │   ├── economy/
│   │   │   ├── services/
│   │   │   └── types/          # All economy-related types
│   │   ├── grid/
│   │   │   ├── services/
│   │   │   ├── types/          # All grid-related types
│   │   │   └── configs/
│   │   ├── ui/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── types/          # All UI-related types
│   │   ├── progression/        # Epic 5 features
│   │   │   ├── services/
│   │   │   ├── types/          # All progression-related types
│   │   │   └── configs/
│   │   └── input/
│   │       ├── services/
│   │       └── types/          # All input-related types
│   ├── core/                   # Core game systems and utilities
│   │   ├── GameEngine.ts
│   │   ├── SceneManager.ts
│   │   ├── ServiceContainer.ts
│   │   └── types/
│   ├── persistence/            # Data persistence layer
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── adapters/
│   │   └── types/
│   ├── shared/                 # Shared utilities and types
│   │   ├── utils/
│   │   ├── constants/
│   │   ├── types/
│   │   └── base/
│   ├── assets/                 # Game assets (programmer art for MVP)
│   └── main.ts                 # Application entry point
├── tests/                      # Test suites
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   └── fixtures/
├── public/                     # Static public assets
├── docs/                       # Project documentation
├── scripts/                    # Build and deployment scripts
├── config/                     # Build and development configuration
├── .env.example
├── package.json
└── README.md
```
