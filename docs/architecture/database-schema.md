# Database Schema

Since the Tower Defense game uses **local storage** for MVP persistence (no traditional database), I'll define the local storage schema structure and organization that supports the data models and future migration to cloud storage.

## Local Storage Implementation

The actual MVP implementation uses structured localStorage with JSON serialization:

```typescript
// Current localStorage schema structure
interface LocalStorageSchema {
  // Game session data (cleared on new game)
  'td-current-session': GameSessionData | null;
  
  // Persistent player data
  'td-player-progress': PlayerProgressData;
  
  // Game settings
  'td-settings': GameSettingsData;
  
  // Epic 5 extensions
  'td-skill-tree': SkillTreeData;
  'td-inventory': InventoryData;
  
  // Configuration cache
  'td-wave-definitions': WaveDefinitionData[];
  'td-tower-configs': TowerConfigData[];
  'td-enemy-configs': EnemyConfigData[];
}
```
