# Tech Stack

## Technology Stack Table

| Category | Technology | Version | Purpose | Rationale |
|----------|------------|---------|---------|-----------|
| Frontend Language | TypeScript | 5.8.3 | Type-safe game development | Already configured; provides excellent IntelliSense for Phaser APIs and prevents runtime errors in complex game logic |
| Frontend Framework | Phaser 3 | 3.90.0 | HTML5 game engine | Already selected; mature ecosystem, excellent TypeScript support, perfect for 2D tower defense mechanics |
| UI Component Library | Native Phaser UI | 3.90.0 | Game UI elements | Built-in UI system avoids external dependencies; consistent with game rendering pipeline |
| State Management | Custom Event System | - | Game state coordination | Phaser's event system + custom GameState class provides lightweight, game-optimized state management |
| Backend Language | TypeScript | 5.8.3 | Configuration and types | Shared language reduces context switching; enables type sharing between game logic and data structures |
| Backend Framework | N/A (Monolithic) | - | No separate backend | Game logic runs client-side per PRD requirements; future API needs handled via Vercel functions |
| API Style | N/A (Local) | - | No external APIs initially | MVP uses local storage; architecture supports future REST APIs for leaderboards/cloud saves |
| Database | LocalStorage | Browser Native | Game state persistence | Sufficient for MVP progression; structured for easy migration to cloud storage in Epic 5+ |
| Cache | Browser Cache | Browser Native | Asset and state caching | Leverages browser caching for Phaser assets; Vite handles build-time optimizations |
| File Storage | Static Assets | Vite Bundle | Game assets and configs | Vite's asset pipeline handles optimization; supports future CDN migration |
| Authentication | N/A | - | No auth required for MVP | Local game only; prepared for future OAuth integration for cloud features |
| Frontend Testing | Vitest | Latest | Unit testing for game logic | Fast, TypeScript-native, works well with Vite; perfect for testing game systems |
| Backend Testing | Vitest | Latest | Configuration/utility testing | Same tool for consistency; minimal backend testing needed for MVP |
| E2E Testing | Playwright | Latest | Full game flow testing | Essential for testing complete tower defense gameplay loops |
| Build Tool | Vite | 7.0.4 | Development and production builds | Already configured; excellent TypeScript/game development experience |
| Bundler | Rollup (via Vite) | Via Vite | Production optimization | Integrated with Vite; produces optimized game bundles |
| IaC Tool | N/A | - | Static deployment | Simple static hosting; no infrastructure complexity needed |
| CI/CD | GitHub Actions | - | Automated testing and deployment | Free for public repos; integrates well with Vercel deployment |
| Monitoring | Vercel Analytics | - | Basic usage tracking | Simple integration; sufficient for MVP performance monitoring |
| Logging | Console + Local Storage | Browser Native | Debug and error tracking | Lightweight logging for development; expandable to external services later |
| CSS Framework | Custom CSS | - | Game-specific styling | Minimal CSS needed; Phaser handles most visual rendering |
