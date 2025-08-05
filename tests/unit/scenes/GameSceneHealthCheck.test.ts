import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GameScene } from '../../../src/scenes/GameScene';
import { SceneKeys } from '../../../src/scenes/types/SceneTypes';
import { ErrorHandler } from '../../../src/core/ErrorHandler';

describe('GameScene Health Check Integration', () => {
  let scene: GameScene;
  let mockScene: any;
  let mockHealthCheck: any;

  beforeEach(() => {
    // Clear ErrorHandler instance
    (ErrorHandler as any).instance = undefined;

    mockHealthCheck = {
      updateStatus: vi.fn()
    };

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

  it('should create health check display on scene creation', () => {
    scene.create();
    
    // Should create background rectangle for health check
    expect(mockScene.add.rectangle).toHaveBeenCalled();
    
    // Should add the health check to the scene
    expect(mockScene.add.existing).toHaveBeenCalled();
  });

  it('should subscribe to error events and update health check', () => {
    scene.create();
    
    // Get the health check instance
    const healthCheck = (scene as any).healthCheck;
    
    // Trigger an error through ErrorHandler
    const errorHandler = ErrorHandler.getInstance();
    errorHandler.logError('Test error', 'TestContext');

    // Find the status text mock (first text created by HealthCheckDisplay)
    const statusTextMock = mockScene.add.text.mock.results[0]?.value;
    
    // Should update the status text
    expect(statusTextMock.setText).toHaveBeenCalledWith('🔴 Error: Test error');
    expect(statusTextMock.setColor).toHaveBeenCalledWith('#ff0000');
  });

  it('should unsubscribe from error events on shutdown', () => {
    scene.create();
    
    // Shutdown the scene
    scene.shutdown();

    // Get fresh mocks
    mockScene.add.text.mockClear();
    
    // Trigger an error - should not affect anything since we're unsubscribed
    const errorHandler = ErrorHandler.getInstance();
    errorHandler.logError('Test error after shutdown');
    
    // No new text updates should occur
    expect(mockScene.add.text).not.toHaveBeenCalled();
  });

  it('should handle multiple errors', () => {
    scene.create();
    
    const errorHandler = ErrorHandler.getInstance();
    const statusTextMock = mockScene.add.text.mock.results[0]?.value;
    
    // First error
    errorHandler.logError('Error 1', 'Context1');
    expect(statusTextMock.setText).toHaveBeenCalledWith('🔴 Error: Error 1');
    
    // Second error
    errorHandler.logError('Error 2', 'Context2');
    expect(statusTextMock.setText).toHaveBeenCalledWith('🔴 Error: Error 2');
  });

  it('should track error count in health check', () => {
    scene.create();
    
    const healthCheck = (scene as any).healthCheck;
    expect(healthCheck.getErrorCount()).toBe(0);
    
    // Trigger errors
    const errorHandler = ErrorHandler.getInstance();
    errorHandler.logError('Error 1');
    errorHandler.logError('Error 2');
    
    // Error count should increase
    expect(healthCheck.getErrorCount()).toBe(2);
  });
});