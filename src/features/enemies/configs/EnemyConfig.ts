import { EnemyType, type EnemyConfiguration, type EnemyStats } from '../types/EnemyTypes';

export const ENEMY_CONFIG: EnemyConfiguration = {
  [EnemyType.GRUNT]: {
    maxHp: 20,
    speed: 50,
    armor: 0,
    goldReward: 10,
    xpReward: 5,
    damageToBase: 1
  } satisfies EnemyStats,
  [EnemyType.TANK]: {
    maxHp: 50,
    speed: 30,
    armor: 2,
    goldReward: 25,
    xpReward: 15,
    damageToBase: 2
  } satisfies EnemyStats,
  [EnemyType.RUNNER]: {
    maxHp: 15,
    speed: 80,
    armor: 0,
    goldReward: 15,
    xpReward: 8,
    damageToBase: 1
  } satisfies EnemyStats,
  [EnemyType.FLYER]: {
    maxHp: 25,
    speed: 60,
    armor: 1,
    goldReward: 20,
    xpReward: 12,
    damageToBase: 1
  } satisfies EnemyStats,
  [EnemyType.SWARM]: {
    maxHp: 8,
    speed: 45,
    armor: 0,
    goldReward: 5,
    xpReward: 3,
    damageToBase: 1
  } satisfies EnemyStats
};

export const ENEMY_CONSTANTS = {
  DEFAULT_SPAWN_DELAY: 1000,
  MOVEMENT_INTERPOLATION_DURATION: 100,
  DESPAWN_DELAY: 500,
  MAX_ENEMIES_ON_SCREEN: 50
};