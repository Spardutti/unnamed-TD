import type { 
  Projectile, 
  ProjectileState, 
  ProjectileType, 
  DamageType 
} from '../types/CombatTypes';
import type { Position } from '../../grid/types/GridTypes';
import { PROJECTILE_CONFIG, COMBAT_CONSTANTS } from '../configs/ProjectileConfig';
import type { GameResult, GameError } from '../../../shared/types/SharedTypes';
import { TIME_UTILS } from '../../../shared/configs/TimingConfig';

export class ProjectileEntity {
  private projectile: Projectile;
  private state: ProjectileState;
  private startPosition: Position;

  constructor(
    id: string,
    projectileType: ProjectileType,
    startPosition: Position,
    targetPosition: Position,
    targetEnemyId: string,
    towerId: string,
    customDamage?: number
  ) {
    const config = PROJECTILE_CONFIG[projectileType];
    
    this.startPosition = { ...startPosition };
    
    const dx = targetPosition.x - startPosition.x;
    const dy = targetPosition.y - startPosition.y;
    
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    const velocity: Position = distance > 0 ? {
      x: (dx / distance) * config.speed,
      y: (dy / distance) * config.speed
    } : { x: 0, y: 0 };

    this.projectile = {
      id,
      projectileType,
      position: { ...startPosition },
      targetPosition: { ...targetPosition },
      targetEnemyId,
      velocity,
      speed: config.speed,
      damage: customDamage ?? config.damage,
      damageType: config.damageType,
      lifetime: config.maxLifetime,
      createdAt: Date.now(),
      towerId
    };

    this.state = {
      isActive: true,
      hasHitTarget: false,
      distanceTraveled: 0
    };
  }

  public update(deltaTime: number, currentTargetPosition?: Position): GameResult<boolean> {
    try {
      if (!this.state.isActive) {
        return {
          success: true,
          data: false
        };
      }

      const deltaSeconds = TIME_UTILS.msToSeconds(deltaTime);
      const currentTime = Date.now();
      const age = currentTime - this.projectile.createdAt;
      
      if (age > this.projectile.lifetime) {
        this.state.isActive = false;
        return {
          success: true,
          data: false
        };
      }

      // If we have a current target position, update our targeting (homing behavior)
      if (currentTargetPosition) {
        this.updateTargeting(currentTargetPosition);
      }

      const moveDistance = this.projectile.speed * deltaSeconds;
      this.projectile.position.x += this.projectile.velocity.x * deltaSeconds;
      this.projectile.position.y += this.projectile.velocity.y * deltaSeconds;

      this.state.distanceTraveled += moveDistance;

      const dx = this.projectile.position.x - this.startPosition.x;
      const dy = this.projectile.position.y - this.startPosition.y;
      const totalDistanceTraveled = Math.sqrt(dx * dx + dy * dy);

      // Use a more generous maximum travel distance for tracking projectiles
      const maxTravelDistance = 800; // pixels
      if (totalDistanceTraveled >= maxTravelDistance) {
        this.state.isActive = false; // Projectile traveled too far
      }

      return {
        success: true,
        data: this.state.isActive
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'PROJECTILE_UPDATE_FAILED',
        message: `Failed to update projectile ${this.projectile.id}`,
        details: { 
          projectileId: this.projectile.id, 
          error: error instanceof Error ? error.message : 'Unknown error' 
        },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }
  }

  public checkCollisionWithTarget(targetPosition: Position): GameResult<boolean> {
    try {
      if (!this.state.isActive || this.state.hasHitTarget) {
        return {
          success: true,
          data: false
        };
      }

      const dx = this.projectile.position.x - targetPosition.x;
      const dy = this.projectile.position.y - targetPosition.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const hasCollided = distance <= COMBAT_CONSTANTS.COLLISION_RADIUS;

      if (hasCollided) {
        this.state.hasHitTarget = true;
        this.state.isActive = false;
      }

      return {
        success: true,
        data: hasCollided
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'COLLISION_CHECK_FAILED',
        message: `Failed to check collision for projectile ${this.projectile.id}`,
        details: { 
          projectileId: this.projectile.id, 
          error: error instanceof Error ? error.message : 'Unknown error' 
        },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }
  }

  public getProjectile(): Projectile {
    return { ...this.projectile };
  }

  public getState(): ProjectileState {
    return { ...this.state };
  }

  public isActive(): boolean {
    return this.state.isActive;
  }

  public hasHitTarget(): boolean {
    return this.state.hasHitTarget;
  }

  public getPosition(): Position {
    return { ...this.projectile.position };
  }

  public getTargetEnemyId(): string {
    return this.projectile.targetEnemyId;
  }

  public getDamage(): number {
    return this.projectile.damage;
  }

  public getDamageType(): DamageType {
    return this.projectile.damageType;
  }

  public getTowerId(): string {
    return this.projectile.towerId;
  }

  public deactivate(): void {
    this.state.isActive = false;
  }

  private updateTargeting(newTargetPosition: Position): void {
    // Update the target position
    this.projectile.targetPosition = { ...newTargetPosition };
    
    // Recalculate velocity to aim at the new position
    const dx = newTargetPosition.x - this.projectile.position.x;
    const dy = newTargetPosition.y - this.projectile.position.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > 0) {
      this.projectile.velocity = {
        x: (dx / distance) * this.projectile.speed,
        y: (dy / distance) * this.projectile.speed
      };
    }
  }
}