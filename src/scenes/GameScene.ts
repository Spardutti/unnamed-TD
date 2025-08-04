import Phaser from 'phaser';
import { SceneKeys } from './types/SceneTypes';

/**
 * Main game scene - currently empty placeholder
 */
export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: SceneKeys.GAME });
  }

  create(): void {
    console.log('GameScene created');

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

    // Add debug display
    this.add.text(10, 10, 'Game Running - Game Scene', {
      fontSize: '16px',
      color: '#00ff00'
    });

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
}