import { describe, it, expect } from 'vitest';
import { EnemyType, EnemyStats, Enemy, EnemyState } from '../../../../src/features/enemies/types/EnemyTypes';

describe('EnemyTypes', () => {
  describe('EnemyType enum', () => {
    it('should have all required enemy types', () => {
      expect(EnemyType.GRUNT).toBe('grunt');
      expect(EnemyType.TANK).toBe('tank');
      expect(EnemyType.RUNNER).toBe('runner');
      expect(EnemyType.FLYER).toBe('flyer');
      expect(EnemyType.SWARM).toBe('swarm');
    });
  });

  describe('EnemyStats interface', () => {
    it('should have correct stat properties', () => {
      const stats: EnemyStats = {
        maxHp: 100,
        speed: 50,
        armor: 2,
        goldReward: 10,
        xpReward: 5,
        damageToBase: 1
      };

      expect(stats).toHaveProperty('maxHp');
      expect(stats).toHaveProperty('speed');
      expect(stats).toHaveProperty('armor');
      expect(stats).toHaveProperty('goldReward');
      expect(stats).toHaveProperty('xpReward');
      expect(stats).toHaveProperty('damageToBase');
    });
  });

  describe('Enemy interface', () => {
    it('should create enemy with all required properties', () => {
      const enemy: Enemy = {
        id: 'enemy-1',
        enemyType: EnemyType.GRUNT,
        position: { x: 0, y: 0 },
        pathIndex: 0,
        stats: {
          maxHp: 20,
          speed: 50,
          armor: 0,
          goldReward: 10,
          xpReward: 5,
          damageToBase: 1
        },
        currentHp: 20,
        statusEffects: [],
        spawnTime: Date.now()
      };

      expect(enemy.id).toBe('enemy-1');
      expect(enemy.enemyType).toBe(EnemyType.GRUNT);
      expect(enemy.position).toEqual({ x: 0, y: 0 });
      expect(enemy.pathIndex).toBe(0);
      expect(enemy.currentHp).toBe(20);
      expect(enemy.statusEffects).toEqual([]);
      expect(typeof enemy.spawnTime).toBe('number');
    });
  });

  describe('EnemyState interface', () => {
    it('should create enemy state with movement properties', () => {
      const state: EnemyState = {
        isActive: true,
        isMoving: false,
        targetWaypoint: { x: 100, y: 100 },
        movementProgress: 0.5
      };

      expect(state.isActive).toBe(true);
      expect(state.isMoving).toBe(false);
      expect(state.targetWaypoint).toEqual({ x: 100, y: 100 });
      expect(state.movementProgress).toBe(0.5);
    });
  });
});