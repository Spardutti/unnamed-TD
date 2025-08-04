import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { GameEngine } from '../../../src/core/GameEngine';

describe('GameEngine', () => {
  let gameEngine: GameEngine;

  beforeEach(() => {
    // Mock DOM for Phaser
    Object.defineProperty(window, 'document', {
      value: {
        createElement: vi.fn(() => ({
          style: {},
          appendChild: vi.fn(),
          removeChild: vi.fn()
        })),
        body: {
          appendChild: vi.fn(),
          removeChild: vi.fn()
        }
      }
    });
  });

  afterEach(() => {
    if (gameEngine) {
      gameEngine.destroy();
    }
  });

  it('should initialize Phaser game instance with default config', () => {
    gameEngine = new GameEngine();
    
    expect(gameEngine.game).toBeDefined();
    expect(gameEngine.game.config.width).toBe(1024);
    expect(gameEngine.game.config.height).toBe(768);
    expect((gameEngine.game.config as any).type).toBe(0); // Phaser.AUTO
  });

  it('should initialize with custom config', () => {
    const customConfig = { width: 800, height: 600, debug: true };
    gameEngine = new GameEngine(customConfig);
    
    expect(gameEngine.game.config.width).toBe(800);
    expect(gameEngine.game.config.height).toBe(600);
  });

  it('should initialize scene manager', () => {
    gameEngine = new GameEngine();
    
    expect(gameEngine.sceneManager).toBeDefined();
  });

  it('should initialize service container', () => {
    gameEngine = new GameEngine();
    
    expect(gameEngine.serviceContainer).toBeDefined();
    expect(gameEngine.serviceContainer.has('SceneManager')).toBe(true);
    expect(gameEngine.serviceContainer.has('GameEngine')).toBe(true);
  });

  it('should get services from container', () => {
    gameEngine = new GameEngine();
    
    const sceneManager = gameEngine.getService('SceneManager');
    expect(sceneManager).toBe(gameEngine.sceneManager);
    
    const gameEngineService = gameEngine.getService('GameEngine');
    expect(gameEngineService).toBe(gameEngine);
  });

  it('should destroy cleanly', () => {
    gameEngine = new GameEngine();
    const destroySpy = vi.spyOn(gameEngine.game, 'destroy');
    
    gameEngine.destroy();
    
    expect(destroySpy).toHaveBeenCalledWith(true);
  });
});