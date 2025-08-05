export class DebugLogger {
  private static instance: DebugLogger;
  private lastLogTimes: Map<string, number> = new Map();
  private logCooldowns: Map<string, number> = new Map();

  private constructor() {}

  public static getInstance(): DebugLogger {
    if (!DebugLogger.instance) {
      DebugLogger.instance = new DebugLogger();
    }
    return DebugLogger.instance;
  }

  /**
   * Log a message with rate limiting to prevent spam
   * @param key - Unique key for this log type (e.g., 'tower-attack', 'enemy-in-range')
   * @param message - Message to log
   * @param cooldownMs - Minimum time between logs for this key (default: 1000ms)
   */
  public logOnce(key: string, message: string, cooldownMs: number = 1000): void {
    const now = Date.now();
    const lastLogTime = this.lastLogTimes.get(key) || 0;
    const cooldown = this.logCooldowns.get(key) || cooldownMs;

    if (now - lastLogTime >= cooldown) {
      console.log(`[DEBUG:${key}] ${message}`);
      this.lastLogTimes.set(key, now);
      this.logCooldowns.set(key, cooldownMs);
    }
  }

  /**
   * Log when a state changes (only logs once per state change)
   */
  public logStateChange(key: string, newState: any, message?: string): void {
    const stateKey = `${key}-state`;
    const stateString = JSON.stringify(newState);
    const lastStateKey = stateKey + '-value';
    const lastState = this.lastLogTimes.get(lastStateKey);
    
    if (lastState === undefined || lastState !== stateString as any) {
      const logMessage = message || `State changed for ${key}: ${stateString}`;
      console.log(`[DEBUG:${key}] ${logMessage}`);
      this.lastLogTimes.set(lastStateKey, stateString as any);
      this.lastLogTimes.set(stateKey, Date.now());
    }
  }

  /**
   * Force log without rate limiting (use sparingly)
   */
  public forceLog(key: string, message: string): void {
    console.log(`[DEBUG:${key}] ${message}`);
  }

  /**
   * Clear log history for a key
   */
  public clearKey(key: string): void {
    this.lastLogTimes.delete(key);
    this.logCooldowns.delete(key);
  }

  /**
   * Clear all log history
   */
  public clearAll(): void {
    this.lastLogTimes.clear();
    this.logCooldowns.clear();
  }
}