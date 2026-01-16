/**
 * Mixue Blast - Game Configuration
 * Cấu hình chính cho Phaser 3 game
 */

const GameConfig = {
    type: Phaser.AUTO,
    width: 480,
    height: 800,
    parent: 'game-container',
    backgroundColor: '#E60012',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        min: {
            width: 375,
            height: 667
        },
        max: {
            width: 480,
            height: 800
        }
    },
    scene: [], // Scenes will be added in main.js
    render: {
        pixelArt: false,
        antialias: false, // Disable to prevent blur when scaling
        roundPixels: true,
        powerPreference: 'high-performance'
    }
};
