/**
 * Tower service for managing tower creation, placement, and lifecycle
 */

import type { GameResult, GameError } from '../../../shared/types/SharedTypes';
import type { Position } from '../../grid/types/GridTypes';
import { TileType } from '../../grid/types/GridTypes';
import type { 
  Tower, 
  TowerType, 
  TowerState, 
  PlacementValidationResult 
} from '../types/TowerTypes';
import { getTowerConfig } from '../configs/TowerConfig';
import type { GridService } from '../../grid/services/GridService';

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
}