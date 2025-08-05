import Phaser from 'phaser';
import { SceneKeys } from './types/SceneTypes';
import { HealthCheckDisplay } from '../ui/components/HealthCheckDisplay';
import { ErrorHandler } from '../core/ErrorHandler';
import { GridService } from '../features/grid/services/GridService';
import { GridRenderer } from '../features/grid/services/GridRenderer';
import { TowerService } from '../features/towers/services/TowerService';
import { TowerRenderer } from '../features/towers/services/TowerRenderer';
import { TowerType } from '../features/towers/types/TowerTypes';
import { EnemyService } from '../features/enemies/services/EnemyService';
import { EnemyRenderer } from '../features/enemies/services/EnemyRenderer';
import { EnemyType } from '../features/enemies/types/EnemyTypes';
import { CombatService } from '../features/combat/services/CombatService';
import { CombatRenderer } from '../features/combat/services/CombatRenderer';
import { ProjectileType } from '../features/combat/types/CombatTypes';
import { DebugLogger } from '../shared/utils/DebugLogger';
import { calculatePixelDistanceBetweenGridPositions, getEnemyPixelPosition } from '../shared/utils/CoordinateUtils';
import { ANIMATION_TIMINGS } from '../shared/configs/TimingConfig';
import { DEBUG_CONFIG } from '../shared/configs/MasterGameConfig';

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
  private enemyService?: EnemyService | undefined;
  private enemyRenderer?: EnemyRenderer | undefined;
  private combatService?: CombatService | undefined;
  private combatRenderer?: CombatRenderer | undefined;
  private debugText?: Phaser.GameObjects.Text;
  private towerPlacementText?: Phaser.GameObjects.Text;
  private enemySpawnText?: Phaser.GameObjects.Text;
  private activeEnemies: Map<string, any> = new Map();
  private debugLogger: DebugLogger;

  constructor() {
    super({ key: SceneKeys.GAME });
    this.errorHandler = ErrorHandler.getInstance();
    this.debugLogger = DebugLogger.getInstance();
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

    // Initialize enemy system
    this.initializeEnemySystem();

    // Initialize combat system
    this.initializeCombatSystem();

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

    // Add enemy spawn status text
    this.enemySpawnText = this.add.text(
      50,
      600,
      'Press 1-5 to spawn enemies: 1=Grunt, 2=Tank, 3=Runner, 4=Flyer, 5=Swarm',
      {
        fontSize: '16px',
        color: '#cccccc',
        fontFamily: 'Arial'
      }
    );

    // Add back to menu button
    const backButton = this.add.text(
      50,
      625,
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

    // Set up keyboard controls for tower placement and enemy spawning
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
        case 'Digit1':
          this.spawnEnemy(EnemyType.GRUNT);
          break;
        case 'Digit2':
          this.spawnEnemy(EnemyType.TANK);
          break;
        case 'Digit3':
          this.spawnEnemy(EnemyType.RUNNER);
          break;
        case 'Digit4':
          this.spawnEnemy(EnemyType.FLYER);
          break;
        case 'Digit5':
          this.spawnEnemy(EnemyType.SWARM);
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
        
        // Reset message after configured delay
        this.time.delayedCall(ANIMATION_TIMINGS.UI.MESSAGE_RESET_DELAY, () => {
          if (this.towerPlacementText) {
            this.towerPlacementText.setText('Press B for Basic, C for Cannon, M for Magic, A for Anti-Air, ESC to cancel');
            this.towerPlacementText.setStyle({ color: '#cccccc' });
          }
        });
      }
    }
  }

  private initializeEnemySystem(): void {
    if (!this.gridService) {
      this.errorHandler.logError('Grid service not available for enemy system', 'Enemy System');
      return;
    }

    try {
      // Create enemy service
      this.enemyService = new EnemyService();
      this.enemyService.setPathWaypoints(this.gridService.getPathWaypoints());

      // Create enemy renderer
      this.enemyRenderer = new EnemyRenderer(this);

      console.log('Enemy system initialized successfully');
    } catch (error) {
      this.errorHandler.logError('Failed to initialize enemy system', 'Enemy System', error instanceof Error ? error : undefined);
    }
  }

  private initializeCombatSystem(): void {
    try {
      // Create combat service
      this.combatService = new CombatService();

      // Create combat renderer
      this.combatRenderer = new CombatRenderer(this);

      console.log('Combat system initialized successfully');
    } catch (error) {
      this.errorHandler.logError('Failed to initialize combat system', 'Combat System', error instanceof Error ? error : undefined);
    }
  }

  private spawnEnemy(enemyType: EnemyType): void {
    if (!this.enemyService || !this.enemyRenderer || !this.gridService) {
      return;
    }

    try {
      // Get spawn position (first waypoint)
      const pathWaypoints = this.gridService.getPathWaypoints();
      if (pathWaypoints.length === 0) {
        this.errorHandler.logError('No path waypoints available for enemy spawning', 'Enemy Spawning');
        return;
      }

      const spawnPosition = pathWaypoints[0]!;
      
      // Create enemy
      const createResult = this.enemyService.createEnemy(enemyType, spawnPosition);
      
      if (createResult.success && createResult.data) {
        const enemy = createResult.data;
        
        // Render enemy
        const renderResult = this.enemyRenderer.renderEnemy(enemy);
        
        if (renderResult.success) {
          // Store active enemy for update loop
          this.activeEnemies.set(enemy.id, enemy);
          
          // Update spawn text
          if (this.enemySpawnText) {
            this.enemySpawnText.setText(`${enemyType} enemy spawned! Active enemies: ${this.activeEnemies.size}`);
            this.enemySpawnText.setStyle({ color: '#00ff00' });
            
            // Reset message after configured delay
            this.time.delayedCall(ANIMATION_TIMINGS.UI.MESSAGE_RESET_DELAY, () => {
              if (this.enemySpawnText) {
                this.enemySpawnText.setText('Press 1-5 to spawn enemies: 1=Grunt, 2=Tank, 3=Runner, 4=Flyer, 5=Swarm');
                this.enemySpawnText.setStyle({ color: '#cccccc' });
              }
            });
          }
          
          console.log(`Enemy ${enemyType} spawned at (${spawnPosition.x}, ${spawnPosition.y})`);
        } else {
          this.errorHandler.logError(renderResult.error!.message, 'Enemy Rendering');
        }
      } else {
        this.errorHandler.logError(createResult.error?.message || 'Unknown error', 'Enemy Creation');
      }
    } catch (error) {
      this.errorHandler.logError('Failed to spawn enemy', 'Enemy Spawning', error instanceof Error ? error : undefined);
    }
  }

  override update(_time: number, delta: number): void {
    if (!this.enemyService || !this.enemyRenderer) {
      return;
    }

    // Update all active enemies
    const enemiesToRemove: string[] = [];
    
    this.activeEnemies.forEach((_, enemyId) => {
      // Update enemy movement
      const moveResult = this.enemyService!.updateEnemyMovement(enemyId, delta);
      
      if (moveResult.success) {
        // Get updated enemy data
        const updatedEnemyResult = this.enemyService!.getEnemy(enemyId);
        if (updatedEnemyResult.success && updatedEnemyResult.data) {
          const updatedEnemy = updatedEnemyResult.data;
          // Update stored enemy reference
          this.activeEnemies.set(enemyId, updatedEnemy);
          
          // Update enemy position in renderer
          this.enemyRenderer!.updateEnemyPosition(updatedEnemy, moveResult.data!);
        }
        
        // Check if enemy reached base
        const reachedBaseResult = this.enemyService!.hasReachedBase(enemyId);
        if (reachedBaseResult.success && reachedBaseResult.data) {
          enemiesToRemove.push(enemyId);
          console.log(`Enemy ${enemyId} reached the base!`);
        }
      } else {
        this.errorHandler.logError(moveResult.error!.message, 'Enemy Movement');
        enemiesToRemove.push(enemyId);
      }
    });

    // Remove enemies that reached base or had errors
    enemiesToRemove.forEach(enemyId => {
      this.removeEnemy(enemyId);
    });

    // Update combat system
    this.updateCombat(delta);
  }

  private updateCombat(delta: number): void {
    if (!this.towerService || !this.enemyService || !this.combatService || !this.combatRenderer) {
      return;
    }

    // Get all towers and active enemies
    const towers = this.towerService.getAllTowers();
    const activeEnemies = this.enemyService.getAllActiveEnemies();

    // Update tower targeting and create projectiles
    towers.forEach(tower => {
      // Update tower targeting
      const targetingResult = this.towerService!.updateTowerTargeting(tower.id, activeEnemies);
      
      if (targetingResult.success && targetingResult.data) {
        // Get current tower data
        const towerDataResult = this.towerService!.getTower(tower.id);
        if (towerDataResult.success && towerDataResult.data) {
          const towerData = towerDataResult.data;
          
          // Highlight enemies in range
          const enemiesInRange = activeEnemies.filter(enemy => {
            const pixelDistance = calculatePixelDistanceBetweenGridPositions(
              towerData.position, 
              enemy.position
            );
            return pixelDistance <= towerData.stats.range;
          });
          
          // Update enemy highlighting
          activeEnemies.forEach(enemy => {
            const isInRange = enemiesInRange.some(e => e.id === enemy.id);
            if (isInRange) {
              this.enemyRenderer!.highlightEnemyInRange(enemy.id);
            } else {
              this.enemyRenderer!.removeEnemyHighlight(enemy.id);
            }
          });

          // Log enemies in range (rate limited)
          if (enemiesInRange.length > 0) {
            this.debugLogger.logOnce(
              `tower-${tower.id}-targeting`,
              `Tower ${tower.id} has ${enemiesInRange.length} enemies in range`,
              DEBUG_CONFIG.RATE_LIMIT_INTERVALS.TARGETING
            );
          }
        }

        // Check if tower can attack
        const attackResult = this.towerService!.canAttack(tower.id);
        
        // Debug cooldown info
        if (attackResult.success) {
          const { canAttack, cooldownRemaining } = attackResult.data!;
          if (!canAttack && cooldownRemaining > 0) {
            this.debugLogger.logOnce(
              `tower-${tower.id}-cooldown`,
              `Tower ${tower.id} on cooldown: ${Math.round(cooldownRemaining)}ms remaining`,
              DEBUG_CONFIG.RATE_LIMIT_INTERVALS.COOLDOWN
            );
          }
        }
        
        if (attackResult.success && attackResult.data!.canAttack) {
          // Get current tower data with target
          const towerDataResult = this.towerService!.getTower(tower.id);
          if (towerDataResult.success && towerDataResult.data!.targetEnemy) {
            const targetEnemy = activeEnemies.find(e => e.id === towerDataResult.data!.targetEnemy);
            
            if (targetEnemy) {
              // Log attack attempt
              this.debugLogger.logOnce(
                `tower-${tower.id}-attack`,
                `Tower ${tower.id} attacking enemy ${targetEnemy.id}`,
                DEBUG_CONFIG.RATE_LIMIT_INTERVALS.ATTACK
              );

              // Determine projectile type based on tower type
              const projectileType = this.getProjectileTypeForTower(tower.towerType);
              
              // Create projectile
              const projectileResult = this.combatService!.createProjectile(
                towerDataResult.data!,
                targetEnemy,
                projectileType
              );
              
              if (projectileResult.success && projectileResult.data) {
                // Mark tower as having attacked
                this.towerService!.initiateAttack(tower.id);
                
                // Visual feedback: Flash tower when firing
                this.towerRenderer!.flashTowerFiring(tower.id);
                
                // Render projectile
                const projectile = projectileResult.data.getProjectile();
                this.combatRenderer!.renderProjectile(projectile);

                // Log successful projectile creation
                this.debugLogger.logOnce(
                  `projectile-created`,
                  `Projectile created: ${projectile.id} from tower ${tower.id} to enemy ${targetEnemy.id}`,
                  DEBUG_CONFIG.RATE_LIMIT_INTERVALS.PROJECTILE
                );
              } else {
                this.debugLogger.forceLog(
                  `projectile-failed`,
                  `Failed to create projectile from tower ${tower.id}: ${projectileResult.error?.message || 'Unknown error'}`
                );
              }
            }
          }
        }
      }
    });

    // Update projectiles with current enemy positions for tracking
    const projectileUpdateResult = this.combatService.updateProjectiles(delta, activeEnemies);
    
    if (projectileUpdateResult.success) {
      const activeProjectiles = projectileUpdateResult.data!;
      
      
      // Update projectile positions and check collisions
      activeProjectiles.forEach(projectileEntity => {
        const projectile = projectileEntity.getProjectile();
        const position = projectileEntity.getPosition();
        
        // Update visual position
        this.combatRenderer!.updateProjectilePosition(projectile.id, position);
        
        // Find target enemy and check collision
        const targetEnemy = activeEnemies.find(e => e.id === projectile.targetEnemyId);
        if (targetEnemy) {
          // Enemy position is already in grid coordinates, convert to pixel coordinates
          const enemyPixelPos = getEnemyPixelPosition(targetEnemy.position);
          
          // Check collision with current enemy position
          const collisionResult = projectileEntity.checkCollisionWithTarget(enemyPixelPos);
          if (collisionResult.success && collisionResult.data) {
            console.log(`💥 HIT! Projectile ${projectile.id} hit enemy ${targetEnemy.id}`);
            // Mark projectile as having hit target so it gets processed in the next section
          }
        }

        // Check if projectile hit target
        if (projectileEntity.hasHitTarget()) {

          // Find target enemy
          const targetEnemy = activeEnemies.find(e => e.id === projectile.targetEnemyId);
          
          if (targetEnemy) {
            // Get tower for damage calculation
            const towerResult = this.towerService!.getTower(projectile.towerId);
            
            if (towerResult.success && towerResult.data) {
              // Calculate damage
              const damageResult = this.combatService!.calculateDamage(towerResult.data, targetEnemy);
              
              if (damageResult.success && damageResult.data) {
                // Apply damage
                const damageApplyResult = this.combatService!.applyDamageToEnemy(targetEnemy, damageResult.data);
                
                if (damageApplyResult.success) {
                  // Update enemy in service
                  const enemyDamageResult = this.enemyService!.damageEnemy(targetEnemy.id, damageResult.data.actualDamage);
                  
                  if (enemyDamageResult.success) {
                    console.log(`💀 DAMAGE! ${damageResult.data.actualDamage} damage to enemy ${targetEnemy.id}`);

                    // Show damage number
                    this.combatRenderer!.showDamageNumber(targetEnemy.position, damageResult.data.actualDamage);
                    
                    // Update or create health bar
                    const updatedEnemyResult = this.enemyService!.getEnemy(targetEnemy.id);
                    if (updatedEnemyResult.success && updatedEnemyResult.data) {
                      const updatedEnemy = updatedEnemyResult.data;
                      this.combatRenderer!.updateHealthBar(
                        updatedEnemy.id,
                        updatedEnemy.position,
                        updatedEnemy.currentHp,
                        updatedEnemy.stats.maxHp
                      );
                      
                      // Check if enemy was defeated
                      if (damageResult.data.isKillingBlow) {
                        // Show death effect
                        this.combatRenderer!.showEnemyDeathEffect(updatedEnemy.position);
                        
                        // Process rewards
                        const rewardResult = this.combatService!.processEnemyDefeat(updatedEnemy);
                        if (rewardResult.success) {
                          console.log(`Enemy defeated! Gold: ${rewardResult.data!.gold}, XP: ${rewardResult.data!.xp}`);
                        }
                        
                        // Remove enemy
                        this.removeEnemy(targetEnemy.id);
                      }
                    }
                  }
                }
              }
            }
          }
          
          // Remove projectile visual
          this.combatRenderer!.removeProjectile(projectile.id);
        }
      });
    }
  }

  private getProjectileTypeForTower(towerType: TowerType): string {
    switch (towerType) {
      case TowerType.BASIC:
        return ProjectileType.BASIC;
      case TowerType.CANNON:
        return ProjectileType.CANNON_BALL;
      case TowerType.MAGIC:
        return ProjectileType.MAGIC_BOLT;
      case TowerType.ANTI_AIR:
        return ProjectileType.ANTI_AIR_MISSILE;
      default:
        return ProjectileType.BASIC;
    }
  }

  private removeEnemy(enemyId: string): void {
    if (!this.enemyService || !this.enemyRenderer || !this.combatRenderer) {
      return;
    }

    // Remove health bar
    this.combatRenderer.removeHealthBar(enemyId);

    // Remove from renderer
    this.enemyRenderer.removeEnemy(enemyId);
    
    // Remove from service
    this.enemyService.removeEnemy(enemyId);
    
    // Remove from active enemies
    this.activeEnemies.delete(enemyId);
    
    console.log(`Enemy ${enemyId} removed`);
  }

  shutdown(): void {
    // Clean up combat renderer
    if (this.combatRenderer) {
      this.combatRenderer.destroy();
      this.combatRenderer = undefined;
    }

    // Clean up enemy renderer
    if (this.enemyRenderer) {
      this.enemyRenderer.destroy();
      this.enemyRenderer = undefined;
    }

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
    if (this.combatService) {
      this.combatService.reset();
      this.combatService = undefined;
    }
    this.enemyService = undefined;
    this.towerService = undefined;

    // Clear active enemies
    this.activeEnemies.clear();

    // Unsubscribe from error events
    if (this.errorUnsubscribe) {
      this.errorUnsubscribe();
    }
  }
}