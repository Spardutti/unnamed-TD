import { EnemyType, type EnemyConfiguration, type EnemyStats } from '../types/EnemyTypes';
import { GAME_TIMINGS } from '../../../shared/configs/TimingConfig';

export const ENEMY_CONFIG: EnemyConfiguration = {
  [EnemyType.GRUNT]: {
    maxHp: 20,
    speed: 4,
    armor: 0,
    goldReward: 10,
    xpReward: 5,
    damageToBase: 1
  } satisfies EnemyStats,
  [EnemyType.TANK]: {
    maxHp: 50,
    speed: 2,
    armor: 2,
    goldReward: 25,
    xpReward: 15,
    damageToBase: 2
  } satisfies EnemyStats,
  [EnemyType.RUNNER]: {
    maxHp: 15,
    speed: 8,
    armor: 0,
    goldReward: 15,
    xpReward: 8,
    damageToBase: 1
  } satisfies EnemyStats,
  [EnemyType.FLYER]: {
    maxHp: 25,
    speed: 6,
    armor: 1,
    goldReward: 20,
    xpReward: 12,
    damageToBase: 1
  } satisfies EnemyStats,
  [EnemyType.SWARM]: {
    maxHp: 8,
    speed: 5,
    armor: 0,
    goldReward: 5,
    xpReward: 3,
    damageToBase: 1
  } satisfies EnemyStats
};

export const ENEMY_CONSTANTS = {
  DEFAULT_SPAWN_DELAY: GAME_TIMINGS.ENEMIES.DEFAULT_SPAWN_DELAY,
  MOVEMENT_INTERPOLATION_DURATION: GAME_TIMINGS.ENEMIES.MOVEMENT_UPDATE_INTERVAL,
  DESPAWN_DELAY: GAME_TIMINGS.ENEMIES.DESPAWN_DELAY,
  MAX_ENEMIES_ON_SCREEN: 50
};