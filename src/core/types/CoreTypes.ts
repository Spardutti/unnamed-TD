/**
 * Core system types for the Tower Defense game
 */

export interface GameConfig {
  width: number;
  height: number;
  debug: boolean;
}

export interface SceneConfig {
  key: string;
  active?: boolean;
  visible?: boolean;
}

export interface ServiceConfig {
  serviceId: string;
  dependencies: string[];
}