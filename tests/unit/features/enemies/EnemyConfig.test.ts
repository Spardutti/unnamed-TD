import { describe, it, expect } from 'vitest';
import { ENEMY_CONFIG, ENEMY_CONSTANTS } from '../../../../src/features/enemies/configs/EnemyConfig';
import { EnemyType } from '../../../../src/features/enemies/types/EnemyTypes';

describe('EnemyConfig', () => {
  describe('ENEMY_CONFIG', () => {
    it('should have configuration for all enemy types', () => {
      expect(ENEMY_CONFIG[EnemyType.GRUNT]).toBeDefined();
      expect(ENEMY_CONFIG[EnemyType.TANK]).toBeDefined();
      expect(ENEMY_CONFIG[EnemyType.RUNNER]).toBeDefined();
      expect(ENEMY_CONFIG[EnemyType.FLYER]).toBeDefined();
      expect(ENEMY_CONFIG[EnemyType.SWARM]).toBeDefined();
    });

    it('should have correct grunt stats', () => {
      const gruntStats = ENEMY_CONFIG[EnemyType.GRUNT];
      expect(gruntStats.maxHp).toBe(20);
      expect(gruntStats.speed).toBe(50);
      expect(gruntStats.armor).toBe(0);
      expect(gruntStats.goldReward).toBe(10);
      expect(gruntStats.xpReward).toBe(5);
      expect(gruntStats.damageToBase).toBe(1);
    });

    it('should have tank with higher HP and armor than grunt', () => {
      const gruntStats = ENEMY_CONFIG[EnemyType.GRUNT];
      const tankStats = ENEMY_CONFIG[EnemyType.TANK];
      
      expect(tankStats.maxHp).toBeGreaterThan(gruntStats.maxHp);
      expect(tankStats.armor).toBeGreaterThan(gruntStats.armor);
      expect(tankStats.goldReward).toBeGreaterThan(gruntStats.goldReward);
    });

    it('should have runner with higher speed than grunt', () => {
      const gruntStats = ENEMY_CONFIG[EnemyType.GRUNT];
      const runnerStats = ENEMY_CONFIG[EnemyType.RUNNER];
      
      expect(runnerStats.speed).toBeGreaterThan(gruntStats.speed);
      expect(runnerStats.maxHp).toBeLessThan(gruntStats.maxHp);
    });

    it('should have swarm with lowest HP', () => {
      const allStats = Object.values(ENEMY_CONFIG);
      const swarmStats = ENEMY_CONFIG[EnemyType.SWARM];
      const minHp = Math.min(...allStats.map(stats => stats.maxHp));
      
      expect(swarmStats.maxHp).toBe(minHp);
    });
  });

  describe('ENEMY_CONSTANTS', () => {
    it('should have all required constants', () => {
      expect(ENEMY_CONSTANTS.DEFAULT_SPAWN_DELAY).toBe(1000);
      expect(ENEMY_CONSTANTS.MOVEMENT_INTERPOLATION_DURATION).toBe(100);
      expect(ENEMY_CONSTANTS.DESPAWN_DELAY).toBe(500);
      expect(ENEMY_CONSTANTS.MAX_ENEMIES_ON_SCREEN).toBe(50);
    });

    it('should have positive values for all constants', () => {
      Object.values(ENEMY_CONSTANTS).forEach(value => {
        expect(value).toBeGreaterThan(0);
      });
    });
  });
});