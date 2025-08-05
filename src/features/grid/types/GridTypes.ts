export interface GridPosition {
  x: number;
  y: number;
  tileType: TileType;
}

export interface Position {
  x: number;
  y: number;
}

export enum TileType {
  EMPTY = 'empty',
  PATH = 'path',
  OCCUPIED = 'occupied',
  SPAWN = 'spawn',
  BASE = 'base'
}

export interface Grid {
  width: number;
  height: number;
  tiles: GridTile[][];
}

export interface GridTile {
  position: Position;
  tileType: TileType;
  isHighlighted: boolean;
}

export interface GridState {
  grid: Grid;
  initialized: boolean;
  pathWaypoints: Position[];
}