import Phaser from 'phaser';
import { GameScene } from '../scenes/GameScene';
import { MainMenuScene } from '../scenes/MainMenuScene';
import { SceneManager } from './SceneManager';
import { ServiceContainer } from './ServiceContainer';
import { ErrorHandler } from './ErrorHandler';
import type { GameConfig } from './types/CoreTypes';

/**
 * Core Phaser 3 game engine for Tower Defense
 */
export class GameEngine {
  public readonly game: Phaser.Game;
  public readonly sceneManager: SceneManager;
  public readonly serviceContainer: ServiceContainer;
  public readonly errorHandler: ErrorHandler;

  constructor(config: GameConfig = { width: 1024, height: 768, debug: false }) {
    // Initialize error handler first
    this.errorHandler = ErrorHandler.getInstance();
    
    // Initialize service container
    this.serviceContainer = new ServiceContainer();

    // Configure Phaser game
    const phaserConfig: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: config.width,
      height: config.height,
      backgroundColor: '#2c3e50',
      scene: [MainMenuScene, GameScene],
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0, x: 0 },
          debug: config.debug
        }
      },
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    };

    // Create Phaser game instance
    try {
      this.game = new Phaser.Game(phaserConfig);
    } catch (error) {
      this.errorHandler.logError('Failed to create Phaser game instance', 'GameEngine', error as Error);
      throw error;
    }

    // Initialize scene manager
    this.sceneManager = new SceneManager(this.game);

    // Register core services
    this.registerCoreServices();

    console.log('GameEngine initialized successfully');
  }

  /**
   * Register core services in the container
   */
  private registerCoreServices(): void {
    this.serviceContainer.register('SceneManager', () => this.sceneManager);
    this.serviceContainer.register('GameEngine', () => this);
    this.serviceContainer.register('ErrorHandler', () => this.errorHandler);
  }

  /**
   * Destroy the game engine
   */
  public destroy(): void {
    this.sceneManager.removeAllListeners();
    this.serviceContainer.clear();
    this.game.destroy(true);
  }

  /**
   * Get service from container
   */
  public getService<T>(serviceId: string): T {
    return this.serviceContainer.get<T>(serviceId);
  }
}