/**
 * Tower configuration and statistics
 */

import type { TowerConfig, TowerStats } from '../types/TowerTypes';
import { TowerType } from '../types/TowerTypes';
import { GRID_CONFIG } from '../../../shared/configs/MasterGameConfig';
import { COLORS, VISUAL_PROPS } from '../../../shared/configs/VisualConfig';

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
  GRID_TILE_SIZE: GRID_CONFIG.TILE_SIZE, // Use centralized tile size
  DEFAULT_LEVEL: 1,
  RANGE_INDICATOR_COLOR: COLORS.TOWERS.RANGE_INDICATOR,
  INVALID_PLACEMENT_COLOR: COLORS.TOWERS.INVALID_PLACEMENT,
  RANGE_INDICATOR_ALPHA: VISUAL_PROPS.ALPHA.SUBTLE
} as const;

export function getTowerConfig(towerType: TowerType): TowerConfig {
  return TOWER_CONFIGS[towerType];
}

export function getTowerStats(towerType: TowerType): TowerStats {
  return TOWER_CONFIGS[towerType].stats;
}