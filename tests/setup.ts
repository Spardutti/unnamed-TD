import { vi } from 'vitest';

// Mock Phaser module entirely
vi.mock('phaser', () => ({
  default: {
    AUTO: 0,
    Scale: {
      FIT: 1,
      CENTER_BOTH: 1
    },
    Game: vi.fn().mockImplementation((config) => ({
      config: {
        type: config.type,
        width: config.width,
        height: config.height
      },
      scene: {
        getScene: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
        getScenes: vi.fn(() => [])
      },
      destroy: vi.fn()
    })),
    Scene: class MockScene {
      scene = {
        pause: vi.fn(),
        resume: vi.fn()
      }
    },
    Events: {
      EventEmitter: class MockEventEmitter {
        private events: Map<string, Function[]> = new Map();
        
        on(event: string, callback: Function) {
          if (!this.events.has(event)) {
            this.events.set(event, []);
          }
          this.events.get(event)!.push(callback);
        }
        
        emit(event: string, ...args: any[]) {
          const callbacks = this.events.get(event) || [];
          callbacks.forEach(callback => callback(...args));
        }
        
        removeAllListeners() {
          this.events.clear();
        }
      }
    },
    GameObjects: {
      Container: class MockContainer {
        constructor(scene: any, x: number, y: number) {
          this.scene = scene;
          this.x = x;
          this.y = y;
        }
        scene: any;
        x: number;
        y: number;
        add(child: any) { return this; }
        setDepth(depth: number) { return this; }
      },
      Text: class MockText {
        constructor(scene: any, x: number, y: number, text: string, style: any) {}
        setText(text: string) { return this; }
        setColor(color: string) { return this; }
        setStyle(style: any) { return this; }
      },
      Rectangle: class MockRectangle {
        constructor(scene: any, x: number, y: number, width: number, height: number, color: number) {}
        setOrigin(x: number, y: number) { return this; }
      }
    }
  }
}));

// Mock HTMLCanvasElement for Phaser
Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  value: vi.fn(() => ({
    fillRect: vi.fn(),
    clearRect: vi.fn(),
    getImageData: vi.fn(() => ({ data: new Array(4) })),
    putImageData: vi.fn(),
    createImageData: vi.fn(() => []),
    setTransform: vi.fn(),
    drawImage: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    closePath: vi.fn(),
    stroke: vi.fn(),
    translate: vi.fn(),
    scale: vi.fn(),
    rotate: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    measureText: vi.fn(() => ({ width: 0 })),
    transform: vi.fn(),
    rect: vi.fn(),
    clip: vi.fn(),
  })),
});