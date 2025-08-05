import Phaser from 'phaser';
import { TIME_UTILS } from '../../shared/configs/TimingConfig';
import { COLORS, VISUAL_PROPS } from '../../shared/configs/VisualConfig';

/**
 * Health check display component that shows system status
 */
export class HealthCheckDisplay extends Phaser.GameObjects.Container {
  private statusText: Phaser.GameObjects.Text;
  private fpsText: Phaser.GameObjects.Text;
  private background: Phaser.GameObjects.Rectangle;
  private errorCount: number = 0;
  private startTime: number;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);

    this.startTime = Date.now();

    // Create background
    this.background = scene.add.rectangle(0, 0, VISUAL_PROPS.SIZES.UI.HEALTH_CHECK_WIDTH, VISUAL_PROPS.SIZES.UI.HEALTH_CHECK_HEIGHT, COLORS.UI.BACKGROUND_OVERLAY, VISUAL_PROPS.ALPHA.HIGH);
    this.background.setOrigin(0, 0);
    this.add(this.background);

    // Create status text
    this.statusText = scene.add.text(10, 10, '🟢 Game Running', {
      fontSize: '14px',
      color: '#00ff00',
      fontFamily: 'monospace'
    });
    this.add(this.statusText);

    // Create FPS display
    this.fpsText = scene.add.text(10, 30, 'FPS: --', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'monospace'
    });
    this.add(this.fpsText);

    // Create uptime display
    const uptimeText = scene.add.text(10, 50, 'Uptime: 0s', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'monospace'
    });
    this.add(uptimeText);

    // Update displays
    scene.time.addEvent({
      delay: 100,
      loop: true,
      callback: () => {
        // Update FPS
        const fps = Math.round(scene.game.loop.actualFps);
        this.fpsText.setText(`FPS: ${fps}`);
        
        // Update FPS color based on performance
        if (fps >= 55) {
          this.fpsText.setColor('#00ff00');
        } else if (fps >= 30) {
          this.fpsText.setColor('#ffff00');
        } else {
          this.fpsText.setColor('#ff0000');
        }

        // Update uptime
        const uptime = Math.floor(TIME_UTILS.msToSeconds(Date.now() - this.startTime));
        uptimeText.setText(`Uptime: ${uptime}s`);
      }
    });

    scene.add.existing(this);
  }

  /**
   * Update status based on errors
   */
  public updateStatus(hasError: boolean, errorMessage?: string): void {
    if (hasError) {
      this.errorCount++;
      this.statusText.setText(`🔴 Error: ${errorMessage || 'Unknown'}`);
      this.statusText.setColor('#ff0000');
    } else {
      this.statusText.setText('🟢 Game Running');
      this.statusText.setColor('#00ff00');
    }
  }

  /**
   * Get current error count
   */
  public getErrorCount(): number {
    return this.errorCount;
  }
}