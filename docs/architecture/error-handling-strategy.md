# Error Handling Strategy

## Error Flow

```mermaid
sequenceDiagram
    participant UI as UI Layer
    participant Service as Service Layer
    participant Storage as Storage Layer
    
    UI->>Service: Request operation
    Service->>Storage: Attempt data operation
    
    alt Operation successful
        Storage->>Service: Return success result
        Service->>UI: Return success with data
        UI->>UI: Update interface
    else Operation failed
        Storage->>Service: Return error result
        Service->>Service: Log error details
        Service->>UI: Return formatted error
        UI->>UI: Show user-friendly message
    end
```

## Error Response Format

```typescript
interface GameResult<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, any>;
    timestamp: string;
  };
}
```

## Frontend Error Handling

```typescript
class ErrorHandler {
  static handleServiceError(error: GameError): void {
    // Log error for debugging
    console.error('Service Error:', error);
    
    // Show user-friendly message
    NotificationService.showError(this.getUserMessage(error));
    
    // Track error for analytics
    AnalyticsService.trackError(error);
  }
  
  private static getUserMessage(error: GameError): string {
    switch (error.code) {
      case 'INSUFFICIENT_GOLD':
        return 'Not enough gold to place this tower';
      case 'INVALID_PLACEMENT':
        return 'Cannot place tower here';
      default:
        return 'Something went wrong. Please try again.';
    }
  }
}
```
