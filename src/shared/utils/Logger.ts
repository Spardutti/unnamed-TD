import type { LogLevel } from '../types/SharedTypes';

/**
 * Simple logging utility for the game
 */
export class Logger {
  private static logLevel: LogLevel = 'info';

  private static levels: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3
  };

  static setLevel(level: LogLevel): void {
    this.logLevel = level;
  }

  static debug(message: string, ...args: unknown[]): void {
    this.log('debug', message, ...args);
  }

  static info(message: string, ...args: unknown[]): void {
    this.log('info', message, ...args);
  }

  static warn(message: string, ...args: unknown[]): void {
    this.log('warn', message, ...args);
  }

  static error(message: string, ...args: unknown[]): void {
    this.log('error', message, ...args);
  }

  private static log(level: LogLevel, message: string, ...args: unknown[]): void {
    if (this.levels[level] >= this.levels[this.logLevel]) {
      const timestamp = new Date().toISOString();
      const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
      console.log(`${prefix} ${message}`, ...args);
    }
  }
}