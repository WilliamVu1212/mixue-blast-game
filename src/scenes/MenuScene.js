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

        // Initialize Theme Manager
        this.themeManager = getThemeManager();

        // Initialize Sound Manager and start menu BGM
        this.sound = getSoundManager(this);
        this.sound.init();
        this.sound.playBGM('bgm_menu');

        // Background gradient effect
        this.createBackground();

        // Logo / Title
        this.createTitle(centerX, 100);

        // Theme Selector (moved down to avoid overlap)
        this.createThemeSelector(centerX, 230);

        // High Score & Level Display
        this.createStatsPanel(centerX, 310);

        // Animated mascot preview
        this.createMascotPreview(centerX, centerY + 40);

        // Play button
        this.createPlayButton(centerX, centerY + 230);

        // Footer
        this.add.text(centerX, this.cameras.main.height - 30, 'Made with ❄️ by Mixue', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5).setAlpha(0.7);
    }

    createStatsPanel(x, y) {
        const highScore = saveManager.getHighScore();
        const currentLevel = saveManager.getCurrentLevel();
        const totalStars = saveManager.getTotalStars();

        // Stats background panel
        const panel = this.add.graphics();
        panel.fillStyle(0x000000, 0.4);
        panel.fillRoundedRect(x - 150, y - 25, 300, 50, 12);

        // High Score
        this.add.text(x - 100, y, `🏆 ${highScore}`, {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Current Level
        this.add.text(x, y, `📍 Level ${currentLevel}`, {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Total Stars
        this.add.text(x + 100, y, `⭐ ${totalStars}`, {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5);
    }

    /**
     * Create theme selector buttons
     */
    createThemeSelector(x, y) {
        // Title
        this.add.text(x, y - 30, '🎨 Chọn Theme:', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#FFD700'
        }).setOrigin(0.5);

        // Panel background
        const panel = this.add.graphics();
        panel.fillStyle(0x000000, 0.4);
        panel.fillRoundedRect(x - 160, y - 10, 320, 50, 12);

        // Theme buttons
        const themes = this.themeManager.getAvailableThemes();
        const buttonWidth = 70;
        const startX = x - ((themes.length - 1) * buttonWidth) / 2;
        const currentTheme = this.themeManager.getCurrentTheme();

        this.themeButtons = [];

        themes.forEach((theme, index) => {
            const btnX = startX + index * buttonWidth;
            const btnY = y + 12;

            // Button container
            const container = this.add.container(btnX, btnY);

            // Button background
            const isSelected = theme.key === currentTheme;
            const bg = this.add.graphics();
            bg.fillStyle(isSelected ? 0xFFD700 : 0x333333, 1);
            bg.fillRoundedRect(-28, -20, 56, 40, 8);
            if (isSelected) {
                bg.lineStyle(2, 0xFFFFFF, 1);
                bg.strokeRoundedRect(-28, -20, 56, 40, 8);
            }
            container.add(bg);

            // Theme icon
            const icon = this.add.text(0, -2, theme.icon, {
                fontSize: '22px'
            }).setOrigin(0.5);
            container.add(icon);

            // Theme name
            const name = this.add.text(0, 18, theme.name, {
                fontSize: '9px',
                fontFamily: 'Arial',
                color: isSelected ? '#000000' : '#FFFFFF'
            }).setOrigin(0.5);
            container.add(name);

            // Make interactive
            const hitArea = this.add.rectangle(0, 0, 56, 40, 0xffffff, 0);
            hitArea.setInteractive({ useHandCursor: true });
            container.add(hitArea);

            hitArea.on('pointerover', () => {
                if (theme.key !== this.themeManager.getCurrentTheme()) {
                    container.setScale(1.1);
                }
            });

            hitArea.on('pointerout', () => {
                container.setScale(1);
            });

            hitArea.on('pointerdown', () => {
                this.selectTheme(theme.key);
            });

            this.themeButtons.push({
                container,
                bg,
                name,
                themeKey: theme.key
            });
        });
    }

    /**
     * Handle theme selection
     */
    selectTheme(themeKey) {
        if (this.themeManager.setTheme(themeKey)) {
            // Play sound
            if (this.sound) {
                this.sound.play('sfx_select');
            }

            // Update button visuals
            this.themeButtons.forEach(btn => {
                const isSelected = btn.themeKey === themeKey;
                btn.bg.clear();
                btn.bg.fillStyle(isSelected ? 0xFFD700 : 0x333333, 1);
                btn.bg.fillRoundedRect(-28, -20, 56, 40, 8);
                if (isSelected) {
                    btn.bg.lineStyle(2, 0xFFFFFF, 1);
                    btn.bg.strokeRoundedRect(-28, -20, 56, 40, 8);
                }
                btn.name.setColor(isSelected ? '#000000' : '#FFFFFF');

                // Bounce animation for selected
                if (isSelected) {
                    this.tweens.add({
                        targets: btn.container,
                        scaleX: 1.2,
                        scaleY: 1.2,
                        duration: 100,
                        yoyo: true
                    });
                }
            });

            // Update mascot preview
            this.updateMascotPreview();
        }
    }

    /**
     * Update mascot preview with current theme
     */
    updateMascotPreview() {
        if (this.mascotContainers) {
            const tileKeys = this.themeManager.getTileKeys();
            this.mascotContainers.forEach((container, index) => {
                const children = container.getAll();
                children.forEach(child => {
                    if (child.type === 'Image') {
                        const newKey = tileKeys[index];
                        if (this.textures.exists(newKey)) {
                            child.setTexture(newKey);
                        }
                    }
                });
            });
        }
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
        // Get tile keys from ThemeManager (supports themed tiles)
        const tileKeys = this.themeManager ? this.themeManager.getTileKeys() :
            ['mixue_normal', 'mixue_angry', 'mixue_sad', 'mixue_love', 'mixue_cool'];

        const iconSize = 70;
        const spacing = 80;
        const startX = x - (tileKeys.length - 1) * spacing / 2;

        // Store containers for theme switching
        this.mascotContainers = [];

        tileKeys.forEach((key, index) => {
            const posX = startX + index * spacing;

            // Create container for proper scaling
            const container = this.add.container(posX, y);

            // White circular background with gold border
            const bgRadius = iconSize / 2 + 8;
            const bg = this.add.graphics();
            bg.fillStyle(0xFFFFFF, 1);
            bg.fillCircle(0, 0, bgRadius);
            bg.lineStyle(3, 0xFFD700, 1);
            bg.strokeCircle(0, 0, bgRadius);
            container.add(bg);

            if (this.textures.exists(key)) {
                const tile = this.add.image(0, 0, key);
                tile.setDisplaySize(iconSize, iconSize);
                container.add(tile);
            } else {
                // Fallback với colored circle
                const colors = [0x4CAF50, 0xF44336, 0x2196F3, 0xE91E63, 0x9C27B0];
                const fallback = this.add.graphics();
                fallback.fillStyle(colors[index], 1);
                fallback.fillCircle(0, 0, iconSize / 2);
                container.add(fallback);
            }

            // Entrance animation
            container.setScale(0);
            this.tweens.add({
                targets: container,
                scaleX: 1,
                scaleY: 1,
                duration: 400,
                delay: index * 100,
                ease: 'Back.easeOut'
            });

            this.mascotContainers.push(container);
        });
    }



    createPlayButton(x, y) {
        // Mode selection title
        this.add.text(x, y - 60, 'Chọn chế độ chơi:', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Level Mode Button (left)
        this.createModeButton(x - 105, y, '📊 Level Mode', 'level', 0x4CAF50);

        // Timer Mode Button (right)
        this.createModeButton(x + 105, y, '⏱️ Timer Mode', 'timer', 0xFF6B00);
    }

    createModeButton(x, y, text, mode, color) {
        // Button background
        const buttonBg = this.add.graphics();
        buttonBg.fillStyle(color, 1);
        buttonBg.fillRoundedRect(x - 95, y - 28, 190, 56, 28);

        // Button shadow
        const buttonShadow = this.add.graphics();
        buttonShadow.fillStyle(0x000000, 0.3);
        buttonShadow.fillRoundedRect(x - 92, y - 25, 190, 56, 28);
        buttonShadow.setDepth(-1);

        // Button text
        const buttonText = this.add.text(x, y, text, {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Mode description
        const desc = mode === 'level'
            ? 'Vượt qua các level'
            : 'Chơi trong 60 giây';
        this.add.text(x, y + 40, desc, {
            fontSize: '12px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5).setAlpha(0.8);

        // Interactive zone
        const hitArea = this.add.rectangle(x, y, 190, 56);
        hitArea.setInteractive({ useHandCursor: true });

        // Hover effects
        hitArea.on('pointerover', () => {
            this.tweens.add({
                targets: [buttonBg, buttonText],
                scaleX: 1.05,
                scaleY: 1.05,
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
                    // Pass game mode to GameScene
                    this.scene.start('GameScene', { gameMode: mode });
                }
            });
        });

        // Subtle pulse animation
        this.tweens.add({
            targets: buttonBg,
            alpha: { from: 1, to: 0.85 },
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
}
