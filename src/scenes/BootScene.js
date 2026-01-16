/**
 * Mixue Blast - Boot Scene
 * Scene đầu tiên để load assets
 */

class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Hiển thị loading UI
        this.createLoadingUI();

        // =====================
        // DEFAULT THEME ASSETS
        // =====================
        this.load.image('mixue_normal', 'assets/images/tiles/mixue_normal.png');
        this.load.image('mixue_angry', 'assets/images/tiles/mixue_angry.png');
        this.load.image('mixue_sad', 'assets/images/tiles/mixue_sad.png');
        this.load.image('mixue_love', 'assets/images/tiles/mixue_love.png');
        this.load.image('mixue_cool', 'assets/images/tiles/mixue_cool.png');
        this.load.image('powerup_cone', 'assets/images/tiles/powerup_cone.png');
        this.load.image('powerup_boba', 'assets/images/tiles/powerup_boba.png');

        // =====================
        // TẾT THEME ASSETS 🧧
        // =====================
        this.load.image('tet_normal', 'assets/images/themes/tet/tet_normal.png');
        this.load.image('tet_angry', 'assets/images/themes/tet/tet_angry.png');
        this.load.image('tet_sad', 'assets/images/themes/tet/tet_sad.png');
        this.load.image('tet_love', 'assets/images/themes/tet/tet_love.png');
        this.load.image('tet_cool', 'assets/images/themes/tet/tet_cool.png');
        this.load.image('tet_powerup_cone', 'assets/images/themes/tet/tet_powerup_cone.png');
        this.load.image('tet_powerup_boba', 'assets/images/themes/tet/tet_powerup_boba.png');
        this.load.image('tet_background', 'assets/images/themes/tet/tet_background.png');

        // =====================
        // NOEL THEME ASSETS 🎄
        // =====================
        this.load.image('noel_normal', 'assets/images/themes/noel/noel_normal.png');
        this.load.image('noel_angry', 'assets/images/themes/noel/noel_angry.png');
        this.load.image('noel_sad', 'assets/images/themes/noel/noel_sad.png');
        this.load.image('noel_love', 'assets/images/themes/noel/noel_love.png');
        this.load.image('noel_cool', 'assets/images/themes/noel/noel_cool.png');
        this.load.image('noel_powerup_cone', 'assets/images/themes/noel/noel_powerup_cone.png');
        this.load.image('noel_powerup_boba', 'assets/images/themes/noel/noel_powerup_boba.png');
        this.load.image('noel_background', 'assets/images/themes/noel/noel_background.png');

        // =====================
        // HALLOWEEN THEME ASSETS 🎃
        // =====================
        this.load.image('halloween_normal', 'assets/images/themes/halloween/halloween_normal.png');
        this.load.image('halloween_angry', 'assets/images/themes/halloween/halloween_angry.png');
        this.load.image('halloween_sad', 'assets/images/themes/halloween/halloween_sad.png');
        this.load.image('halloween_love', 'assets/images/themes/halloween/halloween_love.png');
        this.load.image('halloween_cool', 'assets/images/themes/halloween/halloween_cool.png');
        this.load.image('halloween_powerup_cone', 'assets/images/themes/halloween/halloween_powerup_cone.png');
        this.load.image('halloween_powerup_boba', 'assets/images/themes/halloween/halloween_powerup_boba.png');
        this.load.image('halloween_background', 'assets/images/themes/halloween/halloween_background.png');

        // Load background music (royalty-free from opengameart.org via CDN)
        // Menu BGM: Calm, relaxing tune
        this.load.audio('bgm_menu', [
            'https://opengameart.org/sites/default/files/audio_preview/Puzzle-Game_Looping.ogg.mp3'
        ]);

        // Game BGM: Upbeat, energetic puzzle music
        this.load.audio('bgm_game', [
            'https://opengameart.org/sites/default/files/audio_preview/Puzzle-Game-3_Looping.ogg.mp3'
        ]);

        // Event listeners cho loading progress
        this.load.on('progress', (value) => {
            this.progressBar.clear();
            this.progressBar.fillStyle(0xFFD700, 1);
            this.progressBar.fillRoundedRect(
                this.cameras.main.width / 2 - 150,
                this.cameras.main.height / 2 + 30,
                300 * value,
                20,
                10
            );
            this.progressText.setText(`${Math.floor(value * 100)}%`);
        });

        this.load.on('complete', () => {
            this.progressText.setText('Hoàn tất!');
        });
    }

    createLoadingUI() {
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;

        // Title
        this.add.text(centerX, centerY - 100, '🧊 MIXUE BLAST', {
            fontSize: '36px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(centerX, centerY - 50, 'Đang tải...', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#FFD700'
        }).setOrigin(0.5);

        // Progress bar background
        const progressBg = this.add.graphics();
        progressBg.fillStyle(0x000000, 0.5);
        progressBg.fillRoundedRect(centerX - 155, centerY + 25, 310, 30, 15);

        // Progress bar
        this.progressBar = this.add.graphics();

        // Progress text
        this.progressText = this.add.text(centerX, centerY + 80, '0%', {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5);
    }

    create() {
        // Chuyển sang Menu Scene sau khi load xong
        this.time.delayedCall(500, () => {
            this.scene.start('MenuScene');
        });
    }
}
