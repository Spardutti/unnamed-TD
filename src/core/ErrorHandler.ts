import { Logger } from '../shared/utils/Logger';

export interface ErrorInfo {
  message: string;
  stack?: string | undefined;
  context?: string | undefined;
  timestamp: number;
  severity: 'error' | 'warning' | 'info';
}

/**
 * Global error handler for the game
 */
export class ErrorHandler {
  private static instance: ErrorHandler;
  private errorLog: ErrorInfo[] = [];
  private errorCallbacks: Array<(error: ErrorInfo) => void> = [];

  private constructor() {
    this.setupGlobalHandlers();
  }

  public static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  /**
   * Setup global error handlers
   */
  private setupGlobalHandlers(): void {
    // Handle uncaught errors
    window.addEventListener('error', (event: ErrorEvent) => {
      this.handleError({
        message: event.message,
        stack: event.error?.stack,
        context: `${event.filename}:${event.lineno}:${event.colno}`,
        timestamp: Date.now(),
        severity: 'error'
      });
    });

    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event: PromiseRejectionEvent) => {
      this.handleError({
        message: `Unhandled Promise Rejection: ${event.reason}`,
        stack: event.reason?.stack,
        context: 'Promise',
        timestamp: Date.now(),
        severity: 'error'
      });
    });
  }

  /**
   * Handle an error
   */
  public handleError(error: ErrorInfo): void {
    // Log the error
    Logger.error(`${error.message}`, error.context || 'ErrorHandler');
    
    // Store in error log
    this.errorLog.push(error);
    
    // Keep only last 100 errors
    if (this.errorLog.length > 100) {
      this.errorLog.shift();
    }

    // Notify callbacks
    this.errorCallbacks.forEach(callback => {
      try {
        callback(error);
      } catch (e) {
        console.error('Error in error callback:', e);
      }
    });
  }

  /**
   * Log an error manually
   */
  public logError(message: string, context?: string, error?: Error): void {
    this.handleError({
      message,
      stack: error?.stack,
      context: context,
      timestamp: Date.now(),
      severity: 'error'
    });
  }

  /**
   * Log a warning
   */
  public logWarning(message: string, context?: string): void {
    this.handleError({
      message,
      context: context,
      timestamp: Date.now(),
      severity: 'warning'
    });
  }

  /**
   * Subscribe to error events
   */
  public onError(callback: (error: ErrorInfo) => void): () => void {
    this.errorCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.errorCallbacks.indexOf(callback);
      if (index > -1) {
        this.errorCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Get error log
   */
  public getErrorLog(): ErrorInfo[] {
    return [...this.errorLog];
  }

  /**
   * Get error count by severity
   */
  public getErrorCount(severity?: 'error' | 'warning' | 'info'): number {
    if (!severity) {
      return this.errorLog.length;
    }
    return this.errorLog.filter(e => e.severity === severity).length;
  }

  /**
   * Clear error log
   */
  public clearErrorLog(): void {
    this.errorLog = [];
  }
}