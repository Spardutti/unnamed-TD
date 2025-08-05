/**
 * Tower-related types for tower placement and management
 */

import type { Position } from '../../grid/types/GridTypes';

export enum TowerType {
  BASIC = 'basic',
  CANNON = 'cannon',
  MAGIC = 'magic',
  ANTI_AIR = 'anti_air'
}

export interface TowerStats {
  damage: number;
  range: number;
  attackSpeed: number; // attacks per second
  cost: number;
  sellValue: number;
}

export interface Tower {
  id: string;
  position: Position;
  towerType: TowerType;
  stats: TowerStats;
  level: number;
  equipment: TowerEquipment[];
  lastAttackTime: number;
  targetEnemy: string | null;
}

export interface TowerEquipment {
  id: string;
  name: string;
  // Equipment details will be expanded in Epic 5
}

export interface TowerState {
  isPlacementMode: boolean;
  selectedTowerType: TowerType | null;
  hoveredPosition: Position | null;
  placedTowers: Map<string, Tower>;
}

export interface TowerConfig {
  towerType: TowerType;
  stats: TowerStats;
  displayName: string;
}

export interface PlacementValidationResult {
  isValid: boolean;
  reason?: string;
}