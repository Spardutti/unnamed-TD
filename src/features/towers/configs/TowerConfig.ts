/**
 * Tower configuration and statistics
 */

import { TowerType } from '../types/TowerTypes';
import type { TowerConfig, TowerStats } from '../types/TowerTypes';

export const TOWER_CONFIGS: Record<TowerType, TowerConfig> = {
  [TowerType.BASIC]: {
    towerType: TowerType.BASIC,
    displayName: 'Basic Tower',
    stats: {
      damage: 10,
      range: 80, // pixels
      attackSpeed: 1.0, // attacks per second
      cost: 50,
      sellValue: 25
    }
  },
  [TowerType.CANNON]: {
    towerType: TowerType.CANNON,
    displayName: 'Cannon Tower',
    stats: {
      damage: 25,
      range: 100,
      attackSpeed: 0.5,
      cost: 150,
      sellValue: 75
    }
  },
  [TowerType.MAGIC]: {
    towerType: TowerType.MAGIC,
    displayName: 'Magic Tower',
    stats: {
      damage: 15,
      range: 120,
      attackSpeed: 1.5,
      cost: 200,
      sellValue: 100
    }
  },
  [TowerType.ANTI_AIR]: {
    towerType: TowerType.ANTI_AIR,
    displayName: 'Anti-Air Tower',
    stats: {
      damage: 20,
      range: 150,
      attackSpeed: 2.0,
      cost: 175,
      sellValue: 87
    }
  }
};

export const TOWER_CONSTANTS = {
  GRID_TILE_SIZE: 32, // pixels
  DEFAULT_LEVEL: 1,
  RANGE_INDICATOR_COLOR: 0x00ff00, // green
  INVALID_PLACEMENT_COLOR: 0xff0000, // red
  RANGE_INDICATOR_ALPHA: 0.3
} as const;

export function getTowerConfig(towerType: TowerType): TowerConfig {
  return TOWER_CONFIGS[towerType];
}

export function getTowerStats(towerType: TowerType): TowerStats {
  return TOWER_CONFIGS[towerType].stats;
}