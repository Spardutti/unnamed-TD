import { describe, it, expect } from 'vitest';
import { 
  TOWER_CONFIGS, 
  TOWER_CONSTANTS, 
  getTowerConfig, 
  getTowerStats 
} from '../../../../src/features/towers/configs/TowerConfig';
import { TowerType } from '../../../../src/features/towers/types/TowerTypes';

describe('TowerConfig', () => {
  describe('TOWER_CONFIGS', () => {
    it('should contain configuration for all tower types', () => {
      expect(TOWER_CONFIGS[TowerType.BASIC]).toBeDefined();
      expect(TOWER_CONFIGS[TowerType.CANNON]).toBeDefined();
      expect(TOWER_CONFIGS[TowerType.MAGIC]).toBeDefined();
      expect(TOWER_CONFIGS[TowerType.ANTI_AIR]).toBeDefined();
    });

    it('should have valid basic tower configuration', () => {
      const basicConfig = TOWER_CONFIGS[TowerType.BASIC];
      expect(basicConfig.towerType).toBe(TowerType.BASIC);
      expect(basicConfig.displayName).toBe('Basic Tower');
      expect(basicConfig.stats.damage).toBe(10);
      expect(basicConfig.stats.range).toBe(80);
      expect(basicConfig.stats.attackSpeed).toBe(1.0);
      expect(basicConfig.stats.cost).toBe(50);
      expect(basicConfig.stats.sellValue).toBe(25);
    });

    it('should have valid stats for all tower types', () => {
      Object.values(TOWER_CONFIGS).forEach(config => {
        expect(config.stats.damage).toBeGreaterThan(0);
        expect(config.stats.range).toBeGreaterThan(0);
        expect(config.stats.attackSpeed).toBeGreaterThan(0);
        expect(config.stats.cost).toBeGreaterThan(0);
        expect(config.stats.sellValue).toBeGreaterThan(0);
        expect(config.stats.sellValue).toBeLessThan(config.stats.cost);
      });
    });
  });

  describe('TOWER_CONSTANTS', () => {
    it('should have required constants defined', () => {
      expect(TOWER_CONSTANTS.GRID_TILE_SIZE).toBe(32);
      expect(TOWER_CONSTANTS.DEFAULT_LEVEL).toBe(1);
      expect(TOWER_CONSTANTS.RANGE_INDICATOR_COLOR).toBe(0x00ff00);
      expect(TOWER_CONSTANTS.INVALID_PLACEMENT_COLOR).toBe(0xff0000);
      expect(TOWER_CONSTANTS.RANGE_INDICATOR_ALPHA).toBe(0.3);
    });
  });

  describe('getTowerConfig', () => {
    it('should return correct configuration for each tower type', () => {
      const basicConfig = getTowerConfig(TowerType.BASIC);
      expect(basicConfig).toEqual(TOWER_CONFIGS[TowerType.BASIC]);

      const cannonConfig = getTowerConfig(TowerType.CANNON);
      expect(cannonConfig).toEqual(TOWER_CONFIGS[TowerType.CANNON]);
    });
  });

  describe('getTowerStats', () => {
    it('should return correct stats for each tower type', () => {
      const basicStats = getTowerStats(TowerType.BASIC);
      expect(basicStats).toEqual(TOWER_CONFIGS[TowerType.BASIC].stats);

      const magicStats = getTowerStats(TowerType.MAGIC);
      expect(magicStats).toEqual(TOWER_CONFIGS[TowerType.MAGIC].stats);
    });
  });
});