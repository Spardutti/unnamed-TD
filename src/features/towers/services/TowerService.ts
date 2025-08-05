/**
 * Tower service for managing tower creation, placement, and lifecycle
 */

import type { GameResult, GameError } from '../../../shared/types/SharedTypes';
import type { Position } from '../../grid/types/GridTypes';
import { TileType } from '../../grid/types/GridTypes';
import { GRID_CONFIG } from '../../grid/configs/GridConfig';
import type { 
  Tower, 
  TowerType, 
  TowerState, 
  PlacementValidationResult 
} from '../types/TowerTypes';
import { getTowerConfig } from '../configs/TowerConfig';
import type { GridService } from '../../grid/services/GridService';
import type { Enemy } from '../../enemies/types/EnemyTypes';
import type { TargetingResult, AttackResult } from '../../combat/types/CombatTypes';

export class TowerService {
  private towerState: TowerState;
  private gridService: GridService | null = null;

  constructor() {
    this.towerState = {
      isPlacementMode: false,
      selectedTowerType: null,
      hoveredPosition: null,
      placedTowers: new Map()
    };
  }

  public setGridService(gridService: GridService): void {
    this.gridService = gridService;
  }

  public createTower(towerType: TowerType, position: Position): GameResult<Tower> {
    try {
      // Validate placement position
      const validationResult = this.validatePlacement(position);
      if (!validationResult.isValid) {
        const gameError: GameError = {
          code: 'INVALID_PLACEMENT',
          message: validationResult.reason || 'Invalid tower placement',
          details: { 
            x: position.x,
            y: position.y
          },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      // Get tower configuration
      const config = getTowerConfig(towerType);
      
      // Generate unique tower ID
      const towerId = `tower-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Create tower instance
      const tower: Tower = {
        id: towerId,
        position,
        towerType,
        stats: { ...config.stats }, // Clone stats to avoid reference issues
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      // Add tower to placed towers map
      this.towerState.placedTowers.set(towerId, tower);

      // Mark grid tile as occupied
      if (this.gridService) {
        const setTileResult = this.gridService.setTileType(position.x, position.y, TileType.OCCUPIED);
        if (!setTileResult.success) {
          // Rollback tower placement
          this.towerState.placedTowers.delete(towerId);
          return {
            success: false,
            error: setTileResult.error!
          };
        }
      }

      return {
        success: true,
        data: tower
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'TOWER_CREATION_FAILED',
        message: 'Failed to create tower',
        details: { 
          towerType,
          x: position.x,
          y: position.y,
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

  public validatePlacement(position: Position): PlacementValidationResult {
    if (!this.gridService) {
      return {
        isValid: false,
        reason: 'Grid service not available'
      };
    }

    // Get tile information from grid service
    const tileResult = this.gridService.getTileAt(position.x, position.y);
    if (!tileResult.success || !tileResult.data) {
      return {
        isValid: false,
        reason: 'Invalid position'
      };
    }

    const tile = tileResult.data;

    // Check if position is on a path tile
    if (tile.tileType === TileType.PATH) {
      return {
        isValid: false,
        reason: 'Cannot place tower on path'
      };
    }

    // Check if position is already occupied
    if (tile.tileType === TileType.OCCUPIED) {
      return {
        isValid: false,
        reason: 'Position already occupied'
      };
    }

    // Check if position is spawn or base
    if (tile.tileType === TileType.SPAWN || tile.tileType === TileType.BASE) {
      return {
        isValid: false,
        reason: 'Cannot place tower on spawn or base'
      };
    }

    // Validate with grid service if available
    if (this.gridService) {
      const positionCheck = this.gridService.isValidPosition(position.x, position.y);
      if (!positionCheck.success || !positionCheck.data) {
        return {
          isValid: false,
          reason: 'Position is outside grid bounds'
        };
      }
    }

    return {
      isValid: true
    };
  }

  public getTowerAt(position: Position): GameResult<Tower | null> {
    try {
      // Find tower at the specified position
      for (const tower of this.towerState.placedTowers.values()) {
        if (tower.position.x === position.x && tower.position.y === position.y) {
          return {
            success: true,
            data: tower
          };
        }
      }

      return {
        success: true,
        data: null
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'TOWER_LOOKUP_FAILED',
        message: 'Failed to lookup tower at position',
        details: { 
          x: position.x,
          y: position.y,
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

  public removeTower(towerId: string): GameResult<boolean> {
    try {
      const tower = this.towerState.placedTowers.get(towerId);
      if (!tower) {
        const gameError: GameError = {
          code: 'TOWER_NOT_FOUND',
          message: `Tower with ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      // Free up grid tile
      if (this.gridService) {
        const setTileResult = this.gridService.setTileType(
          tower.position.x, 
          tower.position.y, 
          TileType.EMPTY
        );
        if (!setTileResult.success) {
          return {
            success: false,
            error: setTileResult.error!
          };
        }
      }

      // Remove tower from map
      this.towerState.placedTowers.delete(towerId);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'TOWER_REMOVAL_FAILED',
        message: 'Failed to remove tower',
        details: { 
          towerId,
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

  public getTowerState(): TowerState {
    return {
      ...this.towerState,
      placedTowers: new Map(this.towerState.placedTowers) // Clone the map
    };
  }

  public getAllTowers(): Tower[] {
    return Array.from(this.towerState.placedTowers.values());
  }

  public setPlacementMode(isActive: boolean, towerType?: TowerType): void {
    this.towerState.isPlacementMode = isActive;
    this.towerState.selectedTowerType = isActive ? (towerType || null) : null;
    
    if (!isActive) {
      this.towerState.hoveredPosition = null;
    }
  }

  public setHoveredPosition(position: Position | null): void {
    this.towerState.hoveredPosition = position;
  }

  public getPlacedTowerCount(): number {
    return this.towerState.placedTowers.size;
  }

  public findTargetsInRange(towerId: string, enemies: Enemy[]): GameResult<Enemy[]> {
    try {
      const tower = this.towerState.placedTowers.get(towerId);
      if (!tower) {
        const gameError: GameError = {
          code: 'TOWER_NOT_FOUND',
          message: `Tower with ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      const targetsInRange: Enemy[] = [];
      const towerRange = tower.stats.range;

      for (const enemy of enemies) {
        const distance = this.calculateDistance(tower.position, enemy.position);
        if (distance <= towerRange) {
          targetsInRange.push(enemy);
        }
      }

      return {
        success: true,
        data: targetsInRange
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'TARGET_SEARCH_FAILED',
        message: 'Failed to find targets in range',
        details: { 
          towerId,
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

  public selectTarget(towerId: string, enemies: Enemy[]): GameResult<TargetingResult> {
    try {
      const tower = this.towerState.placedTowers.get(towerId);
      if (!tower) {
        const gameError: GameError = {
          code: 'TOWER_NOT_FOUND',
          message: `Tower with ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      const targetsResult = this.findTargetsInRange(towerId, enemies);
      if (!targetsResult.success) {
        return {
          success: false,
          error: targetsResult.error!
        };
      }

      const targetsInRange = targetsResult.data!;
      if (targetsInRange.length === 0) {
        return {
          success: true,
          data: {
            targetFound: false,
            targetEnemy: null,
            distance: 0
          }
        };
      }

      let nearestEnemy = targetsInRange[0]!;
      let nearestDistance = this.calculateDistance(tower.position, nearestEnemy.position);

      for (let i = 1; i < targetsInRange.length; i++) {
        const enemy = targetsInRange[i]!;
        const distance = this.calculateDistance(tower.position, enemy.position);
        if (distance < nearestDistance) {
          nearestEnemy = enemy;
          nearestDistance = distance;
        }
      }

      tower.targetEnemy = nearestEnemy.id;

      return {
        success: true,
        data: {
          targetFound: true,
          targetEnemy: nearestEnemy,
          distance: nearestDistance
        }
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'TARGET_SELECTION_FAILED',
        message: 'Failed to select target',
        details: { 
          towerId,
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

  public canAttack(towerId: string): GameResult<AttackResult> {
    try {
      const tower = this.towerState.placedTowers.get(towerId);
      if (!tower) {
        const gameError: GameError = {
          code: 'TOWER_NOT_FOUND',
          message: `Tower with ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      const currentTime = Date.now();
      const timeSinceLastAttack = currentTime - tower.lastAttackTime;
      const attackCooldown = 1000 / tower.stats.attackSpeed;

      const canAttack = timeSinceLastAttack >= attackCooldown;
      const cooldownRemaining = canAttack ? 0 : attackCooldown - timeSinceLastAttack;

      return {
        success: true,
        data: {
          canAttack,
          cooldownRemaining,
          projectileCreated: null
        }
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ATTACK_CHECK_FAILED',
        message: 'Failed to check attack cooldown',
        details: { 
          towerId,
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

  public initiateAttack(towerId: string): GameResult<boolean> {
    try {
      const tower = this.towerState.placedTowers.get(towerId);
      if (!tower) {
        const gameError: GameError = {
          code: 'TOWER_NOT_FOUND',
          message: `Tower with ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      const attackCheck = this.canAttack(towerId);
      if (!attackCheck.success || !attackCheck.data!.canAttack) {
        return {
          success: true,
          data: false
        };
      }

      tower.lastAttackTime = Date.now();

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ATTACK_INITIATION_FAILED',
        message: 'Failed to initiate attack',
        details: { 
          towerId,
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

  public updateTowerTargeting(towerId: string, enemies: Enemy[]): GameResult<boolean> {
    try {
      const tower = this.towerState.placedTowers.get(towerId);
      if (!tower) {
        const gameError: GameError = {
          code: 'TOWER_NOT_FOUND',
          message: `Tower with ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      if (tower.targetEnemy) {
        const currentTarget = enemies.find(enemy => enemy.id === tower.targetEnemy);
        if (currentTarget) {
          const distance = this.calculateDistance(tower.position, currentTarget.position);
          if (distance <= tower.stats.range) {
            return {
              success: true,
              data: true
            };
          }
        }
      }

      tower.targetEnemy = null;

      const targetResult = this.selectTarget(towerId, enemies);
      if (!targetResult.success) {
        return {
          success: false,
          error: targetResult.error!
        };
      }

      return {
        success: true,
        data: targetResult.data!.targetFound
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'TARGETING_UPDATE_FAILED',
        message: 'Failed to update tower targeting',
        details: { 
          towerId,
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

  public getTower(towerId: string): GameResult<Tower> {
    try {
      const tower = this.towerState.placedTowers.get(towerId);
      if (!tower) {
        const gameError: GameError = {
          code: 'TOWER_NOT_FOUND',
          message: `Tower with ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        };
        
        return {
          success: false,
          error: gameError
        };
      }

      return {
        success: true,
        data: { ...tower }
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'TOWER_LOOKUP_FAILED',
        message: 'Failed to lookup tower',
        details: { 
          towerId,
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

  private calculateDistance(pos1: Position, pos2: Position): number {
    const dx = pos1.x - pos2.x;
    const dy = pos1.y - pos2.y;
    const gridDistance = Math.sqrt(dx * dx + dy * dy);
    // Convert grid distance to pixel distance
    return gridDistance * GRID_CONFIG.TILE_SIZE;
  }
}