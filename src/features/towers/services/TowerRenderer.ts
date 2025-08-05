import Phaser from 'phaser';
import type { Tower, TowerType, TowerState } from '../types/TowerTypes';
import type { GridService } from '../../grid/services/GridService';
import type { Position } from '../../grid/types/GridTypes';
import type { GameResult } from '../../../shared/types/SharedTypes';
import { TOWER_CONSTANTS, getTowerConfig } from '../configs/TowerConfig';
import { GRID_CONFIG } from '../../grid/configs/GridConfig';
import { COLORS, VISUAL_PROPS } from '../../../shared/configs/VisualConfig';

export class TowerRenderer {
  private scene: Phaser.Scene;
  private gridService: GridService;
  private towerGraphics?: Phaser.GameObjects.Graphics;
  private rangeGraphics?: Phaser.GameObjects.Graphics;
  private hoverRangeGraphics?: Phaser.GameObjects.Graphics;
  private towerSprites: Map<string, Phaser.GameObjects.Rectangle>;
  private currentState: TowerState;
  private onTowerPlacedCallback?: ((position: Position, towerType: TowerType) => void) | undefined;
  private hoveredTowerRangeGraphics?: Phaser.GameObjects.Graphics;
  private currentHoveredTower: string | null = null;
  private towerFireTweens: Map<string, Phaser.Tweens.Tween>;

  constructor(scene: Phaser.Scene, gridService: GridService) {
    this.scene = scene;
    this.gridService = gridService;
    this.towerSprites = new Map();
    this.towerFireTweens = new Map();
    this.currentState = {
      isPlacementMode: false,
      selectedTowerType: null,
      hoveredPosition: null,
      placedTowers: new Map()
    };
  }

