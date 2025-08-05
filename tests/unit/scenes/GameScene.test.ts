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
        }),
        rectangle: vi.fn().mockReturnValue({
          setOrigin: vi.fn().mockReturnThis()
        }),
        existing: vi.fn()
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
      },
      time: {
        addEvent: vi.fn()
      },
      game: {
        loop: {
          actualFps: 60
        }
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

  it('should create health check display on scene creation', () => {
    scene.create();
    
    // Should create background rectangle for health check
    expect(mockScene.add.rectangle).toHaveBeenCalledWith(
      0, 0, 200, 80, 0x000000, 0.7
    );
    
    // Should create status text
    expect(mockScene.add.text).toHaveBeenCalledWith(
      10, 10, '🟢 Game Running',
      expect.objectContaining({
        fontSize: '14px',
        color: '#00ff00'
      })
    );
    
    // Should add existing health check
    expect(mockScene.add.existing).toHaveBeenCalled();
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