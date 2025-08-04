import { GameEngine } from './core/GameEngine';
import { DEBUG_CONFIG, GAME_CONFIG } from './shared/constants/GameConstants';
import type { LogLevel } from './shared/types/SharedTypes';
import { Logger } from './shared/utils/Logger';

/**
 * Application entry point
 */

// Set up logging
Logger.setLevel(DEBUG_CONFIG.LOG_LEVEL as LogLevel);

// Initialize game engine
let gameEngine: GameEngine;

function startGame(): void {
  try {
    Logger.info('Starting Tower Defense Game...');
    
    gameEngine = new GameEngine({
      width: GAME_CONFIG.WIDTH,
      height: GAME_CONFIG.HEIGHT,
      debug: DEBUG_CONFIG.SHOW_DEBUG_INFO
    });

    Logger.info('Game initialized successfully');
  } catch (error) {
    Logger.error('Failed to initialize game:', error);
  }
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
  if (gameEngine) {
    if (document.hidden) {
      Logger.debug('Game paused (tab hidden)');
      // Pause all active scenes
      gameEngine.game.scene.getScenes(true).forEach(scene => scene.scene.pause());
    } else {
      Logger.debug('Game resumed (tab visible)');
      // Resume all paused scenes
      gameEngine.game.scene.getScenes(false).forEach(scene => scene.scene.resume());
    }
  }
});

// Handle page unload
window.addEventListener('beforeunload', () => {
  if (gameEngine) {
    Logger.info('Destroying game engine');
    gameEngine.destroy();
  }
});

// Start the game when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startGame);
} else {
  startGame();
}