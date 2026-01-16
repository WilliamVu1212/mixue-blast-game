/**
 * Mixue Blast - Main Entry Point
 * Khởi tạo Phaser Game instance
 */

// Chờ DOM load xong
window.addEventListener('DOMContentLoaded', () => {
    // Thêm scenes vào config
    GameConfig.scene = [BootScene, MenuScene, GameScene];

    // Khởi tạo game
    const game = new Phaser.Game(GameConfig);

    // Resize handler
    window.addEventListener('resize', () => {
        game.scale.refresh();
    });

    // Đảm bảo game focus
    window.focus();

    console.log('🧊 Mixue Blast - Game Initialized!');
    console.log('📱 Resolution:', GameConfig.width, 'x', GameConfig.height);
});
