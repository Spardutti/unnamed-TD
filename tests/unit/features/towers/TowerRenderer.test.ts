import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { Scene } from 'phaser';
import { TowerRenderer } from '../../../../src/features/towers/services/TowerRenderer';
import { GridService } from '../../../../src/features/grid/services/GridService';
import { TowerType } from '../../../../src/features/towers/types/TowerTypes';
import type { Tower } from '../../../../src/features/towers/types/TowerTypes';
import type { Position } from '../../../../src/features/grid/types/GridTypes';

// Mock Phaser Scene and Graphics
const mockGraphics = {
  setDepth: vi.fn().mockReturnThis(),
  clear: vi.fn(),
  fillStyle: vi.fn(),
  fillCircle: vi.fn(),
  lineStyle: vi.fn(),
  strokeCircle: vi.fn(),
  destroy: vi.fn()
};

const mockRectangle = {
  setDepth: vi.fn().mockReturnThis(),
  setStrokeStyle: vi.fn().mockReturnThis(),
  destroy: vi.fn()
};

const mockScene = {
  add: {
    graphics: vi.fn(() => mockGraphics),
    rectangle: vi.fn(() => mockRectangle)
  },
  input: {
    on: vi.fn()
  }
} as unknown as Scene;

// Mock GridService
const mockGridService = {
  isValidPosition: vi.fn(),
  getTileAt: vi.fn()
} as unknown as GridService;

