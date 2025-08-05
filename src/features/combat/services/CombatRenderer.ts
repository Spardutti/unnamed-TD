import Phaser from 'phaser';
import type { GameError, GameResult } from '../../../shared/types/SharedTypes';
import type { Position } from '../../grid/types/GridTypes';
import type { Projectile } from '../types/CombatTypes';
import { PROJECTILE_CONFIG } from '../configs/ProjectileConfig';
import { COLORS, VISUAL_PROPS } from '../../../shared/configs/VisualConfig';
import { ANIMATION_TIMINGS } from '../../../shared/configs/TimingConfig';

export class CombatRenderer {
  private scene: Phaser.Scene;
  private projectileSprites: Map<string, Phaser.GameObjects.Arc>;
  private damageTexts: Map<string, Phaser.GameObjects.Text>;
  private healthBars: Map<string, { background: Phaser.GameObjects.Rectangle; fill: Phaser.GameObjects.Rectangle }>;
  private nextDamageTextId = 1;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.projectileSprites = new Map();
    this.damageTexts = new Map();
    this.healthBars = new Map();
  }

  public renderProjectile(projectile: Projectile): GameResult<boolean> {
    try {
      const existingSprite = this.projectileSprites.get(projectile.id);
      if (existingSprite) {
        existingSprite.destroy();
      }

      const config = PROJECTILE_CONFIG[projectile.projectileType];
      
      const projectileSprite = this.scene.add.arc(
        projectile.position.x,
        projectile.position.y,
        config.visualProperties.size,
        0,
        360,
        false,
        config.visualProperties.color
      );

      projectileSprite.setDepth(5);
      projectileSprite.setStrokeStyle(VISUAL_PROPS.STROKES.THIN, COLORS.BLACK);

      this.projectileSprites.set(projectile.id, projectileSprite);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'PROJECTILE_RENDER_FAILED',
        message: `Failed to render projectile ${projectile.id}`,
        details: { 
          projectileId: projectile.id,
          projectileType: projectile.projectileType,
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

  public updateProjectilePosition(projectileId: string, newPosition: Position): GameResult<boolean> {
    const sprite = this.projectileSprites.get(projectileId);
    if (!sprite) {
      const gameError: GameError = {
        code: 'PROJECTILE_SPRITE_NOT_FOUND',
        message: `Projectile sprite for ID ${projectileId} not found`,
        details: { projectileId },
        timestamp: new Date().toISOString()
      };
      
      return {
        success: false,
        error: gameError
      };
    }

    try {
      sprite.setPosition(newPosition.x, newPosition.y);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'PROJECTILE_POSITION_UPDATE_FAILED',
        message: `Failed to update position for projectile ${projectileId}`,
        details: { 
          projectileId,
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

  public removeProjectile(projectileId: string): GameResult<boolean> {
    try {
      const sprite = this.projectileSprites.get(projectileId);
      if (sprite) {
        sprite.destroy();
        this.projectileSprites.delete(projectileId);
      }

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'PROJECTILE_REMOVAL_FAILED',
        message: `Failed to remove projectile visual ${projectileId}`,
        details: { 
          projectileId,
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

  public showDamageNumber(position: Position, damage: number, isCritical: boolean = false): GameResult<boolean> {
    try {
      const damageTextId = `damage_${this.nextDamageTextId++}`;
      
      const textColor = isCritical ? '#ff4444' : '#ffcc00';
      const fontSize = isCritical ? '18px' : '14px';
      
      const damageText = this.scene.add.text(
        position.x,
        position.y - 20,
        damage.toString(),
        {
          fontSize,
          color: textColor,
          fontStyle: 'bold',
          stroke: '#000000',
          strokeThickness: 2
        }
      );

      damageText.setDepth(10);
      damageText.setOrigin(0.5, 0.5);
      
      this.damageTexts.set(damageTextId, damageText);

      this.scene.tweens.add({
        targets: damageText,
        y: position.y - 60,
        alpha: 0,
        duration: ANIMATION_TIMINGS.COMBAT.DAMAGE_NUMBER_DURATION,
        ease: 'Power2',
        onComplete: () => {
          damageText.destroy();
          this.damageTexts.delete(damageTextId);
        }
      });

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'DAMAGE_NUMBER_DISPLAY_FAILED',
        message: 'Failed to display damage number',
        details: { 
          position: `(${position.x}, ${position.y})`,
          damage,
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

  public createHealthBar(enemyId: string, position: Position, currentHp: number, maxHp: number): GameResult<boolean> {
    try {
      this.removeHealthBar(enemyId);

      const barWidth = 30;
      const barHeight = 4;
      const offsetY = -20;

      const background = this.scene.add.rectangle(
        position.x,
        position.y + offsetY,
        barWidth,
        barHeight,
        COLORS.HEALTH.BACKGROUND
      );
      background.setDepth(6);
      background.setStrokeStyle(VISUAL_PROPS.STROKES.THIN, COLORS.BLACK);

      const healthPercentage = currentHp / maxHp;
      const fillWidth = Math.max(0, barWidth * healthPercentage);
      
      const fillColor = healthPercentage > 0.6 ? COLORS.HEALTH.HIGH : 
                       healthPercentage > 0.3 ? COLORS.HEALTH.MEDIUM : 
                       COLORS.HEALTH.LOW;

      const fill = this.scene.add.rectangle(
        position.x - (barWidth - fillWidth) / 2,
        position.y + offsetY,
        fillWidth,
        barHeight,
        fillColor
      );
      fill.setDepth(7);
      fill.setOrigin(0, 0.5);

      this.healthBars.set(enemyId, { background, fill });

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'HEALTH_BAR_CREATION_FAILED',
        message: `Failed to create health bar for enemy ${enemyId}`,
        details: { 
          enemyId,
          currentHp,
          maxHp,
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

  public updateHealthBar(enemyId: string, position: Position, currentHp: number, maxHp: number): GameResult<boolean> {
    const healthBar = this.healthBars.get(enemyId);
    if (!healthBar) {
      return this.createHealthBar(enemyId, position, currentHp, maxHp);
    }

    try {
      const barWidth = 30;
      const offsetY = -20;

      healthBar.background.setPosition(position.x, position.y + offsetY);

      const healthPercentage = Math.max(0, currentHp / maxHp);
      const fillWidth = Math.max(0, barWidth * healthPercentage);
      
      const fillColor = healthPercentage > 0.6 ? COLORS.HEALTH.HIGH : 
                       healthPercentage > 0.3 ? COLORS.HEALTH.MEDIUM : 
                       COLORS.HEALTH.LOW;

      healthBar.fill.setPosition(position.x - (barWidth - fillWidth) / 2, position.y + offsetY);
      healthBar.fill.setSize(fillWidth, 4);
      healthBar.fill.setFillStyle(fillColor);

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'HEALTH_BAR_UPDATE_FAILED',
        message: `Failed to update health bar for enemy ${enemyId}`,
        details: { 
          enemyId,
          currentHp,
          maxHp,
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

  public removeHealthBar(enemyId: string): GameResult<boolean> {
    try {
      const healthBar = this.healthBars.get(enemyId);
      if (healthBar) {
        healthBar.background.destroy();
        healthBar.fill.destroy();
        this.healthBars.delete(enemyId);
      }

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'HEALTH_BAR_REMOVAL_FAILED',
        message: `Failed to remove health bar for enemy ${enemyId}`,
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

  public showEnemyDeathEffect(position: Position): GameResult<boolean> {
    try {
      const particles: Phaser.GameObjects.Arc[] = [];
      const particleCount = 8;
      
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const particle = this.scene.add.arc(
          position.x,
          position.y,
          3,
          0,
          360,
          false,
          COLORS.COMBAT.DEATH_EFFECT
        );
        particle.setDepth(8);
        
        particles.push(particle);

        const distance = 30;
        const targetX = position.x + Math.cos(angle) * distance;
        const targetY = position.y + Math.sin(angle) * distance;

        this.scene.tweens.add({
          targets: particle,
          x: targetX,
          y: targetY,
          alpha: 0,
          scale: 0.5,
          duration: 500,
          ease: 'Power2',
          onComplete: () => {
            particle.destroy();
          }
        });
      }

      return {
        success: true,
        data: true
      };
    } catch (error) {
      const gameError: GameError = {
        code: 'DEATH_EFFECT_FAILED',
        message: 'Failed to show enemy death effect',
        details: { 
          position: `(${position.x}, ${position.y})`,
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

  public destroy(): void {
    this.projectileSprites.forEach(sprite => sprite.destroy());
    this.projectileSprites.clear();
    
    this.damageTexts.forEach(text => text.destroy());
    this.damageTexts.clear();
    
    this.healthBars.forEach(healthBar => {
      healthBar.background.destroy();
      healthBar.fill.destroy();
    });
    this.healthBars.clear();
  }
}