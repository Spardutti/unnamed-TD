/**
 * Master Game Configuration - Single source of truth for all game settings
 * This replaces duplicate constants and provides centralized configuration management
 */

// =============================================================================
// CORE GAME SETTINGS
// =============================================================================

export const GAME_CONFIG = {
  WIDTH: 1024,
  HEIGHT: 768,
  FPS_TARGET: 60
} as const;

// =============================================================================
// GRID SYSTEM CONFIGURATION
// =============================================================================

export const GRID_CONFIG = {
  // Grid dimensions
  GRID_WIDTH: 20,
  GRID_HEIGHT: 15,
  TILE_SIZE: 32, // pixels - MASTER SOURCE OF TRUTH
  
  // Visual properties
  GRID_LINE_WIDTH: 1,
  GRID_LINE_COLOR: 0x444444,
  GRID_LINE_ALPHA: 0.8
} as const;

// =============================================================================
// COORDINATE CONVERSION UTILITIES
// =============================================================================

export const COORDINATE_UTILS = {
  // Grid to pixel conversions
  gridToPixel: (gridCoord: number): number => gridCoord * GRID_CONFIG.TILE_SIZE,
  gridToPixelCentered: (gridCoord: number): number => gridCoord * GRID_CONFIG.TILE_SIZE + (GRID_CONFIG.TILE_SIZE / 2),
  
  // Pixel to grid conversions  
  pixelToGrid: (pixelCoord: number): number => Math.floor(pixelCoord / GRID_CONFIG.TILE_SIZE),
  
  // Distance calculations
  gridDistanceToPixels: (gridDistance: number): number => gridDistance * GRID_CONFIG.TILE_SIZE,
  pixelDistanceToGrid: (pixelDistance: number): number => pixelDistance / GRID_CONFIG.TILE_SIZE
} as const;

// =============================================================================
// TILE CONFIGURATION
// =============================================================================

export const TILE_CONFIG = {
  COLORS: {
    EMPTY: 0x2a2a2a,
    PATH: 0x8B4513,
    OCCUPIED: 0xff0000,
    SPAWN: 0x00ff00,
    BASE: 0x0000ff,
    HIGHLIGHTED: 0xffff00
  },
  ALPHA: {
    NORMAL: 0.3,
    HIGHLIGHTED: 0.6,
    PATH: 0.7
  }
} as const;

// =============================================================================
// DEBUG CONFIGURATION
// =============================================================================

export const DEBUG_CONFIG = {
  SHOW_DEBUG_INFO: true,
  LOG_LEVEL: 'info',
  DEFAULT_LOG_COOLDOWN: 1000, // ms
  RATE_LIMIT_INTERVALS: {
    TARGETING: 2000,
    COOLDOWN: 1000,
    ATTACK: 1000,
    PROJECTILE: 500
  }
} as const;