import Phaser from 'phaser';
import type { GameError, GameResult } from '../../../shared/types/SharedTypes';
import { GRID_CONFIG } from '../../grid/configs/GridConfig';
import type { Enemy, EnemyType, Position } from '../types/EnemyTypes';
import { COLORS, VISUAL_PROPS } from '../../../shared/configs/VisualConfig';

export class EnemyRenderer {
  private scene: Phaser.Scene;
  private enemySprites: Map<string, Phaser.GameObjects.Rectangle>;
  private enemyTweens: Map<string, Phaser.Tweens.Tween>;
  private enemyHighlights: Map<string, Phaser.GameObjects.Graphics>;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.enemySprites = new Map();
    this.enemyTweens = new Map();
    this.enemyHighlights = new Map();
  }

  public renderEnemy(enemy: Enemy): GameResult<boolean> {
    try {
      const existingSprite = this.enemySprites.get(enemy.id);
      if (existingSprite) {
        existingSprite.destroy();
      }

      const worldPos = this.gridToWorldPosition(enemy.position);
      const centerX = worldPos.x + GRID_CONFIG.TILE_SIZE / 2;
      const centerY = worldPos.y + GRID_CONFIG.TILE_SIZE / 2;

      const enemySprite = this.scene.add.rectangle(
        centerX,
        centerY,
        this.getEnemySize(enemy.enemyType),
        this.getEnemySize(enemy.enemyType),
        this.getEnemyColor(enemy.enemyType)
      );

      enemySprite.setDepth(4);
      enemySprite.setStrokeStyle(VISUAL_PROPS.STROKES.THIN, COLORS.BLACK);

      this.enemySprites.set(enemy.id, enemySprite);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_RENDER_FAILED',
        message: `Failed to render enemy ${enemy.id}`,
        details: { 
          enemyId: enemy.id,
          enemyType: enemy.enemyType,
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

  public updateEnemyPosition(enemy: Enemy, newPosition: Position): GameResult<boolean> {
    const sprite = this.enemySprites.get(enemy.id);
    if (!sprite) {
      const gameError: GameError = {
        code: 'ENEMY_SPRITE_NOT_FOUND',
        message: `Enemy sprite for ID ${enemy.id} not found`,
        details: { enemyId: enemy.id },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    try {
      const worldPos = this.gridToWorldPosition(newPosition);
      const centerX = worldPos.x + GRID_CONFIG.TILE_SIZE / 2;
      const centerY = worldPos.y + GRID_CONFIG.TILE_SIZE / 2;

      sprite.setPosition(centerX, centerY);
      
      // Update highlight position if present
      this.updateHighlightPosition(enemy.id);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_POSITION_UPDATE_FAILED',
        message: `Failed to update position for enemy ${enemy.id}`,
        details: { 
          enemyId: enemy.id,
          newPosition: `(${newPosition.x}, ${newPosition.y})`,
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

  public animateEnemyMovement(enemy: Enemy, targetPosition: Position, duration: number): GameResult<boolean> {
    const sprite = this.enemySprites.get(enemy.id);
    if (!sprite) {
      const gameError: GameError = {
        code: 'ENEMY_SPRITE_NOT_FOUND',
        message: `Enemy sprite for ID ${enemy.id} not found`,
        details: { enemyId: enemy.id },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    try {
      const existingTween = this.enemyTweens.get(enemy.id);
      if (existingTween) {
        existingTween.destroy();
      }

      const worldPos = this.gridToWorldPosition(targetPosition);
      const centerX = worldPos.x + GRID_CONFIG.TILE_SIZE / 2;
      const centerY = worldPos.y + GRID_CONFIG.TILE_SIZE / 2;

      const tween = this.scene.tweens.add({
        targets: sprite,
        x: centerX,
        y: centerY,
        duration: duration,
        ease: 'Linear',
        onComplete: () => {
          this.enemyTweens.delete(enemy.id);
        }
      });

      this.enemyTweens.set(enemy.id, tween);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_ANIMATION_FAILED',
        message: `Failed to animate enemy ${enemy.id}`,
        details: { 
          enemyId: enemy.id,
          targetPosition: `(${targetPosition.x}, ${targetPosition.y})`,
          duration,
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

  public updateEnemyDirection(enemy: Enemy, direction: { x: number; y: number }): GameResult<boolean> {
    const sprite = this.enemySprites.get(enemy.id);
    if (!sprite) {
      const gameError: GameError = {
        code: 'ENEMY_SPRITE_NOT_FOUND',
        message: `Enemy sprite for ID ${enemy.id} not found`,
        details: { enemyId: enemy.id },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    try {
      let rotation = 0;
      
      if (direction.x > 0) {
        rotation = 0;
      } else if (direction.x < 0) {
        rotation = Math.PI;
      } else if (direction.y > 0) {
        rotation = Math.PI / 2;
      } else if (direction.y < 0) {
        rotation = -Math.PI / 2;
      }

      sprite.setRotation(rotation);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_DIRECTION_UPDATE_FAILED',
        message: `Failed to update direction for enemy ${enemy.id}`,
        details: { 
          enemyId: enemy.id,
          direction: `(${direction.x}, ${direction.y})`,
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

  public updateEnemyHealth(enemy: Enemy): GameResult<boolean> {
    const sprite = this.enemySprites.get(enemy.id);
    if (!sprite) {
      const gameError: GameError = {
        code: 'ENEMY_SPRITE_NOT_FOUND',
        message: `Enemy sprite for ID ${enemy.id} not found`,
        details: { enemyId: enemy.id },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    try {
      const healthPercentage = enemy.currentHp / enemy.stats.maxHp;
      const alpha = Math.max(0.3, healthPercentage);
      
      sprite.setAlpha(alpha);

      if (healthPercentage < 0.3) {
        sprite.setFillStyle(COLORS.ENEMIES.DAMAGED);
      } else if (healthPercentage < 0.6) {
        sprite.setFillStyle(COLORS.ENEMIES.CRITICAL);
      } else {
        sprite.setFillStyle(this.getEnemyColor(enemy.enemyType));
      }

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_HEALTH_UPDATE_FAILED',
        message: `Failed to update health display for enemy ${enemy.id}`,
        details: { 
          enemyId: enemy.id,
          currentHp: enemy.currentHp,
          maxHp: enemy.stats.maxHp,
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

  public removeEnemy(enemyId: string): GameResult<boolean> {
    try {
      const sprite = this.enemySprites.get(enemyId);
      if (sprite) {
        sprite.destroy();
        this.enemySprites.delete(enemyId);
      }

      const tween = this.enemyTweens.get(enemyId);
      if (tween) {
        tween.destroy();
        this.enemyTweens.delete(enemyId);
      }

      // Clean up highlight
      this.removeEnemyHighlight(enemyId);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'ENEMY_REMOVAL_FAILED',
        message: `Failed to remove enemy visual ${enemyId}`,
        details: { 
          enemyId,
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

  public getAllEnemySprites(): Map<string, Phaser.GameObjects.Rectangle> {
    return new Map(this.enemySprites);
  }

  public hasEnemySprite(enemyId: string): boolean {
    return this.enemySprites.has(enemyId);
  }

  public highlightEnemyInRange(enemyId: string): GameResult<boolean> {
    const sprite = this.enemySprites.get(enemyId);
    if (!sprite) {
      return { success: false, error: { code: 'ENEMY_SPRITE_NOT_FOUND', message: `Enemy sprite for ID ${enemyId} not found`, details: { enemyId }, timestamp: new Date().toISOString() } };
    }

    try {
      // Remove existing highlight if present
      const existingHighlight = this.enemyHighlights.get(enemyId);
      if (existingHighlight) {
        existingHighlight.destroy();
      }

      // Create red glow effect around enemy
      const highlight = this.scene.add.graphics();
      highlight.setPosition(sprite.x, sprite.y);
      highlight.lineStyle(VISUAL_PROPS.HIGHLIGHTS.OUTLINE_WIDTH, COLORS.ENEMIES.HIGHLIGHT_OUTLINE, VISUAL_PROPS.ALPHA.HIGH);
      highlight.strokeCircle(0, 0, sprite.displayWidth / 2 + 5);
      highlight.setDepth(3.5); // Between enemies and UI

      this.enemyHighlights.set(enemyId, highlight);

      return { success: true, data: true };
    } catch (error) {
      return { success: false, error: { code: 'ENEMY_HIGHLIGHT_FAILED', message: `Failed to highlight enemy ${enemyId}`, details: { enemyId, error: error instanceof Error ? error.message : 'Unknown error' }, timestamp: new Date().toISOString() } };
    }
  }

  public removeEnemyHighlight(enemyId: string): GameResult<boolean> {
    try {
      const highlight = this.enemyHighlights.get(enemyId);
      if (highlight) {
        highlight.destroy();
        this.enemyHighlights.delete(enemyId);
      }
      return { success: true, data: true };
    } catch (error) {
      return { success: false, error: { code: 'ENEMY_HIGHLIGHT_REMOVAL_FAILED', message: `Failed to remove highlight for enemy ${enemyId}`, details: { enemyId, error: error instanceof Error ? error.message : 'Unknown error' }, timestamp: new Date().toISOString() } };
    }
  }

  public updateHighlightPosition(enemyId: string): GameResult<boolean> {
    const sprite = this.enemySprites.get(enemyId);
    const highlight = this.enemyHighlights.get(enemyId);
    
    if (sprite && highlight) {
      try {
        highlight.setPosition(sprite.x, sprite.y);
        return { success: true, data: true };
      } catch (error) {
        return { success: false, error: { code: 'HIGHLIGHT_POSITION_UPDATE_FAILED', message: `Failed to update highlight position for enemy ${enemyId}`, details: { enemyId, error: error instanceof Error ? error.message : 'Unknown error' }, timestamp: new Date().toISOString() } };
      }
    }
    
    return { success: true, data: true };
  }

  public destroy(): void {
    this.enemySprites.forEach(sprite => sprite.destroy());
    this.enemySprites.clear();
    
    this.enemyTweens.forEach(tween => tween.destroy());
    this.enemyTweens.clear();
    
    this.enemyHighlights.forEach(highlight => highlight.destroy());
    this.enemyHighlights.clear();
  }

  private gridToWorldPosition(gridPos: Position): { x: number; y: number } {
    return {
      x: gridPos.x * GRID_CONFIG.TILE_SIZE,
      y: gridPos.y * GRID_CONFIG.TILE_SIZE
    };
  }

  private getEnemyColor(enemyType: EnemyType): number {
    switch (enemyType) {
      case 'grunt':
        return COLORS.ENEMIES.GRUNT;
      case 'tank':
        return COLORS.ENEMIES.TANK;
      case 'runner':
        return COLORS.ENEMIES.RUNNER;
      case 'flyer':
        return COLORS.ENEMIES.FLYER;
      case 'swarm':
        return COLORS.ENEMIES.SWARM;
      default:
        return COLORS.ENEMIES.DEFAULT;
    }
  }

  private getEnemySize(enemyType: EnemyType): number {
    switch (enemyType) {
      case 'tank':
        return VISUAL_PROPS.SIZES.ENEMY.TANK;
      case 'runner':
        return VISUAL_PROPS.SIZES.ENEMY.RUNNER;
      case 'flyer':
        return VISUAL_PROPS.SIZES.ENEMY.FLYER;
      case 'swarm':
        return VISUAL_PROPS.SIZES.ENEMY.SWARM;
      case 'grunt':
      default:
        return VISUAL_PROPS.SIZES.ENEMY.GRUNT;
    }
  }
}