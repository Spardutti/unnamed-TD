# Testing Strategy

## Testing Pyramid
```
              E2E Tests
             /        \
        Integration Tests
           /            \
      Frontend Unit  Backend Unit
```

## Test Organization

### Frontend Tests
```
tests/unit/features/
├── towers/
│   ├── TowerService.test.ts
│   ├── TowerFactory.test.ts
│   └── BasicTower.test.ts
├── enemies/
│   ├── EnemyService.test.ts
│   └── GruntEnemy.test.ts
└── combat/
    ├── CombatService.test.ts
    └── DamageCalculator.test.ts
```

### E2E Tests
```
tests/e2e/
├── complete-game.spec.ts
├── tower-placement.spec.ts
└── wave-progression.spec.ts
```

## Test Examples

### Frontend Component Test
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { TowerService } from '../../../src/features/towers/services/TowerService';

describe('TowerService', () => {
  let towerService: TowerService;

  beforeEach(() => {
    towerService = new TowerService();
  });

  it('should create basic tower with correct stats', async () => {
    const result = await towerService.createTower('basic', { x: 5, y: 5 });
    
    expect(result.success).toBe(true);
    expect(result.tower?.towerType).toBe('basic');
    expect(result.tower?.stats.damage).toBe(10);
  });
});
```

### E2E Test
```typescript
import { test, expect } from '@playwright/test';

test('complete tower defense game flow', async ({ page }) => {
  await page.goto('/');
  
  // Start game
  await page.click('text=Start Game');
  
  // Place tower
  await page.click('[data-testid="basic-tower"]');
  await page.click('[data-testid="grid-tile-5-5"]');
  
  // Verify tower placement
  await expect(page.locator('[data-testid="tower-5-5"]')).toBeVisible();
  
  // Start wave
  await page.click('text=Start Wave');
  
  // Wait for wave completion
  await expect(page.locator('text=Wave Complete')).toBeVisible();
});
```
