/**
 * Tower-related types (placeholder for future Epic stories)
 */

export enum TowerType {
  BASIC = 'basic'
  // More types will be added in Epic 4
}

export interface TowerStats {
  damage: number;
  range: number;
  attackSpeed: number;
  cost: number;
}