import Phaser from 'phaser';
import type { Position } from '../types/SharedTypes';

/**
 * Base class for all game objects with common functionality
 */
export abstract class BaseGameObject extends Phaser.GameObjects.Container {
  protected entityId: string;
  protected entityType: string;

  constructor(scene: Phaser.Scene, x: number, y: number, entityType: string) {
    super(scene, x, y);
    
    this.entityId = this.generateId();
    this.entityType = entityType;
    
    // Add to scene
    scene.add.existing(this);
    
    // Initialize the object
    this.init();
  }

  protected abstract init(): void;

  public getId(): string {
    return this.entityId;
  }

  public getType(): string {
    return this.entityType;
  }

  public getPosition(): Position {
    return { x: this.x, y: this.y };
  }

  protected generateId(): string {
    return `${this.entityType}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  public override destroy(fromScene?: boolean): void {
    this.cleanup();
    super.destroy(fromScene);
  }

  protected abstract cleanup(): void;
}