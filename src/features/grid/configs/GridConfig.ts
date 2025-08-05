// Re-export from master configuration to maintain backward compatibility
export { GRID_CONFIG, TILE_CONFIG } from '../../../shared/configs/MasterGameConfig';

// Re-export tile colors for backward compatibility
export const TILE_COLORS = {
  EMPTY: 0x2a2a2a,
  PATH: 0x8B4513,  
  OCCUPIED: 0xff0000,
  SPAWN: 0x00ff00,
  BASE: 0x0000ff,
  HIGHLIGHTED: 0xffff00
} as const;