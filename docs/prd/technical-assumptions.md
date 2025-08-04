# Technical Assumptions

## Repository Structure: Monorepo
Single repository containing all game code, assets, and configuration

## Service Architecture
**Monolithic game application** built with TypeScript and Phaser 3, following SOLID principles for scalability. The architecture will use a feature-based folder structure where each game system (towers, enemies, waves, etc.) is encapsulated in its own module with dedicated type definitions.

## Testing Requirements
**No automated testing for MVP phase.** Testing will be manual playtesting during development. Test infrastructure can be added post-MVP when core mechanics are stable.

## Additional Technical Assumptions and Requests
- **Language & Framework:** TypeScript with Phaser 3 game framework
- **Code Organization:** Feature folder layout with centralized types per feature
- **Design Principles:** Strict adherence to SOLID principles for future scalability
- **Type Safety:** All features must have dedicated `types/` folders containing ALL type definitions
- **Build System:** TypeScript compiler with webpack/vite for web bundling
- **Development Environment:** VSCode with TypeScript extensions
- **Deployment:** Web-based (HTML5/WebGL) - compatible with modern browsers
- **Asset Management:** Phaser's built-in asset loader for sprites, audio, and data files
- **State Management:** Implement clean separation between game state and rendering
- **Module Pattern:** Each feature should export clear interfaces following dependency inversion
