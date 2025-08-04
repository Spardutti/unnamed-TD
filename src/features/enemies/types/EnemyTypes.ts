/**
 * Enemy-related types (placeholder for future Epic stories)
 */

export enum EnemyType {
  GRUNT = 'grunt'
  // More types will be added in Epic 4
}

export interface EnemyStats {
  maxHp: number;
  speed: number;
  armor: number;
  goldReward: number;
}