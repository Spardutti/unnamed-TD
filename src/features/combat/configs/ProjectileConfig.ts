import { DamageType, ProjectileType } from '../types/CombatTypes';
import { COLORS, VISUAL_PROPS } from '../../../shared/configs/VisualConfig';
import { PROJECTILE_LIFETIMES, GAME_TIMINGS } from '../../../shared/configs/TimingConfig';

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
    maxLifetime: PROJECTILE_LIFETIMES.BASIC,
    visualProperties: {
      size: VISUAL_PROPS.SIZES.PROJECTILE.BASIC,
      color: COLORS.PROJECTILES.BASIC,
      trailLength: 0
    }
  },
  [ProjectileType.CANNON_BALL]: {
    speed: 200,
    damage: 25,
    damageType: DamageType.PHYSICAL,
    maxLifetime: PROJECTILE_LIFETIMES.CANNON_BALL,
    visualProperties: {
      size: VISUAL_PROPS.SIZES.PROJECTILE.CANNON_BALL,
      color: COLORS.PROJECTILES.CANNON_BALL,
      trailLength: 2
    }
  },
  [ProjectileType.MAGIC_BOLT]: {
    speed: 400,
    damage: 15,
    damageType: DamageType.MAGICAL,
    maxLifetime: PROJECTILE_LIFETIMES.MAGIC_BOLT,
    visualProperties: {
      size: VISUAL_PROPS.SIZES.PROJECTILE.MAGIC_BOLT,
      color: COLORS.PROJECTILES.MAGIC_BOLT,
      trailLength: 3
    }
  },
  [ProjectileType.ANTI_AIR_MISSILE]: {
    speed: 500,
    damage: 20,
    damageType: DamageType.PHYSICAL,
    maxLifetime: PROJECTILE_LIFETIMES.ANTI_AIR_MISSILE,
    visualProperties: {
      size: VISUAL_PROPS.SIZES.PROJECTILE.ANTI_AIR_MISSILE,
      color: COLORS.PROJECTILES.ANTI_AIR_MISSILE,
      trailLength: 4
    }
  }
};

export const COMBAT_CONSTANTS = {
  COLLISION_RADIUS: 8,
  MAX_PROJECTILES: 100,
  PROJECTILE_CLEANUP_INTERVAL: GAME_TIMINGS.COMBAT.PROJECTILE_CLEANUP_INTERVAL,
  DEFAULT_ARMOR_EFFECTIVENESS: 0.8,
  MINIMUM_DAMAGE: 1
};