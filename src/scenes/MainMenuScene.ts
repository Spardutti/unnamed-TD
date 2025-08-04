import Phaser from 'phaser';
import { SceneKeys } from './types/SceneTypes';
import type { MenuButtonConfig } from './types/SceneTypes';

/**
 * Main menu scene with Start Game button
 */
export class MainMenuScene extends Phaser.Scene {

  constructor() {
    super({ key: SceneKeys.MAIN_MENU });
  }

  create(): void {
    console.log('MainMenuScene created');

    // Add title
    this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY - 100,
      'Tower Defense Game',
      {
        fontSize: '48px',
        color: '#ffffff',
        fontFamily: 'Arial'
      }
    ).setOrigin(0.5);

    // Create Start Game button
    this.createStartButton();

    // Add debug display
    this.add.text(10, 10, 'Game Running - Main Menu', {
      fontSize: '16px',
      color: '#00ff00'
    });
  }

  private createStartButton(): void {
    const buttonConfig: MenuButtonConfig = {
      text: 'Start Game',
      x: this.cameras.main.centerX,
      y: this.cameras.main.centerY + 50,
      width: 200,
      height: 60,
      backgroundColor: 0x4a90e2,
      textColor: '#ffffff'
    };

    // Create button background
    const buttonBg = this.add.rectangle(
      0, 0,
      buttonConfig.width,
      buttonConfig.height,
      buttonConfig.backgroundColor
    );

    // Create button text
    const buttonText = this.add.text(0, 0, buttonConfig.text, {
      fontSize: '24px',
      color: buttonConfig.textColor,
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    // Create container
    this.add.container(buttonConfig.x, buttonConfig.y, [buttonBg, buttonText]);

    // Make interactive
    buttonBg.setInteractive({ useHandCursor: true })
      .on('pointerdown', this.startGame, this)
      .on('pointerover', () => {
        buttonBg.setFillStyle(0x357abd);
      })
      .on('pointerout', () => {
        buttonBg.setFillStyle(buttonConfig.backgroundColor);
      });
  }

  private startGame(): void {
    console.log('Starting game...');
    this.scene.start(SceneKeys.GAME);
  }
}