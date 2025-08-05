/**
 * Visual Configuration - All colors, visual effects, and styling constants
 */

// =============================================================================
// COLOR PALETTES
// =============================================================================

export const COLORS = {
  // Basic colors
  BLACK: 0x000000,
  WHITE: 0xffffff,
  RED: 0xff0000,
  GREEN: 0x00ff00,
  BLUE: 0x0000ff,
  YELLOW: 0xffff00,
  
  // UI Colors
  UI: {
    BUTTON_PRIMARY: 0x4a90e2,
    BUTTON_PRIMARY_HOVER: 0x357abd,
    BUTTON_BACKGROUND: 0x4a90e2,
    TEXT_PRIMARY: 0xffffff,
    TEXT_SECONDARY: 0xcccccc,
    TEXT_SUCCESS: 0x00ff00,
    TEXT_ERROR: 0xff0000,
    BACKGROUND_OVERLAY: 0x000000
  },
  
  // Health bar colors
  HEALTH: {
    HIGH: 0x00ff00,    // > 60%
    MEDIUM: 0xffaa00,  // 30-60%
    LOW: 0xff0000,     // < 30%
    BACKGROUND: 0x000000
  },
  
  // Tower colors by type
  TOWERS: {
    BASIC: 0x4a90e2,     // Blue
    CANNON: 0x8b4513,    // Brown  
    MAGIC: 0x9b59b6,     // Purple
    ANTI_AIR: 0x2ecc71,  // Green
    DEFAULT: 0x95a5a6,   // Gray
    
    // Tower states
    RANGE_INDICATOR: 0x00ff00,
    INVALID_PLACEMENT: 0xff0000,
    FIRING_FLASH: 0xffff00
  },
  
  // Enemy colors by type
  ENEMIES: {
    GRUNT: 0x8b4513,    // Brown
    TANK: 0x2c3e50,     // Dark gray
    RUNNER: 0xe74c3c,   // Red
    FLYER: 0x3498db,    // Blue
    SWARM: 0x27ae60,    // Green
    DEFAULT: 0x95a5a6,  // Gray
    
    // Enemy states
    DAMAGED: 0xff6b6b,
    CRITICAL: 0xfeca57,
    HIGHLIGHT_OUTLINE: 0xff0000
  },
  
  // Projectile colors by type
  PROJECTILES: {
    BASIC: 0xFFFF00,
    CANNON_BALL: 0x444444,
    MAGIC_BOLT: 0x9966FF,
    ANTI_AIR_MISSILE: 0xFF4444
  },
  
  // Combat effects
  COMBAT: {
    DAMAGE_NUMBER: 0xff4444,
    DEATH_EFFECT: 0xff4444
  }
} as const;

// =============================================================================
// VISUAL PROPERTIES
// =============================================================================

export const VISUAL_PROPS = {
  // Stroke and border styles
  STROKES: {
    THIN: 1,
    MEDIUM: 2,
    THICK: 3,
    OUTLINE: 3
  },
  
  // Alpha/transparency values
  ALPHA: {
    TRANSPARENT: 0.0,
    SUBTLE: 0.3,
    MEDIUM: 0.6,
    HIGH: 0.7,
    OVERLAY: 0.8,
    OPAQUE: 1.0
  },
  
  // Sizes for various elements
  SIZES: {
    // Enemy sizes by type
    ENEMY: {
      GRUNT: 12,
      TANK: 16,
      RUNNER: 10,
      FLYER: 14,
      SWARM: 8
    },
    
    // Tower sizes
    TOWER: {
      BASE: 20,
      CANNON: 24,
      MAGIC: 18,
      ANTI_AIR: 22
    },
    
    // Projectile sizes
    PROJECTILE: {
      BASIC: 4,
      CANNON_BALL: 8,
      MAGIC_BOLT: 6,
      ANTI_AIR_MISSILE: 5
    },
    
    // UI elements
    UI: {
      HEALTH_BAR_WIDTH: 20,
      HEALTH_BAR_HEIGHT: 4,
      HEALTH_CHECK_WIDTH: 200,
      HEALTH_CHECK_HEIGHT: 80
    }
  },
  
  // Highlighting effects
  HIGHLIGHTS: {
    OUTLINE_WIDTH: 3,
    PULSE_ALPHA_MIN: 0.3,
    PULSE_ALPHA_MAX: 0.8
  }
} as const;

// =============================================================================
// VISUAL EFFECTS CONFIGURATION
// =============================================================================

export const EFFECTS_CONFIG = {
  // Health bar positioning
  HEALTH_BAR: {
    OFFSET_Y: -15, // pixels above enemy
    WIDTH: 20,
    HEIGHT: 4,
    BORDER_WIDTH: 1
  },
  
  // Damage number effects
  DAMAGE_NUMBERS: {
    FONT_SIZE: '14px',
    FONT_FAMILY: 'Arial',
    OFFSET_Y: -20,
    FADE_DURATION: 1000
  }
} as const;