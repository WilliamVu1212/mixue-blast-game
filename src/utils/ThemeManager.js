/**
 * Mixue Blast - Theme Manager
 * Manages seasonal themes (Default, Tết, Noel, Halloween)
 */

class ThemeManager {
    constructor() {
        // Available themes
        this.THEMES = {
            default: {
                name: 'Default',
                icon: '🧊',
                tiles: ['mixue_normal', 'mixue_angry', 'mixue_sad', 'mixue_love', 'mixue_cool'],
                powerups: ['powerup_cone', 'powerup_boba'],
                background: null, // Use gradient
                folder: 'tiles'
            },
            tet: {
                name: 'Tết',
                icon: '🧧',
                tiles: ['tet_normal', 'tet_angry', 'tet_sad', 'tet_love', 'tet_cool'],
                powerups: ['tet_powerup_cone', 'tet_powerup_boba'],
                background: 'tet_background',
                folder: 'themes/tet'
            },
            noel: {
                name: 'Giáng Sinh',
                icon: '🎄',
                tiles: ['noel_normal', 'noel_angry', 'noel_sad', 'noel_love', 'noel_cool'],
                powerups: ['noel_powerup_cone', 'noel_powerup_boba'],
                background: 'noel_background',
                folder: 'themes/noel'
            },
            halloween: {
                name: 'Halloween',
                icon: '🎃',
                tiles: ['halloween_normal', 'halloween_angry', 'halloween_sad', 'halloween_love', 'halloween_cool'],
                powerups: ['halloween_powerup_cone', 'halloween_powerup_boba'],
                background: 'halloween_background',
                folder: 'themes/halloween'
            }
        };

        // Load saved theme or use default
        this.currentTheme = localStorage.getItem('mixue_theme') || 'default';
    }

    /**
     * Get current theme name
     */
    getCurrentTheme() {
        return this.currentTheme;
    }

    /**
     * Get current theme config
     */
    getThemeConfig() {
        return this.THEMES[this.currentTheme] || this.THEMES.default;
    }

    /**
     * Set current theme and save to localStorage
     */
    setTheme(themeName) {
        if (this.THEMES[themeName]) {
            this.currentTheme = themeName;
            localStorage.setItem('mixue_theme', themeName);
            console.log(`🎨 Theme changed to: ${this.THEMES[themeName].name}`);
            return true;
        }
        return false;
    }

    /**
     * Get tile keys for current theme (for TILE_KEYS replacement)
     */
    getTileKeys() {
        return this.getThemeConfig().tiles;
    }

    /**
     * Get tile key by index for current theme
     */
    getTileKey(index) {
        const tiles = this.getThemeConfig().tiles;
        return tiles[index] || tiles[0];
    }

    /**
     * Get powerup keys for current theme
     */
    getPowerupKeys() {
        return this.getThemeConfig().powerups;
    }

    /**
     * Get background key for current theme (null for gradient)
     */
    getBackgroundKey() {
        return this.getThemeConfig().background;
    }

    /**
     * Get all available themes for UI
     */
    getAvailableThemes() {
        return Object.entries(this.THEMES).map(([key, theme]) => ({
            key,
            name: theme.name,
            icon: theme.icon
        }));
    }

    /**
     * Check if current theme is the specified theme
     */
    isTheme(themeName) {
        return this.currentTheme === themeName;
    }
}

// Global theme manager instance
let themeManager = null;

function getThemeManager() {
    if (!themeManager) {
        themeManager = new ThemeManager();
    }
    return themeManager;
}
