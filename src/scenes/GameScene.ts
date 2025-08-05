import Phaser from 'phaser';
import { SceneKeys } from './types/SceneTypes';
import { HealthCheckDisplay } from '../ui/components/HealthCheckDisplay';
import { ErrorHandler } from '../core/ErrorHandler';

/**
 * Main game scene - currently empty placeholder
 */
export class GameScene extends Phaser.Scene {
  private healthCheck?: HealthCheckDisplay;
  private errorHandler: ErrorHandler;
  private errorUnsubscribe?: () => void;

  constructor() {
    super({ key: SceneKeys.GAME });
    this.errorHandler = ErrorHandler.getInstance();
  }

  create(): void {
    console.log('GameScene created');

    // Add health check display
    this.healthCheck = new HealthCheckDisplay(this, 10, 10);

    // Subscribe to error events
    this.errorUnsubscribe = this.errorHandler.onError((error) => {
      this.healthCheck?.updateStatus(true, error.message);
    });

    // Add title
    this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY - 50,
      'Game Scene',
      {
        fontSize: '36px',
        color: '#ffffff',
        fontFamily: 'Arial'
      }
    ).setOrigin(0.5);

    // Add placeholder text
    this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 50,
      'Game will be implemented here',
      {
        fontSize: '18px',
        color: '#cccccc',
        fontFamily: 'Arial'
      }
    ).setOrigin(0.5);

    // Add back to menu button for testing
    const backButton = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 150,
      'Back to Menu',
      {
        fontSize: '20px',
        color: '#4a90e2',
        fontFamily: 'Arial'
      }
    ).setOrigin(0.5);

    backButton.setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.scene.start(SceneKeys.MAIN_MENU);
      })
      .on('pointerover', () => {
        backButton.setStyle({ color: '#357abd' });
      })
      .on('pointerout', () => {
        backButton.setStyle({ color: '#4a90e2' });
      });
  }

  shutdown(): void {
    // Unsubscribe from error events
    if (this.errorUnsubscribe) {
      this.errorUnsubscribe();
    }
  }
}