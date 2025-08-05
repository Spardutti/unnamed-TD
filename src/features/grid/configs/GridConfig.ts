export const GRID_CONFIG = {
  GRID_WIDTH: 20,
  GRID_HEIGHT: 15,
  TILE_SIZE: 32,
  GRID_LINE_WIDTH: 1,
  GRID_LINE_COLOR: 0x444444,
  GRID_LINE_ALPHA: 0.8
} as const;

export const TILE_COLORS = {
  EMPTY: 0x2a2a2a,
  PATH: 0x8B4513,
  OCCUPIED: 0xff0000,
  SPAWN: 0x00ff00,
  BASE: 0x0000ff,
  HIGHLIGHTED: 0xffff00
} as const;

export const TILE_CONFIG = {
  ALPHA: {
    NORMAL: 0.3,
    HIGHLIGHTED: 0.6,
    PATH: 0.7
  }
} as const;