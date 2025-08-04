/**
 * Shared types used across the application
 */

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface GameResult<T> {
  success: boolean;
  data?: T;
  error?: GameError;
}

export interface GameError {
  code: string;
  message: string;
  details?: Record<string, string | number | boolean | null>;
  timestamp: string;
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';