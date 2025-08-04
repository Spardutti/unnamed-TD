# Testing Rules

## 1. Test Organization
**Rule:** Tests mirror source structure and focus on behavior, not implementation.

```typescript
// ✅ CORRECT - Behavior-focused testing
// tests/unit/features/towers/services/TowerService.test.ts
describe('TowerService', () => {
  let towerService: TowerService;
  let mockCombatSystem: jest.Mocked<ICombatSystem>;
  let mockEconomyService: jest.Mocked<EconomyService>;
  
  beforeEach(() => {
    mockCombatSystem = createMockCombatSystem();
    mockEconomyService = createMockEconomyService();
    towerService = new TowerService(mockCombatSystem, mockEconomyService);
  });
  
  describe('when placing a tower', () => {
    it('should successfully place tower with valid position and sufficient gold', async () => {
      // Arrange
      const position = { x: 5, y: 5, tileType: TileType.EMPTY };
      const towerType = TowerType.BASIC;
      mockEconomyService.canAfford.mockReturnValue(true);
      
      // Act
      const result = await towerService.placeTower(position, towerType);
      
      // Assert
      expect(result.success).toBe(true);
      expect(result.data?.towerType).toBe(towerType);
      expect(result.data?.position).toEqual(position);
      expect(mockEconomyService.spendGold).toHaveBeenCalledWith(BASIC_TOWER_COST);
    });
    
    it('should fail when position is on enemy path', async () => {
      // Arrange
      const position = { x: 5, y: 5, tileType: TileType.PATH };
      
      // Act
      const result = await towerService.placeTower(position, TowerType.BASIC);
      
      // Assert
      expect(result.success).toBe(false);
      expect(result.error?.code).toBe('INVALID_PLACEMENT');
    });
  });
});

// ❌ WRONG - Implementation-focused testing
describe('TowerService', () => {
  it('should call private method loadConfigurations', () => {
    // Testing implementation details, not behavior
    const spy = jest.spyOn(towerService as any, 'loadConfigurations');
    towerService.initialize();
    expect(spy).toHaveBeenCalled();
  });
});
```

## 2. Mock Usage
**Rule:** Mock external dependencies, not internal logic.

```typescript
// ✅ CORRECT - Mock external dependencies
const createMockEconomyService = (): jest.Mocked<EconomyService> => ({
  canAfford: jest.fn(),
  spendGold: jest.fn(),
  earnGold: jest.fn(),
  getCurrentGold: jest.fn(),
  getCurrentExperience: jest.fn()
});

// ❌ WRONG - Over-mocking internal logic
const towerService = new TowerService(combatSystem, economyService);
jest.spyOn(towerService as any, 'validatePlacement').mockReturnValue(true);
// This mocks internal logic, making the test less valuable
```