  public initialize(): GameResult<boolean> {
    try {
      // Create graphics objects for different layers
      this.towerGraphics = this.scene.add.graphics();
      this.rangeGraphics = this.scene.add.graphics();
      this.hoverRangeGraphics = this.scene.add.graphics();
      this.hoveredTowerRangeGraphics = this.scene.add.graphics();

      // Set rendering order (ranges behind towers)
      this.rangeGraphics.setDepth(1);
      this.hoverRangeGraphics.setDepth(2);
      this.hoveredTowerRangeGraphics.setDepth(2.5);
      this.towerGraphics.setDepth(3);

      // Set up mouse interaction
      this.setupMouseInteraction();

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'TOWER_RENDERER_INIT_FAILED',
          message: 'Failed to initialize TowerRenderer',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public renderTower(tower: Tower): GameResult<boolean> {
    if (!this.towerGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'TowerRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      // Remove existing sprite if it exists
      const existingSprite = this.towerSprites.get(tower.id);
      if (existingSprite) {
        existingSprite.destroy();
      }

      // Calculate world position from grid position
      const worldPos = this.gridToWorldPosition(tower.position);
      const centerX = worldPos.x + GRID_CONFIG.TILE_SIZE / 2;
      const centerY = worldPos.y + GRID_CONFIG.TILE_SIZE / 2;

      // Create tower sprite as rectangle (simple visual for now)
      const towerSprite = this.scene.add.rectangle(
        centerX,
        centerY,
        GRID_CONFIG.TILE_SIZE - 4, // Leave 2px border
        GRID_CONFIG.TILE_SIZE - 4,
        this.getTowerColor(tower.towerType)
      );

      towerSprite.setDepth(3);
      towerSprite.setStrokeStyle(VISUAL_PROPS.STROKES.MEDIUM, COLORS.BLACK);

      // Make tower sprite interactive for hover effects
      towerSprite.setInteractive();
      
      // Add hover event listeners
      towerSprite.on('pointerover', () => {
        this.showTowerRangeOnHover(tower);
      });
      
      towerSprite.on('pointerout', () => {
        this.clearTowerRangeHover();
      });

      // Store sprite reference
      this.towerSprites.set(tower.id, towerSprite);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'TOWER_RENDER_FAILED',
          message: 'Failed to render tower',
          details: { 
            towerId: tower.id,
            error: error instanceof Error ? error.message : 'Unknown error' 
          },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public renderRangeIndicator(tower: Tower): GameResult<boolean> {
    if (!this.rangeGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'TowerRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      // Calculate world position from grid position
      const worldPos = this.gridToWorldPosition(tower.position);
      const centerX = worldPos.x + GRID_CONFIG.TILE_SIZE / 2;
      const centerY = worldPos.y + GRID_CONFIG.TILE_SIZE / 2;

      // Draw range circle
      this.rangeGraphics.fillStyle(
        TOWER_CONSTANTS.RANGE_INDICATOR_COLOR,
        TOWER_CONSTANTS.RANGE_INDICATOR_ALPHA
      );
      this.rangeGraphics.fillCircle(centerX, centerY, tower.stats.range);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'RANGE_RENDER_FAILED',
          message: 'Failed to render range indicator',
          details: { 
            towerId: tower.id,
            error: error instanceof Error ? error.message : 'Unknown error' 
          },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public showHoverRangePreview(position: Position, towerType: TowerType, isValid: boolean): GameResult<boolean> {
    if (!this.hoverRangeGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'TowerRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      // Clear previous hover range
      this.hoverRangeGraphics.clear();

      // Calculate world position from grid position
      const worldPos = this.gridToWorldPosition(position);
      const centerX = worldPos.x + GRID_CONFIG.TILE_SIZE / 2;
      const centerY = worldPos.y + GRID_CONFIG.TILE_SIZE / 2;

      // Get tower stats for range
      const towerConfig = getTowerConfig(towerType);
      const range = towerConfig.stats.range;

      // Choose color based on validity
      const color = isValid ? TOWER_CONSTANTS.RANGE_INDICATOR_COLOR : TOWER_CONSTANTS.INVALID_PLACEMENT_COLOR;

      // Draw range circle with stroke
      this.hoverRangeGraphics.lineStyle(2, color, 0.8);
      this.hoverRangeGraphics.fillStyle(color, 0.2);
      this.hoverRangeGraphics.fillCircle(centerX, centerY, range);
      this.hoverRangeGraphics.strokeCircle(centerX, centerY, range);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'HOVER_RANGE_FAILED',
          message: 'Failed to show hover range preview',
          details: { 
            position: `(${position.x}, ${position.y})`,
            towerType,
            error: error instanceof Error ? error.message : 'Unknown error' 
          },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public clearHoverRangePreview(): GameResult<boolean> {
    if (!this.hoverRangeGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'TowerRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      this.hoverRangeGraphics.clear();
      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'CLEAR_HOVER_RANGE_FAILED',
          message: 'Failed to clear hover range preview',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public showTowerRangeOnHover(tower: Tower): GameResult<boolean> {
    if (!this.hoveredTowerRangeGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'TowerRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      // Clear previous hover range if showing different tower
      if (this.currentHoveredTower !== tower.id) {
        this.hoveredTowerRangeGraphics.clear();
        this.currentHoveredTower = tower.id;
      }

      // Calculate world position from grid position
      const worldPos = this.gridToWorldPosition(tower.position);
      const centerX = worldPos.x + GRID_CONFIG.TILE_SIZE / 2;
      const centerY = worldPos.y + GRID_CONFIG.TILE_SIZE / 2;

      // Draw range circle with stroke for hover effect
      this.hoveredTowerRangeGraphics.lineStyle(2, TOWER_CONSTANTS.RANGE_INDICATOR_COLOR, 0.8);
      this.hoveredTowerRangeGraphics.fillStyle(TOWER_CONSTANTS.RANGE_INDICATOR_COLOR, 0.15);
      this.hoveredTowerRangeGraphics.fillCircle(centerX, centerY, tower.stats.range);
      this.hoveredTowerRangeGraphics.strokeCircle(centerX, centerY, tower.stats.range);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'TOWER_HOVER_RANGE_FAILED',
          message: 'Failed to show tower hover range',
          details: { 
            towerId: tower.id,
            error: error instanceof Error ? error.message : 'Unknown error' 
          },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public clearTowerRangeHover(): GameResult<boolean> {
    if (!this.hoveredTowerRangeGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'TowerRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      this.hoveredTowerRangeGraphics.clear();
      this.currentHoveredTower = null;
      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'CLEAR_TOWER_HOVER_RANGE_FAILED',
          message: 'Failed to clear tower hover range',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public flashTowerFiring(towerId: string): GameResult<boolean> {
    const sprite = this.towerSprites.get(towerId);
    if (!sprite) {
      return {
        success: false,
        error: {
          code: 'TOWER_SPRITE_NOT_FOUND',
          message: `Tower sprite for ID ${towerId} not found`,
          details: { towerId },
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      // Stop any existing fire animation
      const existingTween = this.towerFireTweens.get(towerId);
      if (existingTween) {
        existingTween.destroy();
      }

      // Create flash effect with scale and color change
      const originalScale = sprite.scaleX;
      const originalColor = sprite.fillColor;
      
      const flashTween = this.scene.tweens.add({
        targets: sprite,
        scaleX: originalScale * 1.2,
        scaleY: originalScale * 1.2,
        duration: 100,
        ease: 'Power2',
        yoyo: true,
        onStart: () => {
          sprite.setFillStyle(COLORS.TOWERS.FIRING_FLASH);
        },
        onComplete: () => {
          sprite.setFillStyle(originalColor); // Restore original color
          sprite.setScale(originalScale); // Ensure scale is restored
          this.towerFireTweens.delete(towerId);
        }
      });

      this.towerFireTweens.set(towerId, flashTween);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'TOWER_FIRE_FLASH_FAILED',
          message: `Failed to flash tower ${towerId} for firing`,
          details: { 
            towerId,
            error: error instanceof Error ? error.message : 'Unknown error' 
          },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public clearRangeIndicators(): GameResult<boolean> {
    if (!this.rangeGraphics) {
      return {
        success: false,
        error: {
          code: 'RENDERER_NOT_INITIALIZED',
          message: 'TowerRenderer not initialized',
          details: {},
          timestamp: new Date().toISOString()
        }
      };
    }

    try {
      this.rangeGraphics.clear();
      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'CLEAR_RANGE_FAILED',
          message: 'Failed to clear range indicators',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public removeTower(towerId: string): GameResult<boolean> {
    try {
      const sprite = this.towerSprites.get(towerId);
      if (sprite) {
        sprite.destroy();
        this.towerSprites.delete(towerId);
      }

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'TOWER_REMOVAL_FAILED',
          message: 'Failed to remove tower visual',
          details: { 
            towerId,
            error: error instanceof Error ? error.message : 'Unknown error' 
          },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public updateState(newState: Partial<TowerState>): void {
    this.currentState = { ...this.currentState, ...newState };
  }

  public getState(): TowerState {
    return { ...this.currentState };
  }

  public worldToGridPosition(worldX: number, worldY: number): Position {
    return {
      x: Math.floor(worldX / GRID_CONFIG.TILE_SIZE),
      y: Math.floor(worldY / GRID_CONFIG.TILE_SIZE)
    };
  }

  public gridToWorldPosition(gridPos: Position): { x: number; y: number } {
    return {
      x: gridPos.x * GRID_CONFIG.TILE_SIZE,
      y: gridPos.y * GRID_CONFIG.TILE_SIZE
    };
  }

  public destroy(): void {
    // Destroy all tower sprites
    this.towerSprites.forEach(sprite => sprite.destroy());
    this.towerSprites.clear();

    // Destroy fire tweens
    this.towerFireTweens.forEach(tween => tween.destroy());
    this.towerFireTweens.clear();

    // Destroy graphics objects
    this.towerGraphics?.destroy();
    this.rangeGraphics?.destroy();
    this.hoverRangeGraphics?.destroy();
    this.hoveredTowerRangeGraphics?.destroy();
  }

  public enablePlacementMode(towerType: TowerType, onTowerPlaced: (position: Position, towerType: TowerType) => void): GameResult<boolean> {
    try {
      this.currentState.isPlacementMode = true;
      this.currentState.selectedTowerType = towerType;
      this.onTowerPlacedCallback = onTowerPlaced;

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'PLACEMENT_MODE_FAILED',
          message: 'Failed to enable placement mode',
          details: { 
            towerType,
            error: error instanceof Error ? error.message : 'Unknown error' 
          },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  public disablePlacementMode(): GameResult<boolean> {
    try {
      this.currentState.isPlacementMode = false;
      this.currentState.selectedTowerType = null;
      this.currentState.hoveredPosition = null;
      this.onTowerPlacedCallback = undefined;
      
      // Clear any hover preview
      this.clearHoverRangePreview();

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'DISABLE_PLACEMENT_FAILED',
          message: 'Failed to disable placement mode',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
          timestamp: new Date().toISOString()
        }
      };
    }
  }

  private setupMouseInteraction(): void {
    // Handle mouse movement for hover effects
    this.scene.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.currentState.isPlacementMode || !this.currentState.selectedTowerType) {
        return;
      }

      const gridPos = this.worldToGridPosition(pointer.x, pointer.y);
      
      // Check if position is valid for placement
      const positionCheck = this.gridService.isValidPosition(gridPos.x, gridPos.y);
      if (positionCheck.success && positionCheck.data) {
        // Only update if it's a different position
        if (!this.currentState.hoveredPosition || 
            this.currentState.hoveredPosition.x !== gridPos.x || 
            this.currentState.hoveredPosition.y !== gridPos.y) {
          
          this.currentState.hoveredPosition = gridPos;
          
          // Check if placement is valid (not on path, not occupied)
          const tileResult = this.gridService.getTileAt(gridPos.x, gridPos.y);
          const isValidPlacement = tileResult.success && tileResult.data && 
            (tileResult.data.tileType === 'empty');
          
          // Show range preview
          this.showHoverRangePreview(gridPos, this.currentState.selectedTowerType, isValidPlacement ?? false);
        }
      } else {
        // Clear hover preview if outside valid grid
        if (this.currentState.hoveredPosition) {
          this.currentState.hoveredPosition = null;
          this.clearHoverRangePreview();
        }
      }
    });

    // Handle clicks for tower placement
    this.scene.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (!this.currentState.isPlacementMode || 
          !this.currentState.selectedTowerType || 
          !this.currentState.hoveredPosition ||
          !this.onTowerPlacedCallback) {
        return;
      }

      const gridPos = this.worldToGridPosition(pointer.x, pointer.y);
      
      // Verify the click is on the currently hovered position
      if (this.currentState.hoveredPosition.x === gridPos.x && 
          this.currentState.hoveredPosition.y === gridPos.y) {
        
        // Check if placement is valid
        const tileResult = this.gridService.getTileAt(gridPos.x, gridPos.y);
        if (tileResult.success && tileResult.data && tileResult.data.tileType === 'empty') {
          // Trigger the placement callback
          this.onTowerPlacedCallback(gridPos, this.currentState.selectedTowerType);
        }
      }
    });

    // Clear hover preview when pointer leaves the scene
    this.scene.input.on('pointerout', () => {
      if (this.currentState.isPlacementMode && this.currentState.hoveredPosition) {
        this.currentState.hoveredPosition = null;
        this.clearHoverRangePreview();
      }
    });
  }

  private getTowerColor(towerType: TowerType): number {
    switch (towerType) {
      case 'basic':
        return COLORS.TOWERS.BASIC;
      case 'cannon':
        return COLORS.TOWERS.CANNON;
      case 'magic':
        return COLORS.TOWERS.MAGIC;
      case 'anti_air':
        return COLORS.TOWERS.ANTI_AIR;
      default:
        return COLORS.TOWERS.DEFAULT;
    }
  }
}