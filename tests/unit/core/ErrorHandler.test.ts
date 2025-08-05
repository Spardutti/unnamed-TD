import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ErrorHandler } from '../../../src/core/ErrorHandler';

describe('ErrorHandler', () => {
  let errorHandler: ErrorHandler;

  beforeEach(() => {
    // Clear any existing instance
    (ErrorHandler as any).instance = undefined;
    errorHandler = ErrorHandler.getInstance();
  });

  it('should be a singleton', () => {
    const instance1 = ErrorHandler.getInstance();
    const instance2 = ErrorHandler.getInstance();
    expect(instance1).toBe(instance2);
  });

  it('should handle errors and store them in the log', () => {
    errorHandler.logError('Test error', 'TestContext');
    
    const errorLog = errorHandler.getErrorLog();
    expect(errorLog).toHaveLength(1);
    expect(errorLog[0].message).toBe('Test error');
    expect(errorLog[0].context).toBe('TestContext');
    expect(errorLog[0].severity).toBe('error');
  });

  it('should handle warnings', () => {
    errorHandler.logWarning('Test warning', 'TestContext');
    
    const errorLog = errorHandler.getErrorLog();
    expect(errorLog).toHaveLength(1);
    expect(errorLog[0].message).toBe('Test warning');
    expect(errorLog[0].severity).toBe('warning');
  });

  it('should notify callbacks when errors occur', () => {
    const callback = vi.fn();
    const unsubscribe = errorHandler.onError(callback);

    errorHandler.logError('Test error');
    
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'Test error',
        severity: 'error'
      })
    );

    // Test unsubscribe
    unsubscribe();
    errorHandler.logError('Another error');
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should keep only last 100 errors', () => {
    // Add 105 errors
    for (let i = 0; i < 105; i++) {
      errorHandler.logError(`Error ${i}`);
    }

    const errorLog = errorHandler.getErrorLog();
    expect(errorLog).toHaveLength(100);
    expect(errorLog[0].message).toBe('Error 5');
    expect(errorLog[99].message).toBe('Error 104');
  });

  it('should count errors by severity', () => {
    errorHandler.logError('Error 1');
    errorHandler.logError('Error 2');
    errorHandler.logWarning('Warning 1');

    expect(errorHandler.getErrorCount()).toBe(3);
    expect(errorHandler.getErrorCount('error')).toBe(2);
    expect(errorHandler.getErrorCount('warning')).toBe(1);
    expect(errorHandler.getErrorCount('info')).toBe(0);
  });

  it('should clear error log', () => {
    errorHandler.logError('Test error');
    expect(errorHandler.getErrorLog()).toHaveLength(1);

    errorHandler.clearErrorLog();
    expect(errorHandler.getErrorLog()).toHaveLength(0);
  });

  it('should handle errors with Error objects', () => {
    const testError = new Error('Test error with stack');
    errorHandler.logError('Custom message', 'TestContext', testError);

    const errorLog = errorHandler.getErrorLog();
    expect(errorLog[0].message).toBe('Custom message');
    expect(errorLog[0].stack).toBeDefined();
    expect(errorLog[0].stack).toContain('Test error with stack');
  });

  it('should handle callback errors gracefully', () => {
    const badCallback = vi.fn(() => {
      throw new Error('Callback error');
    });
    const goodCallback = vi.fn();

    errorHandler.onError(badCallback);
    errorHandler.onError(goodCallback);

    // Should not throw when bad callback fails
    expect(() => errorHandler.logError('Test')).not.toThrow();
    
    // Good callback should still be called
    expect(goodCallback).toHaveBeenCalled();
  });
});