import Phaser from 'phaser';
import type { GridService } from './GridService';
import type { Position, GridTile } from '../types/GridTypes';
import { TileType } from '../types/GridTypes';
import { GRID_CONFIG, TILE_COLORS, TILE_CONFIG } from '../configs/GridConfig';
import type { GameResult } from '../../../shared/types/SharedTypes';

export class GridRenderer {
  private scene: Phaser.Scene;
  private gridService: GridService;
  private gridGraphics?: Phaser.GameObjects.Graphics | undefined;
  private tileGraphics?: Phaser.GameObjects.Graphics | undefined;
  private highlightGraphics?: Phaser.GameObjects.Graphics | undefined;
  private currentHighlightedTile?: Position | undefined;

  constructor(scene: Phaser.Scene, gridService: GridService) {
    this.scene = scene;
    this.gridService = gridService;
  }

  public initialize(): GameResult<boolean> {
    try {
      // Create graphics objects for different layers
      this.gridGraphics = this.scene.add.graphics();
      this.tileGraphics = this.scene.add.graphics();
      this.highlightGraphics = this.scene.add.graphics();

      // Set up mouse input handling
      this.setupMouseInput();

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'RENDERER_INIT_FAILED',
          message: 'Failed to initialize GridRenderer',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public drawGrid(): GameResult<boolean> {
    if (!this.gridGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'GridRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      this.gridGraphics.clear();
      
      // Set line style for grid
      this.gridGraphics.lineStyle(
        GRID_CONFIG.GRID_LINE_WIDTH,
        GRID_CONFIG.GRID_LINE_COLOR,
        GRID_CONFIG.GRID_LINE_ALPHA
      );

      // Draw vertical lines
      for (let x = 0; x <= GRID_CONFIG.GRID_WIDTH; x++) {
        const xPos = x * GRID_CONFIG.TILE_SIZE;
        this.gridGraphics.moveTo(xPos, 0);
        this.gridGraphics.lineTo(xPos, GRID_CONFIG.GRID_HEIGHT * GRID_CONFIG.TILE_SIZE);
      }

      // Draw horizontal lines
      for (let y = 0; y <= GRID_CONFIG.GRID_HEIGHT; y++) {
        const yPos = y * GRID_CONFIG.TILE_SIZE;
        this.gridGraphics.moveTo(0, yPos);
        this.gridGraphics.lineTo(GRID_CONFIG.GRID_WIDTH * GRID_CONFIG.TILE_SIZE, yPos);
      }

      this.gridGraphics.strokePath();

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'GRID_DRAW_FAILED',
          message: 'Failed to draw grid',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public drawTiles(): GameResult<boolean> {
    if (!this.tileGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'GridRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      this.tileGraphics.clear();

      const gridState = this.gridService.getGridState();
      
      for (let y = 0; y < gridState.grid.height; y++) {
        for (let x = 0; x < gridState.grid.width; x++) {
          const tileResult = this.gridService.getTileAt(x, y);
          if (tileResult.success && tileResult.data) {
            this.drawSingleTile(tileResult.data);
          }
        }
      }

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'TILES_DRAW_FAILED',
          message: 'Failed to draw tiles',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public highlightTile(x: number, y: number): GameResult<boolean> {
    if (!this.highlightGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'GridRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    const positionCheck = this.gridService.isValidPosition(x, y);
    if (!positionCheck.success || !positionCheck.data) {
      return {
        success: false,
        error: {
          code: 'INVALID_HIGHLIGHT_POSITION',
          message: `Cannot highlight tile at invalid position (${x}, ${y})`,
          details: { x, y },
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      this.highlightGraphics.clear();
      
      // Set highlight style
      this.highlightGraphics.fillStyle(TILE_COLORS.HIGHLIGHTED, TILE_CONFIG.ALPHA.HIGHLIGHTED);
      
      // Draw highlight rectangle
      const xPos = x * GRID_CONFIG.TILE_SIZE;
      const yPos = y * GRID_CONFIG.TILE_SIZE;
      
      this.highlightGraphics.fillRect(
        xPos + 1,
        yPos + 1,
        GRID_CONFIG.TILE_SIZE - 2,
        GRID_CONFIG.TILE_SIZE - 2
      );

      this.currentHighlightedTile = { x, y };

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'HIGHLIGHT_FAILED',
          message: 'Failed to highlight tile',
          details: { x, y, error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public clearHighlight(): GameResult<boolean> {
    if (!this.highlightGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'GridRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      this.highlightGraphics.clear();
      this.currentHighlightedTile = undefined;

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'CLEAR_HIGHLIGHT_FAILED',
          message: 'Failed to clear highlight',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public worldToGridPosition(worldX: number, worldY: number): Position {
    return {
      x: Math.floor(worldX / GRID_CONFIG.TILE_SIZE),
      y: Math.floor(worldY / GRID_CONFIG.TILE_SIZE)
    };
  }

  public gridToWorldPosition(gridX: number, gridY: number): Position {
    return {
      x: gridX * GRID_CONFIG.TILE_SIZE,
      y: gridY * GRID_CONFIG.TILE_SIZE
    };
  }

  public getCurrentHighlightedTile(): Position | undefined {
    return this.currentHighlightedTile;
  }

  public destroy(): void {
    if (this.gridGraphics) {
      this.gridGraphics.destroy();
      this.gridGraphics = undefined;
    }
    if (this.tileGraphics) {
      this.tileGraphics.destroy();
      this.tileGraphics = undefined;
    }
    if (this.highlightGraphics) {
      this.highlightGraphics.destroy();
      this.highlightGraphics = undefined;
    }
  }

  private drawSingleTile(tile: GridTile): void {
    if (!this.tileGraphics) return;

    const color = this.getTileColor(tile.tileType);
    const alpha = this.getTileAlpha(tile.tileType);
    
    // Only draw tiles that should be visible (not empty unless highlighted)
    if (tile.tileType === TileType.EMPTY && !tile.isHighlighted) {
      return;
    }

    this.tileGraphics.fillStyle(color, alpha);
    
    const xPos = tile.position.x * GRID_CONFIG.TILE_SIZE;
    const yPos = tile.position.y * GRID_CONFIG.TILE_SIZE;
    
    this.tileGraphics.fillRect(
      xPos + 1,
      yPos + 1,
      GRID_CONFIG.TILE_SIZE - 2,
      GRID_CONFIG.TILE_SIZE - 2
    );
  }

  private getTileColor(tileType: TileType): number {
    switch (tileType) {
      case TileType.PATH:
        return TILE_COLORS.PATH;
      case TileType.OCCUPIED:
        return TILE_COLORS.OCCUPIED;
      case TileType.SPAWN:
        return TILE_COLORS.SPAWN;
      case TileType.BASE:
        return TILE_COLORS.BASE;
      case TileType.EMPTY:
      default:
        return TILE_COLORS.EMPTY;
    }
  }

  private getTileAlpha(tileType: TileType): number {
    switch (tileType) {
      case TileType.PATH:
        return TILE_CONFIG.ALPHA.PATH;
      case TileType.EMPTY:
      case TileType.OCCUPIED:
      case TileType.SPAWN:
      case TileType.BASE:
      default:
        return TILE_CONFIG.ALPHA.NORMAL;
    }
  }

  private setupMouseInput(): void {
    // Make the scene interactive
    this.scene.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const gridPos = this.worldToGridPosition(pointer.x, pointer.y);
      
      const positionCheck = this.gridService.isValidPosition(gridPos.x, gridPos.y);
      if (positionCheck.success && positionCheck.data) {
        // Only highlight if it's a different tile
        if (!this.currentHighlightedTile || 
            this.currentHighlightedTile.x !== gridPos.x || 
            this.currentHighlightedTile.y !== gridPos.y) {
          this.highlightTile(gridPos.x, gridPos.y);
        }
      } else {
        this.clearHighlight();
      }
    });

    // Clear highlight when pointer leaves the scene
    this.scene.input.on('pointerout', () => {
      this.clearHighlight();
    });
  }
}