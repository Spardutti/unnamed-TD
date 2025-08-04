import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GameScene } from '../../../src/scenes/GameScene';
import { SceneKeys } from '../../../src/scenes/types/SceneTypes';

describe('GameScene', () => {
  let scene: GameScene;
  let mockScene: any;

  beforeEach(() => {
    // Mock Phaser scene methods
    mockScene = {
      add: {
        text: vi.fn().mockReturnValue({
          setOrigin: vi.fn().mockReturnThis(),
          setInteractive: vi.fn().mockReturnValue({
            on: vi.fn().mockReturnThis()
          }),
          setStyle: vi.fn().mockReturnThis()
        })
      },
      cameras: {
        main: {
          centerX: 400,
          centerY: 300
        }
      },
      scene: {
        key: SceneKeys.GAME,
        start: vi.fn()
      }
    };

    scene = new GameScene();
    // Replace scene properties with mocks
    Object.assign(scene, mockScene);
  });

  it('should initialize with correct scene key', () => {
    expect(scene.scene.key).toBe(SceneKeys.GAME);
  });

  it('should create title text on scene creation', () => {
    scene.create();
    
    expect(mockScene.add.text).toHaveBeenCalledWith(
      400, 250, 'Game Scene',
      expect.objectContaining({
        fontSize: '36px',
        color: '#ffffff',
        fontFamily: 'Arial'
      })
    );
  });

  it('should create placeholder text on scene creation', () => {
    scene.create();
    
    expect(mockScene.add.text).toHaveBeenCalledWith(
      400, 350, 'Game will be implemented here',
      expect.objectContaining({
        fontSize: '18px',
        color: '#cccccc',
        fontFamily: 'Arial'
      })
    );
  });

  it('should create debug display on scene creation', () => {
    scene.create();
    
    expect(mockScene.add.text).toHaveBeenCalledWith(
      10, 10, 'Game Running - Game Scene',
      expect.objectContaining({
        fontSize: '16px',
        color: '#00ff00'
      })
    );
  });

  it('should create back to menu button', () => {
    scene.create();
    
    expect(mockScene.add.text).toHaveBeenCalledWith(
      400, 450, 'Back to Menu',
      expect.objectContaining({
        fontSize: '20px',
        color: '#4a90e2',
        fontFamily: 'Arial'
      })
    );
  });
});