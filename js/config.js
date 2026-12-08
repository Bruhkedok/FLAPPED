/* ==========================================================================
   GAME CONFIGURATION
   Change any value here to tune gameplay, speed, sizing, or colors.
   ========================================================================== */

const CONFIG = {
  // Canvas & world dimensions (pixels)
  CANVAS_WIDTH: 400,
  CANVAS_HEIGHT: 600,
  GROUND_HEIGHT: 80,

  // Speed & difficulty
  PIPE_SPEED: 220,          // Horizontal scroll speed in pixels per second (change this single value!)
  PIPE_SPACING: 180,        // Horizontal distance between pipe pairs (pixels)
  PIPE_GAP: 150,            // Vertical opening between top and bottom pipes (pixels)
  PIPE_WIDTH: 60,
  PIPE_MIN_TOP: 60,         // Minimum height of the top pipe
  PIPE_MIN_BOTTOM: 60,      // Minimum height of the bottom pipe

  // Bird physics
  BIRD_X: 90,
  BIRD_START_Y: 240,
  BIRD_WIDTH: 34,
  BIRD_HEIGHT: 24,
  GRAVITY: 2000,            // Downward acceleration (pixels per second^2)
  FLAP_STRENGTH: -420,      // Upward velocity applied on flap (pixels per second)
  MAX_FALL_SPEED: 600,      // Terminal downward velocity (pixels per second)

  // Simple flat colors (easy to replace with your own palette or sprites later)
  COLORS: {
    SKY: "#004966",
    GROUND: "#ded895",
    GROUND_TOP: "#73bf2e",
    BIRD: "#f7d51d",
    BIRD_BORDER: "#333333",
    PIPE: "#004e00",
    PIPE_BORDER: "#075907",
    TEXT: "#ffffff",
    TEXT_SHADOW: "rgba(0, 0, 0, 0.5)",
    OVERLAY_BG: "rgba(0, 0, 0, 0.45)",
  },
};
