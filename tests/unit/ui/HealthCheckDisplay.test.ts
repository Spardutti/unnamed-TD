import { describe, it, expect, beforeEach, vi } from 'vitest';
import Phaser from 'phaser';
import { HealthCheckDisplay } from '../../../src/ui/components/HealthCheckDisplay';

describe('HealthCheckDisplay', () => {
  let scene: Phaser.Scene;
  let healthCheck: HealthCheckDisplay;
  let mockText: any;
  let mockRectangle: any;

  beforeEach(() => {
    // Create mock scene
    scene = {
      add: {
        text: vi.fn().mockImplementation(() => {
          mockText = {
            setText: vi.fn(),
            setColor: vi.fn()
          };
          return mockText;
        }),
        rectangle: vi.fn().mockImplementation(() => {
          mockRectangle = {
            setOrigin: vi.fn().mockReturnThis()
          };
          return mockRectangle;
        }),
        existing: vi.fn()
      },
      time: {
        addEvent: vi.fn()
      },
      game: {
        loop: {
          actualFps: 60
        }
      }
    } as any;

    healthCheck = new HealthCheckDisplay(scene, 10, 10);
  });

  it('should create health check display components', () => {
    expect(scene.add.rectangle).toHaveBeenCalledWith(0, 0, 200, 80, 0x000000, 0.7);
    expect(scene.add.text).toHaveBeenCalledWith(10, 10, '🟢 Game Running', expect.any(Object));
    expect(scene.add.text).toHaveBeenCalledWith(10, 30, 'FPS: --', expect.any(Object));
    expect(scene.add.text).toHaveBeenCalledWith(10, 50, 'Uptime: 0s', expect.any(Object));
    expect(scene.add.existing).toHaveBeenCalledWith(healthCheck);
  });

  it('should set up periodic updates', () => {
    expect(scene.time.addEvent).toHaveBeenCalledWith({
      delay: 100,
      loop: true,
      callback: expect.any(Function)
    });
  });

  it('should update status on error', () => {
    healthCheck.updateStatus(true, 'Test error');
    
    expect(mockText.setText).toHaveBeenCalledWith('🔴 Error: Test error');
    expect(mockText.setColor).toHaveBeenCalledWith('#ff0000');
    expect(healthCheck.getErrorCount()).toBe(1);
  });

  it('should reset status when no error', () => {
    // First set an error
    healthCheck.updateStatus(true, 'Test error');
    expect(healthCheck.getErrorCount()).toBe(1);

    // Then clear it
    healthCheck.updateStatus(false);
    
    expect(mockText.setText).toHaveBeenCalledWith('🟢 Game Running');
    expect(mockText.setColor).toHaveBeenCalledWith('#00ff00');
    // Error count should remain
    expect(healthCheck.getErrorCount()).toBe(1);
  });

  it('should handle unknown errors', () => {
    healthCheck.updateStatus(true);
    
    expect(mockText.setText).toHaveBeenCalledWith('🔴 Error: Unknown');
    expect(mockText.setColor).toHaveBeenCalledWith('#ff0000');
  });

  it('should update FPS display with color coding', () => {
    const updateCallback = (scene.time.addEvent as any).mock.calls[0][0].callback;
    
    // Good FPS (green)
    scene.game.loop.actualFps = 60;
    updateCallback();
    expect(mockText.setText).toHaveBeenCalledWith('FPS: 60');
    expect(mockText.setColor).toHaveBeenCalledWith('#00ff00');

    // Medium FPS (yellow)
    scene.game.loop.actualFps = 45;
    updateCallback();
    expect(mockText.setText).toHaveBeenCalledWith('FPS: 45');
    expect(mockText.setColor).toHaveBeenCalledWith('#ffff00');

    // Low FPS (red)
    scene.game.loop.actualFps = 20;
    updateCallback();
    expect(mockText.setText).toHaveBeenCalledWith('FPS: 20');
    expect(mockText.setColor).toHaveBeenCalledWith('#ff0000');
  });

  it('should update uptime display', () => {
    const updateCallback = (scene.time.addEvent as any).mock.calls[0][0].callback;
    
    // Mock time progression
    const originalNow = Date.now;
    let currentTime = 1000000;
    Date.now = vi.fn(() => currentTime);

    // Initial state
    healthCheck = new HealthCheckDisplay(scene, 10, 10);
    
    // Progress time by 5 seconds
    currentTime += 5000;
    updateCallback();
    
    // Should show 5 seconds uptime
    expect(mockText.setText).toHaveBeenCalledWith('Uptime: 5s');

    // Restore Date.now
    Date.now = originalNow;
  });
});