describe('TowerRenderer', () => {
  let towerRenderer: TowerRenderer;

  beforeEach(() => {
    vi.clearAllMocks();
    towerRenderer = new TowerRenderer(mockScene, mockGridService);
  });

  describe('initialization', () => {
    it('should initialize successfully', () => {
      const result = towerRenderer.initialize();

      expect(result.success).toBe(true);
      expect(mockScene.add.graphics).toHaveBeenCalledTimes(3); // tower, range, hover graphics
      expect(mockGraphics.setDepth).toHaveBeenCalledTimes(3);
      expect(mockScene.input.on).toHaveBeenCalledWith('pointermove', expect.any(Function));
      expect(mockScene.input.on).toHaveBeenCalledWith('pointerdown', expect.any(Function));
      expect(mockScene.input.on).toHaveBeenCalledWith('pointerout', expect.any(Function));
    });

    it('should handle initialization errors', () => {
      vi.mocked(mockScene.add.graphics).mockImplementationOnce(() => {
        throw new Error('Graphics creation failed');
      });

      const result = towerRenderer.initialize();

      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('TOWER_RENDERER_INIT_FAILED');
    });
  });

  describe('tower rendering', () => {
    beforeEach(() => {
      towerRenderer.initialize();
    });

    it('should render a basic tower successfully', () => {
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: { damage: 10, range: 80, attackSpeed: 1.0, cost: 50, sellValue: 25 },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      const result = towerRenderer.renderTower(tower);

      expect(result.success).toBe(true);
      expect(mockScene.add.rectangle).toHaveBeenCalledWith(
        176, // centerX: (5 * 32) + 16
        176, // centerY: (5 * 32) + 16
        28,  // tile size - 4
        28,  // tile size - 4
        0x4a90e2 // blue color for basic tower
      );
      expect(mockRectangle.setDepth).toHaveBeenCalledWith(3);
      expect(mockRectangle.setStrokeStyle).toHaveBeenCalledWith(2, 0x000000);
    });

    it('should handle rendering without initialization', () => {
      const newRenderer = new TowerRenderer(mockScene, mockGridService);
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: { damage: 10, range: 80, attackSpeed: 1.0, cost: 50, sellValue: 25 },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      const result = newRenderer.renderTower(tower);

      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('RENDERER_NOT_INITIALIZED');
    });

    it('should remove existing tower sprite when re-rendering', () => {
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: { damage: 10, range: 80, attackSpeed: 1.0, cost: 50, sellValue: 25 },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      // Render tower first time
      towerRenderer.renderTower(tower);
      expect(mockScene.add.rectangle).toHaveBeenCalledTimes(1);

      // Render same tower again
      towerRenderer.renderTower(tower);
      expect(mockRectangle.destroy).toHaveBeenCalledTimes(1);
      expect(mockScene.add.rectangle).toHaveBeenCalledTimes(2);
    });
  });

  describe('range indicator rendering', () => {
    beforeEach(() => {
      towerRenderer.initialize();
    });

    it('should render range indicator successfully', () => {
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: { damage: 10, range: 80, attackSpeed: 1.0, cost: 50, sellValue: 25 },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      const result = towerRenderer.renderRangeIndicator(tower);

      expect(result.success).toBe(true);
      expect(mockGraphics.fillStyle).toHaveBeenCalledWith(0x00ff00, 0.3); // green with alpha
      expect(mockGraphics.fillCircle).toHaveBeenCalledWith(176, 176, 80); // center position and range
    });

    it('should handle range rendering without initialization', () => {
      const newRenderer = new TowerRenderer(mockScene, mockGridService);
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: { damage: 10, range: 80, attackSpeed: 1.0, cost: 50, sellValue: 25 },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      const result = newRenderer.renderRangeIndicator(tower);

      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('RENDERER_NOT_INITIALIZED');
    });
  });

  describe('hover range preview', () => {
    beforeEach(() => {
      towerRenderer.initialize();
    });

    it('should show valid hover range preview', () => {
      const position: Position = { x: 5, y: 5 };
      
      const result = towerRenderer.showHoverRangePreview(position, TowerType.BASIC, true);

      expect(result.success).toBe(true);
      expect(mockGraphics.clear).toHaveBeenCalled();
      expect(mockGraphics.lineStyle).toHaveBeenCalledWith(2, 0x00ff00, 0.8); // green for valid
      expect(mockGraphics.fillStyle).toHaveBeenCalledWith(0x00ff00, 0.2);
      expect(mockGraphics.fillCircle).toHaveBeenCalledWith(176, 176, 80);
      expect(mockGraphics.strokeCircle).toHaveBeenCalledWith(176, 176, 80);
    });

    it('should show invalid hover range preview', () => {
      const position: Position = { x: 5, y: 5 };
      
      const result = towerRenderer.showHoverRangePreview(position, TowerType.BASIC, false);

      expect(result.success).toBe(true);
      expect(mockGraphics.lineStyle).toHaveBeenCalledWith(2, 0xff0000, 0.8); // red for invalid
      expect(mockGraphics.fillStyle).toHaveBeenCalledWith(0xff0000, 0.2);
    });

    it('should clear hover range preview', () => {
      const result = towerRenderer.clearHoverRangePreview();

      expect(result.success).toBe(true);
      expect(mockGraphics.clear).toHaveBeenCalled();
    });
  });

  describe('placement mode management', () => {
    beforeEach(() => {
      towerRenderer.initialize();
    });

    it('should enable placement mode successfully', () => {
      const mockCallback = vi.fn();
      
      const result = towerRenderer.enablePlacementMode(TowerType.BASIC, mockCallback);

      expect(result.success).toBe(true);
      
      const state = towerRenderer.getState();
      expect(state.isPlacementMode).toBe(true);
      expect(state.selectedTowerType).toBe(TowerType.BASIC);
    });

    it('should disable placement mode successfully', () => {
      const mockCallback = vi.fn();
      towerRenderer.enablePlacementMode(TowerType.BASIC, mockCallback);
      
      const result = towerRenderer.disablePlacementMode();

      expect(result.success).toBe(true);
      expect(mockGraphics.clear).toHaveBeenCalled(); // Clear hover preview
      
      const state = towerRenderer.getState();
      expect(state.isPlacementMode).toBe(false);
      expect(state.selectedTowerType).toBe(null);
      expect(state.hoveredPosition).toBe(null);
    });
  });

  describe('tower removal', () => {
    beforeEach(() => {
      towerRenderer.initialize();
    });

    it('should remove tower successfully', () => {
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: { damage: 10, range: 80, attackSpeed: 1.0, cost: 50, sellValue: 25 },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      // First render the tower
      towerRenderer.renderTower(tower);
      
      // Then remove it
      const result = towerRenderer.removeTower('tower-1');

      expect(result.success).toBe(true);
      expect(mockRectangle.destroy).toHaveBeenCalled();
    });

    it('should handle removing non-existent tower', () => {
      const result = towerRenderer.removeTower('non-existent');

      expect(result.success).toBe(true); // Should not fail for non-existent towers
    });
  });

  describe('coordinate conversion', () => {
    it('should convert world to grid coordinates correctly', () => {
      const gridPos = towerRenderer.worldToPosition(100, 68);

      expect(gridPos).toEqual({ x: 3, y: 2 }); // 100/32 = 3.125 -> 3, 68/32 = 2.125 -> 2
    });

    it('should convert grid to world coordinates correctly', () => {
      const worldPos = towerRenderer.gridToWorldPosition({ x: 3, y: 2 });

      expect(worldPos).toEqual({ x: 96, y: 64 }); // 3*32 = 96, 2*32 = 64
    });
  });

  describe('state management', () => {
    it('should return current state', () => {
      const state = towerRenderer.getState();

      expect(state.isPlacementMode).toBe(false);
      expect(state.selectedTowerType).toBe(null);
      expect(state.hoveredPosition).toBe(null);
      expect(state.placedTowers).toBeInstanceOf(Map);
    });

    it('should update state partially', () => {
      towerRenderer.updateState({ isPlacementMode: true });
      
      const state = towerRenderer.getState();
      expect(state.isPlacementMode).toBe(true);
      expect(state.selectedTowerType).toBe(null); // Should remain unchanged
    });
  });

  describe('cleanup', () => {
    beforeEach(() => {
      towerRenderer.initialize();
    });

    it('should destroy all resources on cleanup', () => {
      const tower: Tower = {
        id: 'tower-1',
        position: { x: 5, y: 5 },
        towerType: TowerType.BASIC,
        stats: { damage: 10, range: 80, attackSpeed: 1.0, cost: 50, sellValue: 25 },
        level: 1,
        equipment: [],
        lastAttackTime: 0,
        targetEnemy: null
      };

      towerRenderer.renderTower(tower);
      towerRenderer.destroy();

      expect(mockRectangle.destroy).toHaveBeenCalled(); // Tower sprite
      expect(mockGraphics.destroy).toHaveBeenCalledTimes(3); // All graphics objects
    });
  });
});