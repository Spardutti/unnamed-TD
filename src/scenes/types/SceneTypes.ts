/**
 * Scene-related types for the Tower Defense game
 */

export interface SceneData {
  [key: string]: string | number | boolean | object | null | undefined;
}

export interface SceneTransitionData {
  from: SceneKeys | null;
  to: SceneKeys;
  data?: SceneData;
}

export enum SceneKeys {
  MAIN_MENU = 'MainMenuScene',
  GAME = 'GameScene',
  GAME_OVER = 'GameOverScene',
  VICTORY = 'VictoryScene',
  PAUSE = 'PauseScene'
}

export interface MenuButtonConfig {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  backgroundColor: number;
  textColor: string;
}