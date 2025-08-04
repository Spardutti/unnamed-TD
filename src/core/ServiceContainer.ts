/**
 * Dependency injection container for game services
 */

export class ServiceContainer {
  private services: Map<string, unknown> = new Map();
  private serviceFactories: Map<string, () => unknown> = new Map();

  /**
   * Register a service factory
   */
  public register<T>(serviceId: string, factory: () => T): void {
    this.serviceFactories.set(serviceId, factory);
  }

  /**
   * Get a service instance (singleton pattern)
   */
  public get<T>(serviceId: string): T {
    if (this.services.has(serviceId)) {
      return this.services.get(serviceId) as T;
    }

    const factory = this.serviceFactories.get(serviceId);
    if (!factory) {
      throw new Error(`Service ${serviceId} not registered`);
    }

    const instance = factory() as T;
    this.services.set(serviceId, instance);
    return instance;
  }

  /**
   * Check if service is registered
   */
  public has(serviceId: string): boolean {
    return this.serviceFactories.has(serviceId);
  }

  /**
   * Clear all services (for testing)
   */
  public clear(): void {
    this.services.clear();
    this.serviceFactories.clear();
  }
}