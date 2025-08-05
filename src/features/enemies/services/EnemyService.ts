import type { Enemy, EnemyType, Position, EnemyState } from '../types/EnemyTypes';
import { ENEMY_CONFIG } from '../configs/EnemyConfig';
import type { GameResult, GameError } from '../../../shared/types/SharedTypes';
import { TIME_UTILS } from '../../../shared/configs/TimingConfig';

export class EnemyService {
  private enemies: Map<string, Enemy> = new Map();
  private enemyStates: Map<string, EnemyState> = new Map();
  private pathWaypoints: Position[] = [];
  private nextEnemyId = 1;

  constructor() {}

  public setPathWaypoints(waypoints: Position[]): void {
    this.pathWaypoints = [...waypoints];
  }

  public createEnemy(enemyType: EnemyType, spawnPosition: Position): GameResult<Enemy> {
    try {
      const stats = ENEMY_CONFIG[enemyType];
      if (!stats) {
        const gameError: GameError = {
          code: 'INVALID_ENEMY_TYPE',
          message: `Enemy type ${enemyType} not found in configuration`,
          details: { enemyType },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      const enemy: Enemy = {
        id: `enemy_${this.nextEnemyId++}`,
        enemyType,
        position: { ...spawnPosition },
        pathIndex: 0,
        stats: { ...stats },
        currentHp: stats.maxHp,
        statusEffects: [],
        spawnTime: Date.now()
      };

      const enemyState: EnemyState = {
        isActive: true,
        isMoving: false,
        targetWaypoint: this.pathWaypoints.length > 0 ? { x: this.pathWaypoints[0]!.x, y: this.pathWaypoints[0]!.y } : null,
        movementProgress: 0
      };

      this.enemies.set(enemy.id, enemy);
      this.enemyStates.set(enemy.id, enemyState);

      return {
        success: true,
        data: enemy
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_CREATION_FAILED',
        message: `Failed to create enemy of type ${enemyType}`,
        details: { enemyType, error: error instanceof Error ? error.message : 'Unknown error' },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }
  }

  public updateEnemyMovement(enemyId: string, deltaTime: number): GameResult<Position> {
    const enemy = this.enemies.get(enemyId);
    const enemyState = this.enemyStates.get(enemyId);

    if (!enemy || !enemyState) {
      const gameError: GameError = {
        code: 'ENEMY_NOT_FOUND',
        message: `Enemy with ID ${enemyId} not found`,
        details: { enemyId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    if (!enemyState.isActive || !enemyState.targetWaypoint) {
      return {
        success: true,
        data: { x: enemy.position.x, y: enemy.position.y }
      };
    }

    const moveDistance = TIME_UTILS.calculateMovement(enemy.stats.speed, deltaTime);
    const dx = enemyState.targetWaypoint.x - enemy.position.x;
    const dy = enemyState.targetWaypoint.y - enemy.position.y;
    const distanceToTarget = Math.sqrt(dx * dx + dy * dy);

    if (distanceToTarget <= moveDistance) {
      enemy.position.x = enemyState.targetWaypoint.x;
      enemy.position.y = enemyState.targetWaypoint.y;
      
      const nextWaypointResult = this.moveToNextWaypoint(enemyId);
      if (!nextWaypointResult.success) {
        return {
          success: false,
          error: nextWaypointResult.error!
        };
      }
    } else {
      const moveRatio = moveDistance / distanceToTarget;
      enemy.position.x += dx * moveRatio;
      enemy.position.y += dy * moveRatio;
      enemyState.isMoving = true;
    }

    return {
      success: true,
      data: { x: enemy.position.x, y: enemy.position.y }
    };
  }

  public moveToNextWaypoint(enemyId: string): GameResult<boolean> {
    const enemy = this.enemies.get(enemyId);
    const enemyState = this.enemyStates.get(enemyId);

    if (!enemy || !enemyState) {
      const gameError: GameError = {
        code: 'ENEMY_NOT_FOUND',
        message: `Enemy with ID ${enemyId} not found`,
        details: { enemyId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    enemy.pathIndex++;
    
    if (enemy.pathIndex >= this.pathWaypoints.length) {
      enemyState.isActive = false;
      enemyState.targetWaypoint = null;
      enemyState.isMoving = false;
      
      return {
        success: true,
        data: false
      };
    }

    enemyState.targetWaypoint = { x: this.pathWaypoints[enemy.pathIndex]!.x, y: this.pathWaypoints[enemy.pathIndex]!.y };
    enemyState.movementProgress = 0;
    
    return {
      success: true,
      data: true
    };
  }

  public removeEnemy(enemyId: string): GameResult<boolean> {
    const enemy = this.enemies.get(enemyId);
    if (!enemy) {
      const gameError: GameError = {
        code: 'ENEMY_NOT_FOUND',
        message: `Enemy with ID ${enemyId} not found`,
        details: { enemyId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    this.enemies.delete(enemyId);
    this.enemyStates.delete(enemyId);

    return {
      success: true,
      data: true
    };
  }

  public damageEnemy(enemyId: string, damage: number): GameResult<boolean> {
    const enemy = this.enemies.get(enemyId);
    if (!enemy) {
      const gameError: GameError = {
        code: 'ENEMY_NOT_FOUND',
        message: `Enemy with ID ${enemyId} not found`,
        details: { enemyId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    const actualDamage = Math.max(0, damage - enemy.stats.armor);
    enemy.currentHp = Math.max(0, enemy.currentHp - actualDamage);

    const isDefeated = enemy.currentHp <= 0;
    if (isDefeated) {
      const enemyState = this.enemyStates.get(enemyId);
      if (enemyState) {
        enemyState.isActive = false;
        enemyState.isMoving = false;
      }
    }

    return {
      success: true,
      data: isDefeated
    };
  }

  public hasReachedBase(enemyId: string): GameResult<boolean> {
    const enemy = this.enemies.get(enemyId);
    const enemyState = this.enemyStates.get(enemyId);

    if (!enemy || !enemyState) {
      const gameError: GameError = {
        code: 'ENEMY_NOT_FOUND',
        message: `Enemy with ID ${enemyId} not found`,
        details: { enemyId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    const reachedBase = enemy.pathIndex >= this.pathWaypoints.length && !enemyState.isActive;

    return {
      success: true,
      data: reachedBase
    };
  }

  public getEnemy(enemyId: string): GameResult<Enemy> {
    const enemy = this.enemies.get(enemyId);
    if (!enemy) {
      const gameError: GameError = {
        code: 'ENEMY_NOT_FOUND',
        message: `Enemy with ID ${enemyId} not found`,
        details: { enemyId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    return {
      success: true,
      data: { ...enemy }
    };
  }

  public getEnemyState(enemyId: string): GameResult<EnemyState> {
    const enemyState = this.enemyStates.get(enemyId);
    if (!enemyState) {
      const gameError: GameError = {
        code: 'ENEMY_STATE_NOT_FOUND',
        message: `Enemy state for ID ${enemyId} not found`,
        details: { enemyId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    return {
      success: true,
      data: { ...enemyState }
    };
  }

  public getAllActiveEnemies(): Enemy[] {
    const activeEnemies: Enemy[] = [];
    
    this.enemies.forEach((enemy, enemyId) => {
      const enemyState = this.enemyStates.get(enemyId);
      if (enemyState?.isActive) {
        activeEnemies.push({ ...enemy });
      }
    });

    return activeEnemies;
  }

  public getActiveEnemyCount(): number {
    let count = 0;
    this.enemyStates.forEach((state) => {
      if (state.isActive) {
        count++;
      }
    });
    return count;
  }

  public clearAllEnemies(): void {
    this.enemies.clear();
    this.enemyStates.clear();
    this.nextEnemyId = 1;
  }
}