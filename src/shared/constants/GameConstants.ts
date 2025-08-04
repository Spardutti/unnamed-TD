/**
 * Global game constants
 */

export const GAME_CONFIG = {
  WIDTH: 1024,
  HEIGHT: 768,
  FPS_TARGET: 60
} as const;

export const GRID_CONFIG = {
  TILE_SIZE: 32,
  GRID_WIDTH: 20,
  GRID_HEIGHT: 15
} as const;

export const DEBUG_CONFIG = {
  SHOW_DEBUG_INFO: true,
  LOG_LEVEL: 'info'
} as const;