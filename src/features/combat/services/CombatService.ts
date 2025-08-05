import type { GameError, GameResult } from '../../../shared/types/SharedTypes';
import type { Enemy } from '../../enemies/types/EnemyTypes';
import { GRID_CONFIG } from '../../grid/configs/GridConfig';
import type { Tower } from '../../towers/types/TowerTypes';
import { COMBAT_CONSTANTS } from '../configs/ProjectileConfig';
import { ProjectileEntity } from '../entities/ProjectileEntity';
import type {
  CombatEvent,
  CombatState,
  DamageResult,
} from '../types/CombatTypes';
import { CombatEventType } from '../types/CombatTypes';

export class CombatService {
  private combatState: CombatState;
  private projectileEntities: Map<string, ProjectileEntity> = new Map();
  private nextProjectileId = 1;

  constructor() {
    this.combatState = {
      activeProjectiles: new Map(),
      combatEvents: [],
      totalDamageDealt: 0,
      enemiesKilled: 0
    };
  }

  public calculateDamage(tower: Tower, enemy: Enemy): GameResult<DamageResult> {
    try {
      if (!tower || !enemy) {
        const gameError: GameError = {
          code: 'INVALID_COMBAT_PARAMETERS',
          message: 'Tower or enemy is null/undefined',
          details: { towerId: tower?.id, enemyId: enemy?.id },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      const baseDamage = tower.stats.damage;
      const enemyArmor = enemy.stats.armor;
      
      let armorReduction = 0;
      let actualDamage = baseDamage;

      if (tower.stats.damage > 0) {
        armorReduction = Math.min(enemyArmor * COMBAT_CONSTANTS.DEFAULT_ARMOR_EFFECTIVENESS, baseDamage - COMBAT_CONSTANTS.MINIMUM_DAMAGE);
        actualDamage = Math.max(COMBAT_CONSTANTS.MINIMUM_DAMAGE, baseDamage - armorReduction);
      }

      const remainingHp = Math.max(0, enemy.currentHp - actualDamage);
      const isKillingBlow = remainingHp <= 0;

      const damageResult: DamageResult = {
        damageDealt: baseDamage,
        actualDamage,
        armorReduction,
        isKillingBlow,
        remainingHp
      };

      return {
        success: true,
        data: damageResult
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'DAMAGE_CALCULATION_FAILED',
        message: 'Failed to calculate damage',
        details: { 
          towerId: tower?.id, 
          enemyId: enemy?.id,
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

  public applyDamageToEnemy(enemy: Enemy, damageResult: DamageResult): GameResult<Enemy> {
    try {
      const updatedEnemy = { ...enemy };
      updatedEnemy.currentHp = damageResult.remainingHp;

      this.combatState.totalDamageDealt += damageResult.actualDamage;

      const damageEvent: CombatEvent = {
        type: CombatEventType.DAMAGE_DEALT,
        timestamp: Date.now(),
        data: {
          enemyId: enemy.id,
          damage: damageResult.actualDamage,
          remainingHp: damageResult.remainingHp,
          isKillingBlow: damageResult.isKillingBlow
        }
      };

      this.combatState.combatEvents.push(damageEvent);

      if (damageResult.isKillingBlow) {
        this.combatState.enemiesKilled++;
        
        const killEvent: CombatEvent = {
          type: CombatEventType.ENEMY_KILLED,
          timestamp: Date.now(),
          data: {
            enemyId: enemy.id,
            goldReward: enemy.stats.goldReward,
            xpReward: enemy.stats.xpReward
          }
        };

        this.combatState.combatEvents.push(killEvent);

        const rewardEvent: CombatEvent = {
          type: CombatEventType.REWARD_GAINED,
          timestamp: Date.now(),
          data: {
            gold: enemy.stats.goldReward,
            xp: enemy.stats.xpReward,
            source: `enemy_${enemy.enemyType}`
          }
        };

        this.combatState.combatEvents.push(rewardEvent);
      }

      return {
        success: true,
        data: updatedEnemy
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'DAMAGE_APPLICATION_FAILED',
        message: 'Failed to apply damage to enemy',
        details: { 
          enemyId: enemy?.id,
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

  public processEnemyDefeat(enemy: Enemy): GameResult<{ gold: number; xp: number }> {
    try {
      if (enemy.currentHp > 0) {
        const gameError: GameError = {
          code: 'ENEMY_NOT_DEFEATED',
          message: 'Cannot process defeat for enemy with HP > 0',
          details: { enemyId: enemy.id, currentHp: enemy.currentHp },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      const rewards = {
        gold: enemy.stats.goldReward,
        xp: enemy.stats.xpReward
      };

      return {
        success: true,
        data: rewards
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_DEFEAT_PROCESSING_FAILED',
        message: 'Failed to process enemy defeat',
        details: { 
          enemyId: enemy?.id,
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

  public createProjectile(
    tower: Tower, 
    targetEnemy: Enemy, 
    projectileType: string = 'basic'
  ): GameResult<ProjectileEntity> {
    try {
      const projectileId = `projectile_${this.nextProjectileId++}`;
      
      // Convert grid positions to pixel positions for projectile movement
      const towerPixelPos = this.gridToPixelPosition(tower.position);
      const enemyPixelPos = this.gridToPixelPosition(targetEnemy.position);

      const projectileEntity = new ProjectileEntity(
        projectileId,
        projectileType as any,
        towerPixelPos,
        enemyPixelPos,
        targetEnemy.id,
        tower.id,
        tower.stats.damage
      );

      this.projectileEntities.set(projectileId, projectileEntity);
      this.combatState.activeProjectiles.set(projectileId, projectileEntity.getProjectile());
      

      const projectileEvent: CombatEvent = {
        type: CombatEventType.PROJECTILE_FIRED,
        timestamp: Date.now(),
        data: {
          projectileId,
          towerId: tower.id,
          targetEnemyId: targetEnemy.id,
          damage: tower.stats.damage
        }
      };

      this.combatState.combatEvents.push(projectileEvent);

      return {
        success: true,
        data: projectileEntity
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'PROJECTILE_CREATION_FAILED',
        message: 'Failed to create projectile',
        details: { 
          towerId: tower?.id,
          targetEnemyId: targetEnemy?.id,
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

  public updateProjectiles(deltaTime: number, activeEnemies: Enemy[] = []): GameResult<ProjectileEntity[]> {
    try {
      const activeProjectiles: ProjectileEntity[] = [];
      const projectilesToRemove: string[] = [];
      
      this.projectileEntities.forEach((projectile, projectileId) => {
        // Find the target enemy to get its current position
        const targetEnemy = activeEnemies.find(enemy => enemy.id === projectile.getTargetEnemyId());
        let currentTargetPosition = undefined;
        
        if (targetEnemy) {
          // Convert enemy grid position to pixel position for tracking
          currentTargetPosition = this.gridToPixelPosition(targetEnemy.position);
        }
        
        const updateResult = projectile.update(deltaTime, currentTargetPosition);
        
        if (!updateResult.success) {
          projectilesToRemove.push(projectileId);
          return;
        }

        if (updateResult.data) {
          activeProjectiles.push(projectile);
        } else {
          projectilesToRemove.push(projectileId);
        }
      });

      projectilesToRemove.forEach(projectileId => {
        this.projectileEntities.delete(projectileId);
        this.combatState.activeProjectiles.delete(projectileId);
      });

      return {
        success: true,
        data: activeProjectiles
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'PROJECTILE_UPDATE_FAILED',
        message: 'Failed to update projectiles',
        details: { 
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

  public getCombatState(): CombatState {
    return { ...this.combatState };
  }

  public getActiveProjectiles(): ProjectileEntity[] {
    return Array.from(this.projectileEntities.values());
  }

  public getProjectileEntity(projectileId: string): ProjectileEntity | null {
    return this.projectileEntities.get(projectileId) || null;
  }

  public clearCombatEvents(): void {
    this.combatState.combatEvents = [];
  }

  public reset(): void {
    this.combatState = {
      activeProjectiles: new Map(),
      combatEvents: [],
      totalDamageDealt: 0,
      enemiesKilled: 0
    };
    this.projectileEntities.clear();
    this.nextProjectileId = 1;
  }

  private gridToPixelPosition(gridPos: { x: number; y: number }): { x: number; y: number } {
    return {
      x: gridPos.x * GRID_CONFIG.TILE_SIZE + GRID_CONFIG.TILE_SIZE / 2,
      y: gridPos.y * GRID_CONFIG.TILE_SIZE + GRID_CONFIG.TILE_SIZE / 2
    };
  }
}