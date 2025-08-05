import { describe, it, expect } from 'vitest';
import { TowerType } from '../../../../src/features/towers/types/TowerTypes';
import type { 
  Tower, 
  TowerStats, 
  TowerState, 
  PlacementValidationResult 
} from '../../../../src/features/towers/types/TowerTypes';

describe('TowerTypes', () => {
  describe('TowerType enum', () => {
    it('should have all expected tower types', () => {
      expect(TowerType.BASIC).toBe('basic');
      expect(TowerType.CANNON).toBe('cannon');
      expect(TowerType.MAGIC).toBe('magic');
      expect(TowerType.ANTI_AIR).toBe('anti_air');
    });

    it('should have string values for serialization', () => {
      Object.values(TowerType).forEach(value => {
        expect(typeof value).toBe('string');
      });
    });
  });

  describe('Type structure validation', () => {
    it('should accept valid Tower interface', () => {
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: {
          damage: 10,
          range: 80,
          attackSpeed: 1.0,
          cost: 50,
          sellValue: 25
        },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      expect(tower.id).toBe('tower-1');
      expect(tower.towerType).toBe(TowerType.BASIC);
      expect(tower.stats.damage).toBe(10);
    });

    it('should accept valid TowerStats interface', () => {
      const stats: TowerStats = {
        damage: 15,
        range: 100,
        attackSpeed: 1.5,
        cost: 75,
        sellValue: 37
      };

      expect(stats.damage).toBe(15);
      expect(stats.attackSpeed).toBe(1.5);
    });

    it('should accept valid TowerState interface', () => {
      const state: TowerState = {
        isPlacementMode: false,
        selectedTowerType: null,
        hoveredPosition: null,
        placedTowers: new Map()
      };

      expect(state.isPlacementMode).toBe(false);
      expect(state.placedTowers).toBeInstanceOf(Map);
    });

    it('should accept valid PlacementValidationResult interface', () => {
      const validResult: PlacementValidationResult = {
        isValid: true
      };

      const invalidResult: PlacementValidationResult = {
        isValid: false,
        reason: 'Position is on path'
      };

      expect(validResult.isValid).toBe(true);
      expect(invalidResult.isValid).toBe(false);
      expect(invalidResult.reason).toBe('Position is on path');
    });
  });
});