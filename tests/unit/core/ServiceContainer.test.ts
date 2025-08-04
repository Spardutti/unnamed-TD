import { describe, it, expect, beforeEach } from 'vitest';
import { ServiceContainer } from '../../../src/core/ServiceContainer';

class TestService {
  public value = 'test';
}

describe('ServiceContainer', () => {
  let container: ServiceContainer;

  beforeEach(() => {
    container = new ServiceContainer();
  });

  it('should register and get services', () => {
    container.register('TestService', () => new TestService());
    
    const service = container.get<TestService>('TestService');
    
    expect(service).toBeInstanceOf(TestService);
    expect(service.value).toBe('test');
  });

  it('should return same instance (singleton)', () => {
    container.register('TestService', () => new TestService());
    
    const service1 = container.get<TestService>('TestService');
    const service2 = container.get<TestService>('TestService');
    
    expect(service1).toBe(service2);
  });

  it('should throw error for unregistered service', () => {
    expect(() => {
      container.get('NonExistentService');
    }).toThrow('Service NonExistentService not registered');
  });

  it('should check if service is registered', () => {
    expect(container.has('TestService')).toBe(false);
    
    container.register('TestService', () => new TestService());
    
    expect(container.has('TestService')).toBe(true);
  });

  it('should clear all services', () => {
    container.register('TestService', () => new TestService());
    container.get<TestService>('TestService'); // Get instance to cache it
    
    expect(container.has('TestService')).toBe(true);
    
    container.clear();
    
    expect(container.has('TestService')).toBe(false);
    expect(() => container.get('TestService')).toThrow();
  });

  it('should support factory functions with closures', () => {
    const testValue = 'factory-test';
    container.register('FactoryService', () => ({ value: testValue }));
    
    const service = container.get<{ value: string }>('FactoryService');
    
    expect(service.value).toBe(testValue);
  });
});