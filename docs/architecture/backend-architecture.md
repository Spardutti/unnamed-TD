# Backend Architecture

Since this Tower Defense game follows a **monolithic client-side architecture** per PRD requirements, there is no traditional backend for MVP. The game's "backend" consists of client-side game systems that process business logic:

## Service Architecture

```typescript
abstract class BaseGameService {
  protected serviceId: string;
  protected isInitialized: boolean = false;
  
  constructor(serviceId: string) {
    this.serviceId = serviceId;
  }
  
  async initialize(): Promise<void> {
    if (this.isInitialized) return;
    await this.onInitialize();
    this.isInitialized = true;
  }
  
  abstract onInitialize(): Promise<void>;
  abstract cleanup(): Promise<void>;
}
```
