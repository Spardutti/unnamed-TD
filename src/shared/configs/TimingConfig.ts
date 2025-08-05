/**
 * Timing Configuration - All durations, delays, and time-based constants
 */

// =============================================================================
// ANIMATION TIMINGS
// =============================================================================

export const ANIMATION_TIMINGS = {
  // UI animations
  UI: {
    MESSAGE_RESET_DELAY: 2000,     // ms - how long to show status messages
    BUTTON_HOVER_DURATION: 200,    // ms - button hover animation
    FADE_IN_DURATION: 300,         // ms - standard fade in
    FADE_OUT_DURATION: 300         // ms - standard fade out
  },
  
  // Combat animations
  COMBAT: {
    TOWER_FLASH_DURATION: 200,     // ms - flash when tower fires
    DAMAGE_NUMBER_DURATION: 1000,  // ms - damage number fade duration
    DEATH_EFFECT_DURATION: 500,    // ms - enemy death animation
    HEALTH_BAR_UPDATE: 100         // ms - health bar animation speed
  },
  
  // Movement and physics
  MOVEMENT: {
    ENEMY_INTERPOLATION: 100,      // ms - smooth movement between waypoints
    PROJECTILE_UPDATE_INTERVAL: 16 // ms - ~60fps for projectile updates
  }
} as const;

// =============================================================================
// GAME LOOP TIMINGS
// =============================================================================

export const GAME_TIMINGS = {
  // Combat system
  COMBAT: {
    ATTACK_COOLDOWN_BASE: 1000,    // ms - base for attack speed calculations
    PROJECTILE_CLEANUP_INTERVAL: 1000, // ms - how often to clean up expired projectiles
    TARGETING_UPDATE_FREQUENCY: 16     // ms - how often to update targeting
  },
  
  // Enemy system
  ENEMIES: {
    DEFAULT_SPAWN_DELAY: 1000,     // ms - delay between enemy spawns
    DESPAWN_DELAY: 500,           // ms - delay before removing defeated enemies
    MOVEMENT_UPDATE_INTERVAL: 16   // ms - movement update frequency
  },
  
  // Debug and logging
  DEBUG: {
    DEFAULT_LOG_COOLDOWN: 1000,    // ms - default cooldown for debug messages
    TARGETING_LOG_INTERVAL: 2000,  // ms - how often to log targeting info
    COOLDOWN_LOG_INTERVAL: 1000,   // ms - how often to log cooldown info
    ATTACK_LOG_INTERVAL: 1000,     // ms - how often to log attack info
    PROJECTILE_LOG_INTERVAL: 500   // ms - how often to log projectile info
  }
} as const;

// =============================================================================
// PROJECTILE LIFETIMES
// =============================================================================

export const PROJECTILE_LIFETIMES = {
  BASIC: 3000,              // ms
  CANNON_BALL: 4000,        // ms
  MAGIC_BOLT: 2500,         // ms
  ANTI_AIR_MISSILE: 3500    // ms
} as const;

// =============================================================================
// CONVERSION UTILITIES
// =============================================================================

export const TIME_UTILS = {
  // Convert seconds to milliseconds
  secondsToMs: (seconds: number): number => seconds * 1000,
  
  // Convert milliseconds to seconds
  msToSeconds: (ms: number): number => ms / 1000,
  
  // Calculate attack cooldown from attack speed
  attackSpeedToCooldown: (attackSpeed: number): number => 
    GAME_TIMINGS.COMBAT.ATTACK_COOLDOWN_BASE / attackSpeed,
  
  // Calculate movement distance based on speed and delta time
  calculateMovement: (speed: number, deltaTimeMs: number): number =>
    (speed * deltaTimeMs) / 1000
} as const;