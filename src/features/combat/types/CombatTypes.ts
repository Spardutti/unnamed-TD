/**
 * Combat-related types for projectiles, damage calculations, and combat mechanics
 */

import type { Position } from '../../grid/types/GridTypes';
import type { Tower } from '../../towers/types/TowerTypes';
import type { Enemy } from '../../enemies/types/EnemyTypes';

export enum ProjectileType {
  BASIC = 'basic',
  CANNON_BALL = 'cannon_ball',
  MAGIC_BOLT = 'magic_bolt',
  ANTI_AIR_MISSILE = 'anti_air_missile'
}

export enum DamageType {
  PHYSICAL = 'physical',
  MAGICAL = 'magical',
  TRUE = 'true'
}

export interface Projectile {
  id: string;
  projectileType: ProjectileType;
  position: Position;
  targetPosition: Position;
  targetEnemyId: string;
  velocity: Position;
  speed: number;
  damage: number;
  damageType: DamageType;
  lifetime: number;
  createdAt: number;
  towerId: string;
}

export interface ProjectileState {
  isActive: boolean;
  hasHitTarget: boolean;
  distanceTraveled: number;
}

export interface DamageResult {
  damageDealt: number;
  actualDamage: number;
  armorReduction: number;
  isKillingBlow: boolean;
  remainingHp: number;
}

export interface CombatEvent {
  type: CombatEventType;
  timestamp: number;
  data: any;
}

export enum CombatEventType {
  PROJECTILE_FIRED = 'projectile_fired',
  PROJECTILE_HIT = 'projectile_hit',
  DAMAGE_DEALT = 'damage_dealt',
  ENEMY_KILLED = 'enemy_killed',
  REWARD_GAINED = 'reward_gained'
}

export interface CombatState {
  activeProjectiles: Map<string, Projectile>;
  combatEvents: CombatEvent[];
  totalDamageDealt: number;
  enemiesKilled: number;
}

export interface TargetingResult {
  targetFound: boolean;
  targetEnemy: Enemy | null;
  distance: number;
}

export interface AttackResult {
  canAttack: boolean;
  cooldownRemaining: number;
  projectileCreated: Projectile | null;
}