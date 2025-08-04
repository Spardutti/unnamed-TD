/**
 * Grid-related types (placeholder for future Epic stories)
 */

export interface GridPosition {
  x: number;
  y: number;
}

export enum TileType {
  EMPTY = 'empty',
  PATH = 'path',
  OCCUPIED = 'occupied'
}