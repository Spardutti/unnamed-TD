/**
 * Coordinate Conversion Utilities
 * Centralized functions for converting between grid coordinates and pixel coordinates
 * This eliminates hardcoded multiplications throughout the codebase
 */

import { GRID_CONFIG } from '../configs/MasterGameConfig';

// =============================================================================
// BASIC COORDINATE CONVERSIONS
// =============================================================================

/**
 * Convert grid coordinate to pixel coordinate (top-left corner)
 */
export function gridToPixel(gridCoord: number): number {
  return gridCoord * GRID_CONFIG.TILE_SIZE;
}

/**
 * Convert grid coordinate to pixel coordinate (center of tile)
 */
export function gridToPixelCentered(gridCoord: number): number {
  return gridCoord * GRID_CONFIG.TILE_SIZE + (GRID_CONFIG.TILE_SIZE / 2);
}

/**
 * Convert pixel coordinate to grid coordinate
 */
export function pixelToGrid(pixelCoord: number): number {
  return Math.floor(pixelCoord / GRID_CONFIG.TILE_SIZE);
}

// =============================================================================
// POSITION CONVERSIONS
// =============================================================================

export interface Position {
  x: number;
  y: number;
}

/**
 * Convert grid position to pixel position (top-left corner)
 */
export function gridPositionToPixel(gridPos: Position): Position {
  return {
    x: gridToPixel(gridPos.x),
    y: gridToPixel(gridPos.y)
  };
}

/**
 * Convert grid position to pixel position (center of tiles)
 */
export function gridPositionToPixelCentered(gridPos: Position): Position {
  return {
    x: gridToPixelCentered(gridPos.x),
    y: gridToPixelCentered(gridPos.y)
  };
}

/**
 * Convert pixel position to grid position
 */
export function pixelPositionToGrid(pixelPos: Position): Position {
  return {
    x: pixelToGrid(pixelPos.x),
    y: pixelToGrid(pixelPos.y)
  };
}

// =============================================================================
// DISTANCE CONVERSIONS
// =============================================================================

/**
 * Convert grid distance to pixel distance
 */
export function gridDistanceToPixels(gridDistance: number): number {
  return gridDistance * GRID_CONFIG.TILE_SIZE;
}

/**
 * Convert pixel distance to grid distance
 */
export function pixelDistanceToGrid(pixelDistance: number): number {
  return pixelDistance / GRID_CONFIG.TILE_SIZE;
}

/**
 * Calculate pixel distance between two grid positions
 */
export function calculatePixelDistanceBetweenGridPositions(pos1: Position, pos2: Position): number {
  const dx = pos1.x - pos2.x;
  const dy = pos1.y - pos2.y;
  const gridDistance = Math.sqrt(dx * dx + dy * dy);
  return gridDistanceToPixels(gridDistance);
}

// =============================================================================
// ENEMY POSITIONING UTILITIES
// =============================================================================

/**
 * Get enemy pixel position from grid position (centered in tile)
 * This is commonly used for collision detection and rendering
 */
export function getEnemyPixelPosition(gridPos: Position): Position {
  return {
    x: gridPos.x * GRID_CONFIG.TILE_SIZE + (GRID_CONFIG.TILE_SIZE / 2),
    y: gridPos.y * GRID_CONFIG.TILE_SIZE + (GRID_CONFIG.TILE_SIZE / 2)
  };
}

/**
 * Get tower pixel position from grid position (centered in tile)
 */
export function getTowerPixelPosition(gridPos: Position): Position {
  return gridPositionToPixelCentered(gridPos);
}

// =============================================================================
// VALIDATION UTILITIES
// =============================================================================

/**
 * Check if a grid position is within bounds
 */
export function isValidGridPosition(pos: Position): boolean {
  return pos.x >= 0 && 
         pos.x < GRID_CONFIG.GRID_WIDTH && 
         pos.y >= 0 && 
         pos.y < GRID_CONFIG.GRID_HEIGHT;
}

/**
 * Check if a pixel position is within the game bounds
 */
export function isValidPixelPosition(pos: Position): boolean {
  return pos.x >= 0 && 
         pos.x < GRID_CONFIG.GRID_WIDTH * GRID_CONFIG.TILE_SIZE &&
         pos.y >= 0 && 
         pos.y < GRID_CONFIG.GRID_HEIGHT * GRID_CONFIG.TILE_SIZE;
}