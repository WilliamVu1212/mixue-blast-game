/**
 * Mixue Blast - Menu Scene
 * Scene menu chính
 */

class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;

        // Initialize Sound Manager and start menu BGM
        this.sound = getSoundManager(this);
        this.sound.init();
        this.sound.playBGM('bgm_menu');

        // Background gradient effect
        this.createBackground();

        // Logo / Title
        this.createTitle(centerX, 150);

        // Animated mascot preview
        this.createMascotPreview(centerX, centerY - 50);

        // Play button
        this.createPlayButton(centerX, centerY + 150);

        // Footer
        this.add.text(centerX, this.cameras.main.height - 50, 'Made with ❄️ by Mixue', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5).setAlpha(0.7);
    }

    createBackground() {
        // Gradient từ đỏ đậm đến đỏ nhạt
        const graphics = this.add.graphics();

        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Tạo hiệu ứng gradient bằng nhiều rectangle
        for (let i = 0; i < height; i += 5) {
            const ratio = i / height;
            const r = Math.floor(0xE6 - ratio * 0x5E);
            const g = Math.floor(0x00);
            const b = Math.floor(0x12 - ratio * 0x12);
            const color = (r << 16) | (g << 8) | b;

            graphics.fillStyle(color, 1);
            graphics.fillRect(0, i, width, 5);
        }

        // Snowflake decorations
        this.createSnowflakes();
    }

    createSnowflakes() {
        for (let i = 0; i < 20; i++) {
            const x = Phaser.Math.Between(0, this.cameras.main.width);
            const y = Phaser.Math.Between(0, this.cameras.main.height);
            const size = Phaser.Math.Between(10, 20);

            const snowflake = this.add.text(x, y, '❄️', {
                fontSize: `${size}px`
            }).setAlpha(0.3);

            // Floating animation
            this.tweens.add({
                targets: snowflake,
                y: y + 20,
                alpha: { from: 0.3, to: 0.5 },
                duration: Phaser.Math.Between(2000, 4000),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }
    }

    createTitle(x, y) {
        // Main title with shadow
        const shadow = this.add.text(x + 3, y + 3, 'MIXUE BLAST', {
            fontSize: '42px',
            fontFamily: 'Arial',
            color: '#8B0000',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const title = this.add.text(x, y, 'MIXUE BLAST', {
            fontSize: '42px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold',
            stroke: '#FFD700',
            strokeThickness: 3
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(x, y + 50, '🧊 Match-3 Game 🧊', {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: '#FFD700'
        }).setOrigin(0.5);

        // Pulse animation
        this.tweens.add({
            targets: title,
            scaleX: 1.05,
            scaleY: 1.05,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    createMascotPreview(x, y) {
        // Container cho các mascot tiles
        const tileKeys = ['mixue_normal', 'mixue_angry', 'mixue_sad', 'mixue_love', 'mixue_cool'];
        const spacing = 55;
        const startX = x - (tileKeys.length - 1) * spacing / 2;

        tileKeys.forEach((key, index) => {
            let tile;

            if (this.textures.exists(key)) {
                tile = this.add.image(startX + index * spacing, y, key);
                tile.setDisplaySize(45, 45);

                // Save the target scale values BEFORE setting to 0
                const targetScaleX = tile.scaleX;
                const targetScaleY = tile.scaleY;

                // Start invisible, then animate to target scale
                tile.setScale(0);
                this.tweens.add({
                    targets: tile,
                    scaleX: targetScaleX,
                    scaleY: targetScaleY,
                    duration: 300,
                    delay: index * 80,
                    ease: 'Back.easeOut'
                });
            } else {
                // Fallback với colored circle
                const colors = [0x4CAF50, 0xF44336, 0x2196F3, 0xE91E63, 0x9C27B0];
                const graphics = this.add.graphics();
                graphics.fillStyle(colors[index], 1);
                graphics.fillCircle(startX + index * spacing, y, 22);
                // Graphics don't need animation
            }
        });
    }



    createPlayButton(x, y) {
        // Button background
        const buttonBg = this.add.graphics();
        buttonBg.fillStyle(0xFFD700, 1);
        buttonBg.fillRoundedRect(x - 100, y - 30, 200, 60, 30);

        // Button shadow
        const buttonShadow = this.add.graphics();
        buttonShadow.fillStyle(0x000000, 0.3);
        buttonShadow.fillRoundedRect(x - 97, y - 27, 200, 60, 30);
        buttonShadow.setDepth(-1);

        // Button text
        const buttonText = this.add.text(x, y, '▶ CHƠI NGAY', {
            fontSize: '24px',
            fontFamily: 'Arial',
            color: '#E60012',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Interactive zone
        const hitArea = this.add.rectangle(x, y, 200, 60);
        hitArea.setInteractive({ useHandCursor: true });

        // Hover effects
        hitArea.on('pointerover', () => {
            this.tweens.add({
                targets: [buttonBg, buttonText],
                scaleX: 1.1,
                scaleY: 1.1,
                duration: 100
            });
        });

        hitArea.on('pointerout', () => {
            this.tweens.add({
                targets: [buttonBg, buttonText],
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
        });

        // Click handler
        hitArea.on('pointerdown', () => {
            // Play button click sound
            if (this.sound && this.sound.play) {
                this.sound.play('sfx_button');
            }
            this.tweens.add({
                targets: [buttonBg, buttonText],
                scaleX: 0.95,
                scaleY: 0.95,
                duration: 50,
                yoyo: true,
                onComplete: () => {
                    this.scene.start('GameScene');
                }
            });
        });

        // Pulse animation
        this.tweens.add({
            targets: buttonBg,
            alpha: { from: 1, to: 0.8 },
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
}
