import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SceneManager } from '../../../src/core/SceneManager';
import { SceneKeys } from '../../../src/scenes/types/SceneTypes';

describe('SceneManager', () => {
  let sceneManager: SceneManager;
  let mockGame: any;

  beforeEach(() => {
    mockGame = {
      scene: {
        getScene: vi.fn(),
        start: vi.fn(),
        stop: vi.fn()
      }
    };
    sceneManager = new SceneManager(mockGame);
  });

  it('should initialize with null current scene', () => {
    expect(sceneManager.getCurrentScene()).toBeNull();
  });

  it('should transition to valid scene', () => {
    mockGame.scene.getScene.mockReturnValue({}); // Scene exists
    
    const result = sceneManager.transitionTo(SceneKeys.MAIN_MENU);
    
    expect(result).toBe(true);
    expect(mockGame.scene.start).toHaveBeenCalledWith(SceneKeys.MAIN_MENU, undefined);
    expect(sceneManager.getCurrentScene()).toBe(SceneKeys.MAIN_MENU);
  });

  it('should not transition to invalid scene', () => {
    mockGame.scene.getScene.mockReturnValue(null); // Scene doesn't exist
    
    const result = sceneManager.transitionTo(SceneKeys.GAME);
    
    expect(result).toBe(false);
    expect(mockGame.scene.start).not.toHaveBeenCalled();
    expect(sceneManager.getCurrentScene()).toBeNull();
  });

  it('should stop current scene before starting new one', () => {
    mockGame.scene.getScene.mockReturnValue({}); // Scene exists
    
    // First transition
    sceneManager.transitionTo(SceneKeys.MAIN_MENU);
    
    // Second transition
    sceneManager.transitionTo(SceneKeys.GAME);
    
    expect(mockGame.scene.stop).toHaveBeenCalledWith(SceneKeys.MAIN_MENU);
    expect(mockGame.scene.start).toHaveBeenCalledWith(SceneKeys.GAME, undefined);
  });

  it('should emit scene transition events', () => {
    mockGame.scene.getScene.mockReturnValue({});
    const eventSpy = vi.fn();
    sceneManager.on('scene-transition', eventSpy);
    
    sceneManager.transitionTo(SceneKeys.MAIN_MENU, { test: 'data' });
    
    expect(eventSpy).toHaveBeenCalledWith({
      from: null,
      to: SceneKeys.MAIN_MENU,
      data: { test: 'data' }
    });
  });

  it('should check if scene exists', () => {
    mockGame.scene.getScene.mockReturnValue({});
    
    expect(sceneManager.hasScene(SceneKeys.MAIN_MENU)).toBe(true);
    
    mockGame.scene.getScene.mockReturnValue(null);
    expect(sceneManager.hasScene(SceneKeys.GAME)).toBe(false);
  });

  it('should pass data to scene transition', () => {
    mockGame.scene.getScene.mockReturnValue({});
    const testData = { level: 1, score: 100 };
    
    sceneManager.transitionTo(SceneKeys.GAME, testData);
    
    expect(mockGame.scene.start).toHaveBeenCalledWith(SceneKeys.GAME, testData);
  });
});