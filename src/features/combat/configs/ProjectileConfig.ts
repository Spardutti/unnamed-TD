import { DamageType, ProjectileType } from '../types/CombatTypes';

export interface ProjectileConfiguration {
  speed: number;
  damage: number;
  damageType: DamageType;
  maxLifetime: number;
  visualProperties: {
    size: number;
    color: number;
    trailLength: number;
  };
}

export const PROJECTILE_CONFIG: Record<ProjectileType, ProjectileConfiguration> = {
  [ProjectileType.BASIC]: {
    speed: 300,
    damage: 10,
    damageType: DamageType.PHYSICAL,
    maxLifetime: 3000,
    visualProperties: {
      size: 4,
      color: 0xFFFF00,
      trailLength: 0
    }
  },
  [ProjectileType.CANNON_BALL]: {
    speed: 200,
    damage: 25,
    damageType: DamageType.PHYSICAL,
    maxLifetime: 4000,
    visualProperties: {
      size: 8,
      color: 0x444444,
      trailLength: 2
    }
  },
  [ProjectileType.MAGIC_BOLT]: {
    speed: 400,
    damage: 15,
    damageType: DamageType.MAGICAL,
    maxLifetime: 2500,
    visualProperties: {
      size: 6,
      color: 0x9966FF,
      trailLength: 3
    }
  },
  [ProjectileType.ANTI_AIR_MISSILE]: {
    speed: 500,
    damage: 20,
    damageType: DamageType.PHYSICAL,
    maxLifetime: 3500,
    visualProperties: {
      size: 5,
      color: 0xFF4444,
      trailLength: 4
    }
  }
};

export const COMBAT_CONSTANTS = {
  COLLISION_RADIUS: 8,
  MAX_PROJECTILES: 100,
  PROJECTILE_CLEANUP_INTERVAL: 1000,
  DEFAULT_ARMOR_EFFECTIVENESS: 0.8,
  MINIMUM_DAMAGE: 1
};