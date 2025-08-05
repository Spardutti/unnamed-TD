import Phaser from 'phaser';
import { SceneKeys } from './types/SceneTypes';
import { HealthCheckDisplay } from '../ui/components/HealthCheckDisplay';
import { ErrorHandler } from '../core/ErrorHandler';
import { GridService } from '../features/grid/services/GridService';
import { GridRenderer } from '../features/grid/services/GridRenderer';
import { TowerService } from '../features/towers/services/TowerService';
import { TowerRenderer } from '../features/towers/services/TowerRenderer';
import { TowerType } from '../features/towers/types/TowerTypes';

/**
 * Main game scene - currently empty placeholder
 */
export class GameScene extends Phaser.Scene {
  private healthCheck?: HealthCheckDisplay;
  private errorHandler: ErrorHandler;
  private errorUnsubscribe?: () => void;
  private gridService?: GridService;
  private gridRenderer?: GridRenderer | undefined;
  private towerService?: TowerService | undefined;
  private towerRenderer?: TowerRenderer | undefined;
  private debugText?: Phaser.GameObjects.Text;
  private towerPlacementText?: Phaser.GameObjects.Text;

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

    // Initialize tower system
    this.initializeTowerSystem();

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

    // Add tower placement status text
    this.towerPlacementText = this.add.text(
      50,
      575,
      'Press B for Basic, C for Cannon, M for Magic, A for Anti-Air, ESC to cancel',
      {
        fontSize: '16px',
        color: '#cccccc',
        fontFamily: 'Arial'
      }
    );

    // Add back to menu button
    const backButton = this.add.text(
      50,
      600,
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

    // Set up keyboard controls for tower placement
    this.setupKeyboardControls();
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

  private initializeTowerSystem(): void {
    if (!this.gridService) {
      this.errorHandler.logError('Grid service not available for tower system', 'Tower System');
      return;
    }

    try {
      // Create tower service
      this.towerService = new TowerService();
      this.towerService.setGridService(this.gridService);

      // Create tower renderer
      this.towerRenderer = new TowerRenderer(this, this.gridService);
      const rendererInitResult = this.towerRenderer.initialize();
      
      if (!rendererInitResult.success) {
        this.errorHandler.logError(rendererInitResult.error!.message, 'Tower Renderer Initialization');
        return;
      }

      console.log('Tower system initialized successfully');
    } catch (error) {
      this.errorHandler.logError('Failed to initialize tower system', 'Tower System', error instanceof Error ? error : undefined);
    }
  }

  private setupKeyboardControls(): void {
    // Set up keyboard input
    this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyB':
          this.startTowerPlacement(TowerType.BASIC);
          break;
        case 'KeyC':
          this.startTowerPlacement(TowerType.CANNON);
          break;
        case 'KeyM':
          this.startTowerPlacement(TowerType.MAGIC);
          break;
        case 'KeyA':
          this.startTowerPlacement(TowerType.ANTI_AIR);
          break;
        case 'Escape':
          this.cancelTowerPlacement();
          break;
      }
    });
  }

  private startTowerPlacement(towerType: TowerType): void {
    if (!this.towerRenderer || !this.towerService) {
      return;
    }

    // Enable placement mode with callback
    const result = this.towerRenderer.enablePlacementMode(towerType, (position, type) => {
      this.placeTower(position, type);
    });

    if (result.success && this.towerPlacementText) {
      this.towerPlacementText.setText(`Placing ${towerType} tower - Click to place, ESC to cancel`);
      this.towerPlacementText.setStyle({ color: '#00ff00' });
    }
  }

  private cancelTowerPlacement(): void {
    if (!this.towerRenderer) {
      return;
    }

    const result = this.towerRenderer.disablePlacementMode();
    
    if (result.success && this.towerPlacementText) {
      this.towerPlacementText.setText('Press B for Basic, C for Cannon, M for Magic, A for Anti-Air, ESC to cancel');
      this.towerPlacementText.setStyle({ color: '#cccccc' });
    }
  }

  private placeTower(position: { x: number; y: number }, towerType: TowerType): void {
    if (!this.towerService || !this.towerRenderer) {
      return;
    }

    // Create tower using TowerService
    const createResult = this.towerService.createTower(towerType, position);
    
    if (createResult.success && createResult.data) {
      // Render the tower
      const renderResult = this.towerRenderer.renderTower(createResult.data);
      
      if (renderResult.success) {
        // Update placement text
        if (this.towerPlacementText) {
          this.towerPlacementText.setText(`${towerType} tower placed! Press B/C/M/A for more towers, ESC to cancel`);
          this.towerPlacementText.setStyle({ color: '#00ff00' });
        }
        
        console.log(`Tower placed at (${position.x}, ${position.y})`);
      } else {
        this.errorHandler.logError(renderResult.error!.message, 'Tower Rendering');
      }
    } else {
      // Show error message
      if (this.towerPlacementText) {
        this.towerPlacementText.setText(`Cannot place tower: ${createResult.error?.message || 'Unknown error'}`);
        this.towerPlacementText.setStyle({ color: '#ff0000' });
        
        // Reset message after 2 seconds
        this.time.delayedCall(2000, () => {
          if (this.towerPlacementText) {
            this.towerPlacementText.setText('Press B for Basic, C for Cannon, M for Magic, A for Anti-Air, ESC to cancel');
            this.towerPlacementText.setStyle({ color: '#cccccc' });
          }
        });
      }
    }
  }

  shutdown(): void {
    // Clean up tower renderer
    if (this.towerRenderer) {
      this.towerRenderer.destroy();
      this.towerRenderer = undefined;
    }

    // Clean up grid renderer
    if (this.gridRenderer) {
      this.gridRenderer.destroy();
      this.gridRenderer = undefined;
    }

    // Clean up services
    this.towerService = undefined;

    // Unsubscribe from error events
    if (this.errorUnsubscribe) {
      this.errorUnsubscribe();
    }
  }
}