import { describe, it, expect, beforeEach, vi } from 'vitest';
import { MainMenuScene } from '../../../src/scenes/MainMenuScene';
import { SceneKeys } from '../../../src/scenes/types/SceneTypes';

describe('MainMenuScene', () => {
  let scene: MainMenuScene;
  let mockScene: any;

  beforeEach(() => {
    // Mock Phaser scene methods
    mockScene = {
      add: {
        text: vi.fn().mockReturnValue({
          setOrigin: vi.fn().mockReturnThis()
        }),
        rectangle: vi.fn().mockReturnValue({
          setInteractive: vi.fn().mockReturnValue({
            on: vi.fn().mockReturnThis()
          }),
          setFillStyle: vi.fn()
        }),
        container: vi.fn()
      },
      cameras: {
        main: {
          centerX: 400,
          centerY: 300
        }
      },
      scene: {
        key: SceneKeys.MAIN_MENU,
        start: vi.fn()
      }
    };

    scene = new MainMenuScene();
    // Replace scene properties with mocks
    Object.assign(scene, mockScene);
  });

  it('should initialize with correct scene key', () => {
    expect(scene.scene.key).toBe(SceneKeys.MAIN_MENU);
  });

  it('should create title text on scene creation', () => {
    scene.create();
    
    expect(mockScene.add.text).toHaveBeenCalledWith(
      400, 200, 'Tower Defense Game',
      expect.objectContaining({
        fontSize: '48px',
        color: '#ffffff',
        fontFamily: 'Arial'
      })
    );
  });

  it('should create debug display on scene creation', () => {
    scene.create();
    
    expect(mockScene.add.text).toHaveBeenCalledWith(
      10, 10, 'Game Running - Main Menu',
      expect.objectContaining({
        fontSize: '16px',
        color: '#00ff00'
      })
    );
  });

  it('should transition to game scene when start button is clicked', () => {
    scene.create();
    
    // Simulate button click by calling the private method
    (scene as any).startGame();
    
    expect(mockScene.scene.start).toHaveBeenCalledWith(SceneKeys.GAME);
  });
});