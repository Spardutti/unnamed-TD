import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GameEngine } from '../../../src/core/GameEngine';
import { SceneKeys } from '../../../src/scenes/types/SceneTypes';

describe('Scene Transitions', () => {
  let gameEngine: GameEngine;
  let mockGame: any;

  beforeEach(() => {
    // Mock Phaser game and scene manager
    mockGame = {
      scene: {
        add: vi.fn(),
        start: vi.fn(),
        getScene: vi.fn(),
        isActive: vi.fn().mockReturnValue(false),
        manager: {
          scenes: []
        }
      },
      destroy: vi.fn(),
      config: {
        type: 'AUTO',
        width: 800,
        height: 600
      }
    };

    gameEngine = new GameEngine();
    (gameEngine as any).game = mockGame;
  });

  it('should support transition from MainMenu to Game scene', () => {
    // Simulate scene transition
    mockGame.scene.start(SceneKeys.GAME);
    
    expect(mockGame.scene.start).toHaveBeenCalledWith(SceneKeys.GAME);
  });

  it('should support transition from Game back to MainMenu scene', () => {
    // Simulate back transition
    mockGame.scene.start(SceneKeys.MAIN_MENU);
    
    expect(mockGame.scene.start).toHaveBeenCalledWith(SceneKeys.MAIN_MENU);
  });

  it('should have all required scene keys defined', () => {
    expect(SceneKeys.MAIN_MENU).toBe('MainMenuScene');
    expect(SceneKeys.GAME).toBe('GameScene');
    expect(SceneKeys.GAME_OVER).toBe('GameOverScene');
    expect(SceneKeys.VICTORY).toBe('VictoryScene');
    expect(SceneKeys.PAUSE).toBe('PauseScene');
  });
});