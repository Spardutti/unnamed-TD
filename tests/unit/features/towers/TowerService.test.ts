import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TowerService } from '../../../../src/features/towers/services/TowerService';
import { TowerType } from '../../../../src/features/towers/types/TowerTypes';
import { TileType } from '../../../../src/features/grid/types/GridTypes';
import type { GridService } from '../../../../src/features/grid/services/GridService';
import type { Position } from '../../../../src/features/grid/types/GridTypes';

describe('TowerService', () => {
  let towerService: TowerService;
  let mockGridService: Partial<GridService>;

  beforeEach(() => {
    towerService = new TowerService();
    
    // Create mock GridService
    mockGridService = {
      isValidPosition: vi.fn().mockReturnValue({ success: true, data: true }),
      setTileType: vi.fn().mockReturnValue({ success: true, data: {} })
    };
    
    towerService.setGridService(mockGridService as GridService);
  });

  describe('createTower', () => {
    it('should create a basic tower with correct properties', () => {
      const position: Position = { x: 5, y: 5 };
      
      const result = towerService.createTower(TowerType.BASIC, position);
      
      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data!.towerType).toBe(TowerType.BASIC);
      expect(result.data!.position).toEqual(position);
      expect(result.data!.stats.damage).toBe(10);
      expect(result.data!.stats.range).toBe(80);
      expect(result.data!.level).toBe(1);
      expect(result.data!.id).toMatch(/^tower-\d+-[a-z0-9]+$/);
    });

    it('should create towers with different types', () => {
      const position: Position = { x: 3, y: 3 };
      
      const cannonResult = towerService.createTower(TowerType.CANNON, position);
      const magicResult = towerService.createTower(TowerType.MAGIC, { x: 4, y: 4 });
      
      expect(cannonResult.success).toBe(true);
      expect(cannonResult.data!.towerType).toBe(TowerType.CANNON);
      expect(cannonResult.data!.stats.damage).toBe(25);
      
      expect(magicResult.success).toBe(true);
      expect(magicResult.data!.towerType).toBe(TowerType.MAGIC);
      expect(magicResult.data!.stats.damage).toBe(15);
    });

    it('should fail to create tower on path tile', () => {
      const position: Position = { x: 5, y: 5, tileType: TileType.PATH };
      
      const result = towerService.createTower(TowerType.BASIC, position);
      
      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('INVALID_PLACEMENT');
      expect(result.error?.message).toContain('Cannot place tower on path');
    });

    it('should fail to create tower on occupied tile', () => {
      const position: Position = { x: 5, y: 5, tileType: TileType.OCCUPIED };
      
      const result = towerService.createTower(TowerType.BASIC, position);
      
      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('INVALID_PLACEMENT');
      expect(result.error?.message).toContain('Position already occupied');
    });

    it('should mark grid tile as occupied after successful creation', () => {
      const position: Position = { x: 5, y: 5 };
      
      const result = towerService.createTower(TowerType.BASIC, position);
      
      expect(result.success).toBe(true);
      expect(mockGridService.setTileType).toHaveBeenCalledWith(5, 5, TileType.OCCUPIED);
    });

    it('should rollback tower creation if grid update fails', () => {
      const position: Position = { x: 5, y: 5 };
      mockGridService.setTileType = vi.fn().mockReturnValue({ 
        success: false, 
        error: { code: 'GRID_ERROR', message: 'Grid update failed' } 
      });
      
      const result = towerService.createTower(TowerType.BASIC, position);
      
      expect(result.success).toBe(false);
      expect(towerService.getAllTowers()).toHaveLength(0);
    });
  });

  describe('validatePlacement', () => {
    it('should validate empty tile as valid', () => {
      const position: Position = { x: 5, y: 5 };
      
      const result = towerService.validatePlacement(position);
      
      expect(result.isValid).toBe(true);
      expect(result.reason).toBeUndefined();
    });

    it('should invalidate path tile', () => {
      const position: Position = { x: 5, y: 5, tileType: TileType.PATH };
      
      const result = towerService.validatePlacement(position);
      
      expect(result.isValid).toBe(false);
      expect(result.reason).toBe('Cannot place tower on path');
    });

    it('should invalidate spawn and base tiles', () => {
      const spawnResult = towerService.validatePlacement({ x: 0, y: 0, tileType: TileType.SPAWN });
      const baseResult = towerService.validatePlacement({ x: 19, y: 10, tileType: TileType.BASE });
      
      expect(spawnResult.isValid).toBe(false);
      expect(spawnResult.reason).toBe('Cannot place tower on spawn or base');
      expect(baseResult.isValid).toBe(false);
      expect(baseResult.reason).toBe('Cannot place tower on spawn or base');
    });

    it('should validate with grid service bounds', () => {
      const position: Position = { x: 25, y: 25 };
      mockGridService.isValidPosition = vi.fn().mockReturnValue({ success: true, data: false });
      
      const result = towerService.validatePlacement(position);
      
      expect(result.isValid).toBe(false);
      expect(result.reason).toBe('Position is outside grid bounds');
    });
  });

  describe('getTowerAt', () => {
    it('should return tower at specified position', () => {
      const position: Position = { x: 5, y: 5 };
      const createResult = towerService.createTower(TowerType.BASIC, position);
      
      const result = towerService.getTowerAt(position);
      
      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data!.id).toBe(createResult.data!.id);
    });

    it('should return null when no tower at position', () => {
      const position: Position = { x: 10, y: 10 };
      
      const result = towerService.getTowerAt(position);
      
      expect(result.success).toBe(true);
      expect(result.data).toBeNull();
    });
  });

  describe('removeTower', () => {
    it('should remove tower and free grid tile', () => {
      const position: Position = { x: 5, y: 5 };
      const createResult = towerService.createTower(TowerType.BASIC, position);
      const towerId = createResult.data!.id;
      
      const result = towerService.removeTower(towerId);
      
      expect(result.success).toBe(true);
      expect(mockGridService.setTileType).toHaveBeenCalledWith(5, 5, TileType.EMPTY);
      expect(towerService.getTowerAt(position).data).toBeNull();
    });

    it('should fail to remove non-existent tower', () => {
      const result = towerService.removeTower('non-existent-id');
      
      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('TOWER_NOT_FOUND');
    });
  });

  describe('tower state management', () => {
    it('should manage placement mode correctly', () => {
      expect(towerService.getTowerState().isPlacementMode).toBe(false);
      
      towerService.setPlacementMode(true, TowerType.BASIC);
      expect(towerService.getTowerState().isPlacementMode).toBe(true);
      expect(towerService.getTowerState().selectedTowerType).toBe(TowerType.BASIC);
      
      towerService.setPlacementMode(false);
      expect(towerService.getTowerState().isPlacementMode).toBe(false);
      expect(towerService.getTowerState().selectedTowerType).toBeNull();
    });

    it('should track hovered position', () => {
      const position: Position = { x: 3, y: 3 };
      
      towerService.setHoveredPosition(position);
      expect(towerService.getTowerState().hoveredPosition).toEqual(position);
      
      towerService.setHoveredPosition(null);
      expect(towerService.getTowerState().hoveredPosition).toBeNull();
    });

    it('should count placed towers correctly', () => {
      expect(towerService.getPlacedTowerCount()).toBe(0);
      
      towerService.createTower(TowerType.BASIC, { x: 1, y: 1 });
      towerService.createTower(TowerType.CANNON, { x: 2, y: 2 });
      
      expect(towerService.getPlacedTowerCount()).toBe(2);
      expect(towerService.getAllTowers()).toHaveLength(2);
    });
  });
});