import type { Grid, GridTile, Position, GridState } from '../types/GridTypes';
import { TileType } from '../types/GridTypes';
import { GRID_CONFIG } from '../configs/GridConfig';
import type { GameResult, GameError } from '../../../shared/types/SharedTypes';

export class GridService {
  private gridState: GridState;

  constructor() {
    this.gridState = {
      grid: this.createEmptyGrid(),
      initialized: false,
      pathWaypoints: []
    };
  }

  public initializeGrid(): GameResult<Grid> {
    try {
      this.gridState.grid = this.createEmptyGrid();
      this.gridState.initialized = true;
      
      return {
        success: true,
        data: this.gridState.grid
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'GRID_INIT_FAILED',
        message: 'Failed to initialize grid',
        details: { error: error instanceof Error ? error.message : 'Unknown error' },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }
  }

  public getTileAt(x: number, y: number): GameResult<GridTile> {
    const positionCheck = this.isValidPosition(x, y);
    if (!positionCheck.success || !positionCheck.data) {
      const gameError: GameError = {
        code: 'INVALID_POSITION',
        message: `Position (${x}, ${y}) is outside grid bounds`,
        details: { x, y, maxX: GRID_CONFIG.GRID_WIDTH - 1, maxY: GRID_CONFIG.GRID_HEIGHT - 1 },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    const tile = this.gridState.grid.tiles[y]?.[x];
    if (!tile) {
      const gameError: GameError = {
        code: 'TILE_NOT_FOUND',
        message: `Tile at position (${x}, ${y}) not found`,
        details: { x, y },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    return {
      success: true,
      data: tile
    };
  }

  public setTileType(x: number, y: number, tileType: TileType): GameResult<GridTile> {
    const positionCheck = this.isValidPosition(x, y);
    if (!positionCheck.success || !positionCheck.data) {
      const gameError: GameError = {
        code: 'INVALID_POSITION',
        message: `Position (${x}, ${y}) is outside grid bounds`,
        details: { x, y, maxX: GRID_CONFIG.GRID_WIDTH - 1, maxY: GRID_CONFIG.GRID_HEIGHT - 1 },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    const tile = this.gridState.grid.tiles[y]?.[x];
    if (!tile) {
      const gameError: GameError = {
        code: 'TILE_NOT_FOUND',
        message: `Tile at position (${x}, ${y}) not found`,
        details: { x, y },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    tile.tileType = tileType;
    
    return {
      success: true,
      data: tile
    };
  }

  public isValidPosition(x: number, y: number): GameResult<boolean> {
    const isValid = x >= 0 && x < GRID_CONFIG.GRID_WIDTH && y >= 0 && y < GRID_CONFIG.GRID_HEIGHT;
    
    return {
      success: true,
      data: isValid
    };
  }

  public initializeGridWithPath(): GameResult<Grid> {
    const initResult = this.initializeGrid();
    if (!initResult.success) {
      return initResult;
    }

    this.gridState.pathWaypoints = this.getHardcodedPath();
    
    for (const waypoint of this.gridState.pathWaypoints) {
      const setTileResult = this.setTileType(waypoint.x, waypoint.y, TileType.PATH);
      if (!setTileResult.success) {
        return {
          success: false,
          error: setTileResult.error!
        };
      }
    }

    return {
      success: true,
      data: this.gridState.grid
    };
  }

  public getGridState(): GridState {
    return { ...this.gridState };
  }

  public getPathWaypoints(): Position[] {
    return [...this.gridState.pathWaypoints];
  }

  private createEmptyGrid(): Grid {
    const tiles: GridTile[][] = [];
    
    for (let y = 0; y < GRID_CONFIG.GRID_HEIGHT; y++) {
      tiles[y] = [];
      for (let x = 0; x < GRID_CONFIG.GRID_WIDTH; x++) {
        tiles[y]![x] = {
          position: { x, y },
          tileType: TileType.EMPTY,
          isHighlighted: false
        };
      }
    }

    return {
      width: GRID_CONFIG.GRID_WIDTH,
      height: GRID_CONFIG.GRID_HEIGHT,
      tiles
    };
  }

  private getHardcodedPath(): Position[] {
    return [
      { x: 0, y: 7 },
      { x: 1, y: 7 },
      { x: 2, y: 7 },
      { x: 3, y: 7 },
      { x: 4, y: 7 },
      { x: 5, y: 7 },
      { x: 6, y: 7 },
      { x: 7, y: 7 },
      { x: 7, y: 6 },
      { x: 7, y: 5 },
      { x: 7, y: 4 },
      { x: 7, y: 3 },
      { x: 8, y: 3 },
      { x: 9, y: 3 },
      { x: 10, y: 3 },
      { x: 11, y: 3 },
      { x: 12, y: 3 },
      { x: 12, y: 4 },
      { x: 12, y: 5 },
      { x: 12, y: 6 },
      { x: 12, y: 7 },
      { x: 12, y: 8 },
      { x: 12, y: 9 },
      { x: 12, y: 10 },
      { x: 13, y: 10 },
      { x: 14, y: 10 },
      { x: 15, y: 10 },
      { x: 16, y: 10 },
      { x: 17, y: 10 },
      { x: 18, y: 10 },
      { x: 19, y: 10 }
    ];
  }
}