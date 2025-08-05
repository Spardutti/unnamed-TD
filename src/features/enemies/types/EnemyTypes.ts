export interface Position {
  x: number;
  y: number;
}

export enum EnemyType {
  GRUNT = 'grunt',
  TANK = 'tank',
  RUNNER = 'runner',
  FLYER = 'flyer',
  SWARM = 'swarm'
}

export interface EnemyStats {
  maxHp: number;
  speed: number;
  armor: number;
  goldReward: number;
  xpReward: number;
  damageToBase: number;
}

export interface StatusEffect {
  id: string;
  type: string;
  duration: number;
  effect: any;
}

export interface Enemy {
  id: string;
  enemyType: EnemyType;
  position: Position;
  pathIndex: number;
  stats: EnemyStats;
  currentHp: number;
  statusEffects: StatusEffect[];
  spawnTime: number;
}

export interface EnemyState {
  isActive: boolean;
  isMoving: boolean;
  targetWaypoint: Position | null;
  movementProgress: number;
}

export interface EnemyConfiguration {
  [key: string]: EnemyStats;
}