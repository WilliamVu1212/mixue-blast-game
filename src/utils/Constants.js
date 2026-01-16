/**
 * Mixue Blast - Game Constants
 * Các hằng số dùng trong toàn bộ game
 */

const CONSTANTS = {
    // Grid Configuration
    GRID: {
        ROWS: 8,
        COLS: 8,
        CELL_SIZE: 52,
        SPACING: 4,
        OFFSET_X: 18,   // Căn giữa: (480 - (8*52 + 7*4)) / 2 = 18
        OFFSET_Y: 200
    },

    // Tile Types (5 loại cơ bản)
    TILE_TYPES: {
        NORMAL: 0,
        ANGRY: 1,
        SAD: 2,
        LOVE: 3,
        COOL: 4
    },

    // Power-up Types
    POWERUP_TYPES: {
        NONE: 0,
        LINE_BLAST: 1,    // Match-4: phá cả hàng/cột
        AREA_BOMB: 2      // Match-5: phá vùng 3x3
    },

    // Tile Keys (tên asset)
    TILE_KEYS: ['normal', 'angry', 'sad', 'love', 'cool'],

    // Placeholder Colors (khi không có assets)
    PLACEHOLDER_COLORS: {
        normal: 0x4CAF50,   // Xanh lá
        angry: 0xF44336,    // Đỏ
        sad: 0x2196F3,      // Xanh dương
        love: 0xE91E63,     // Hồng
        cool: 0x9C27B0      // Tím
    },

    // Brand Colors
    COLORS: {
        MIXUE_RED: 0xE60012,
        SNOW_WHITE: 0xFFFFFF,
        ICE_BLUE: 0x00A0E9,
        GOLD: 0xFFD700,
        DARK_RED: 0x8B0000
    },

    // Scoring
    SCORE: {
        MATCH_3: 100,
        MATCH_4: 250,
        MATCH_5: 500,
        L_SHAPE: 400,
        T_SHAPE: 400,
        POWERUP_LINE: 200,
        POWERUP_BOMB: 350
    },

    // Combo Multipliers (enhanced)
    COMBO: {
        CASCADE_1: 1.0,
        CASCADE_2: 1.5,
        CASCADE_3: 2.0,
        CASCADE_4: 3.0,
        CASCADE_5: 4.0,
        CASCADE_6_PLUS: 5.0
    },

    // Game Settings
    GAME: {
        INITIAL_MOVES: 30,
        TARGET_SCORE_BASE: 3000
    },

    // Animation Durations (ms)
    ANIM: {
        SWAP_DURATION: 200,
        DESTROY_DURATION: 250,
        FALL_DURATION: 300,
        BOUNCE_DURATION: 150
    },

    // Particle Settings
    PARTICLES: {
        SPARKLE_COUNT: 8,
        STAR_COUNT: 12,
        CONFETTI_COUNT: 50
    },

    // Screen Effects
    EFFECTS: {
        SHAKE_INTENSITY: 0.008,
        SHAKE_DURATION: 120,
        POWERUP_SHAKE_INTENSITY: 0.012,
        POWERUP_SHAKE_DURATION: 150
    }
};
