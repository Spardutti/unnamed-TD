import Phaser from 'phaser';
import { SceneKeys } from './types/SceneTypes';
import { HealthCheckDisplay } from '../ui/components/HealthCheckDisplay';
import { ErrorHandler } from '../core/ErrorHandler';
import { GridService } from '../features/grid/services/GridService';
import { GridRenderer } from '../features/grid/services/GridRenderer';

/**
 * Main game scene - currently empty placeholder
 */
export class GameScene extends Phaser.Scene {
  private healthCheck?: HealthCheckDisplay;
  private errorHandler: ErrorHandler;
  private errorUnsubscribe?: () => void;
  private gridService?: GridService;
  private gridRenderer?: GridRenderer | undefined;
  private debugText?: Phaser.GameObjects.Text;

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

    // Initialize grid system
    this.initializeGrid();

    // Add title
    this.add.text(
      50,
      520,
      'Grid-Based Map System',
      {
        fontSize: '24px',
        color: '#ffffff',
        fontFamily: 'Arial'
      }
    );

    // Add debug text for grid position
    this.debugText = this.add.text(
      50,
      550,
      'Grid Position: (0, 0)',
      {
        fontSize: '16px',
        color: '#cccccc',
        fontFamily: 'Arial'
      }
    );

    // Add back to menu button
    const backButton = this.add.text(
      50,
      580,
      'Back to Menu',
      {
        fontSize: '18px',
        color: '#4a90e2',
        fontFamily: 'Arial'
      }
    );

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

    // Set up mouse position tracking for debug display
    this.setupMouseTracking();
  }

  private initializeGrid(): void {
    try {
      // Create grid service and initialize with path
      this.gridService = new GridService();
      const initResult = this.gridService.initializeGridWithPath();
      
      if (!initResult.success) {
        this.errorHandler.logError(initResult.error!.message, 'Grid Initialization');
        return;
      }

      // Create grid renderer
      this.gridRenderer = new GridRenderer(this, this.gridService);
      const rendererInitResult = this.gridRenderer.initialize();
      
      if (!rendererInitResult.success) {
        this.errorHandler.logError(rendererInitResult.error!.message, 'Grid Renderer Initialization');
        return;
      }

      // Draw the grid and tiles
      const gridDrawResult = this.gridRenderer.drawGrid();
      if (!gridDrawResult.success) {
        this.errorHandler.logError(gridDrawResult.error!.message, 'Grid Drawing');
        return;
      }

      const tilesDrawResult = this.gridRenderer.drawTiles();
      if (!tilesDrawResult.success) {
        this.errorHandler.logError(tilesDrawResult.error!.message, 'Tiles Drawing');
        return;
      }

      console.log('Grid system initialized successfully');
    } catch (error) {
      this.errorHandler.logError('Failed to initialize grid system', 'Grid System', error instanceof Error ? error : undefined);
    }
  }

  private setupMouseTracking(): void {
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.gridRenderer && this.debugText) {
        const gridPos = this.gridRenderer.worldToGridPosition(pointer.x, pointer.y);
        this.debugText.setText(`Grid Position: (${gridPos.x}, ${gridPos.y})`);
      }
    });
  }

  shutdown(): void {
    // Clean up grid renderer
    if (this.gridRenderer) {
      this.gridRenderer.destroy();
      this.gridRenderer = undefined;
    }

    // Unsubscribe from error events
    if (this.errorUnsubscribe) {
      this.errorUnsubscribe();
    }
  }
}