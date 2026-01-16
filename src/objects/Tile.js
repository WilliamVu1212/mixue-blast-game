/**
 * Mixue Blast - Tile Class
 * Đại diện cho một tile trong game
 */

class Tile extends Phaser.GameObjects.Container {
    constructor(scene, x, y, tileType, row, col, powerupType = 0) {
        super(scene, x, y);

        this.scene = scene;
        this.tileType = tileType;
        this.row = row;
        this.col = col;
        this.powerupType = powerupType; // 0: none, 1: line blast, 2: area bomb
        this.isSelected = false;
        this.isMatched = false;
        this.baseY = y; // Store base Y for idle animation

        // Tạo tile visual
        this.createTileVisual();

        // Thêm vào scene
        scene.add.existing(this);

        // Enable input
        this.setSize(CONSTANTS.GRID.CELL_SIZE, CONSTANTS.GRID.CELL_SIZE);
        this.setInteractive();

        // Add hover effects for desktop
        this.addHoverEffects();

        // Start idle animation (only for non-power-up tiles)
        if (powerupType === 0) {
            this.startIdleAnimation();
        }
    }

    createTileVisual() {
        // Get texture key from ThemeManager (supports themed tiles)
        const themeManager = typeof getThemeManager !== 'undefined' ? getThemeManager() : null;
        let textureKey;

        if (themeManager) {
            textureKey = themeManager.getTileKey(this.tileType);
        } else {
            const key = CONSTANTS.TILE_KEYS[this.tileType];
            textureKey = `mixue_${key}`;
        }

        // Add light cell background for better visibility
        this.cellBg = this.scene.add.graphics();
        this.cellBg.fillStyle(0xFFFFFF, 0.95);
        this.cellBg.fillRoundedRect(
            -CONSTANTS.GRID.CELL_SIZE / 2 + 2,
            -CONSTANTS.GRID.CELL_SIZE / 2 + 2,
            CONSTANTS.GRID.CELL_SIZE - 4,
            CONSTANTS.GRID.CELL_SIZE - 4,
            8
        );
        this.add(this.cellBg);

        // Kiểm tra xem texture có tồn tại không
        if (this.scene.textures.exists(textureKey)) {
            // Sử dụng sprite từ asset
            this.sprite = this.scene.add.image(0, 0, textureKey);
            this.sprite.setDisplaySize(CONSTANTS.GRID.CELL_SIZE - 4, CONSTANTS.GRID.CELL_SIZE - 4);
        } else {
            // Fallback: Sử dụng placeholder (colored rectangle)
            const key = CONSTANTS.TILE_KEYS[this.tileType];
            const color = CONSTANTS.PLACEHOLDER_COLORS[key];
            this.sprite = this.scene.add.graphics();
            this.sprite.fillStyle(color, 1);
            this.sprite.fillRoundedRect(
                -CONSTANTS.GRID.CELL_SIZE / 2 + 2,
                -CONSTANTS.GRID.CELL_SIZE / 2 + 2,
                CONSTANTS.GRID.CELL_SIZE - 4,
                CONSTANTS.GRID.CELL_SIZE - 4,
                8
            );

            // Thêm chữ cái để nhận diện
            const labels = ['N', 'A', 'S', 'L', 'C'];
            const label = this.scene.add.text(0, 0, labels[this.tileType], {
                fontSize: '20px',
                fontFamily: 'Arial',
                color: '#FFFFFF',
                fontStyle: 'bold'
            });
            label.setOrigin(0.5);
            this.add(label);
        }

        this.add(this.sprite);

        // Power-up indicator
        this.createPowerupIndicator();

        // Selection indicator
        this.selectionIndicator = this.scene.add.graphics();
        this.selectionIndicator.lineStyle(3, CONSTANTS.COLORS.GOLD, 1);
        this.selectionIndicator.strokeRoundedRect(
            -CONSTANTS.GRID.CELL_SIZE / 2,
            -CONSTANTS.GRID.CELL_SIZE / 2,
            CONSTANTS.GRID.CELL_SIZE,
            CONSTANTS.GRID.CELL_SIZE,
            8
        );
        this.selectionIndicator.setVisible(false);
        this.add(this.selectionIndicator);
    }

    /**
     * Start subtle idle breathing animation
     * DISABLED - users found it distracting
     */
    startIdleAnimation() {
        // Animation disabled to reduce visual noise
        // Original: tiles moved up/down 2px in a breathing pattern
    }

    /**
     * Stop idle animation (when selected or moving)
     */
    stopIdleAnimation() {
        if (this.idleTween) {
            this.idleTween.stop();
            this.idleTween = null;
        }
    }

    /**
     * Add hover effects for desktop interaction
     */
    addHoverEffects() {
        this.on('pointerover', () => {
            if (this.isMatched || this.isSelected) return;

            // Quick scale-up on hover
            this.scene.tweens.add({
                targets: this,
                scaleX: 1.08,
                scaleY: 1.08,
                duration: 80,
                ease: 'Quad.easeOut'
            });
        });

        this.on('pointerout', () => {
            if (this.isMatched || this.isSelected) return;

            // Return to normal scale
            this.scene.tweens.add({
                targets: this,
                scaleX: 1,
                scaleY: 1,
                duration: 80,
                ease: 'Quad.easeOut'
            });
        });
    }

    /**
     * Tạo visual indicator cho power-up
     */
    createPowerupIndicator() {
        if (this.powerupType === CONSTANTS.POWERUP_TYPES.NONE) return;

        this.powerupIndicator = this.scene.add.graphics();

        if (this.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST) {
            // Line Blast: vẽ mũi tên ngang
            this.powerupIndicator.lineStyle(3, 0xFFD700, 1);
            this.powerupIndicator.beginPath();
            this.powerupIndicator.moveTo(-15, 0);
            this.powerupIndicator.lineTo(15, 0);
            this.powerupIndicator.moveTo(10, -5);
            this.powerupIndicator.lineTo(15, 0);
            this.powerupIndicator.lineTo(10, 5);
            this.powerupIndicator.moveTo(-10, -5);
            this.powerupIndicator.lineTo(-15, 0);
            this.powerupIndicator.lineTo(-10, 5);
            this.powerupIndicator.strokePath();

            // Glow effect
            this.scene.tweens.add({
                targets: this,
                alpha: { from: 1, to: 0.7 },
                duration: 500,
                yoyo: true,
                repeat: -1
            });
        } else if (this.powerupType === CONSTANTS.POWERUP_TYPES.AREA_BOMB) {
            // Area Bomb: vẽ vòng tròn
            this.powerupIndicator.lineStyle(3, 0xFF6B6B, 1);
            this.powerupIndicator.strokeCircle(0, 0, 18);
            this.powerupIndicator.fillStyle(0xFF6B6B, 0.3);
            this.powerupIndicator.fillCircle(0, 0, 15);

            // Pulse animation
            this.scene.tweens.add({
                targets: this,
                scaleX: 1.1,
                scaleY: 1.1,
                duration: 400,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }

        this.add(this.powerupIndicator);
    }

    /**
     * Chuyển tile thành power-up
     */
    convertToPowerup(powerupType) {
        this.powerupType = powerupType;
        this.stopIdleAnimation();
        this.createPowerupIndicator();

        // Flash effect
        this.scene.tweens.add({
            targets: this,
            alpha: 0.5,
            duration: 100,
            yoyo: true,
            repeat: 2
        });
    }

    /**
     * Kiểm tra có phải power-up không
     */
    isPowerup() {
        return this.powerupType !== CONSTANTS.POWERUP_TYPES.NONE;
    }

    select() {
        this.isSelected = true;
        this.selectionIndicator.setVisible(true);
        this.stopIdleAnimation();

        // Animation nhẹ khi được chọn
        this.scene.tweens.add({
            targets: this,
            scaleX: 1.1,
            scaleY: 1.1,
            duration: 100,
            ease: 'Back.easeOut'
        });
    }

    deselect() {
        this.isSelected = false;
        this.selectionIndicator.setVisible(false);

        // Trở về kích thước bình thường
        this.scene.tweens.add({
            targets: this,
            scaleX: 1,
            scaleY: 1,
            duration: 100,
            ease: 'Back.easeOut'
        });

        // Restart idle animation
        if (!this.isPowerup()) {
            this.baseY = this.y;
            this.startIdleAnimation();
        }
    }

    /**
     * Animation khi tile bị destroy (match) - Enhanced with rotation
     */
    playDestroyAnimation(callback) {
        this.isMatched = true;
        this.stopIdleAnimation();

        // Enhanced destroy with scale, rotation, and alpha
        this.scene.tweens.add({
            targets: this,
            scaleX: 0,
            scaleY: 0,
            alpha: 0,
            rotation: Phaser.Math.Between(-1, 1) * 0.5,
            duration: CONSTANTS.ANIM.DESTROY_DURATION,
            ease: 'Back.easeIn',
            onComplete: () => {
                if (callback) callback();
                this.destroy();
            }
        });
    }

    /**
     * Animation rơi xuống vị trí mới
     */
    fallTo(newRow, newY, callback) {
        this.row = newRow;
        this.stopIdleAnimation();

        this.scene.tweens.add({
            targets: this,
            y: newY,
            duration: CONSTANTS.ANIM.FALL_DURATION,
            ease: 'Bounce.easeOut',
            onComplete: () => {
                this.baseY = newY;
                if (!this.isPowerup()) {
                    this.startIdleAnimation();
                }
                if (callback) callback();
            }
        });
    }

    /**
     * Animation bounce khi spawn
     */
    playSpawnAnimation() {
        this.setScale(0);
        this.alpha = 0;
        this.stopIdleAnimation();

        this.scene.tweens.add({
            targets: this,
            scaleX: 1,
            scaleY: 1,
            alpha: 1,
            duration: 200,
            ease: 'Back.easeOut',
            onComplete: () => {
                this.baseY = this.y;
                if (!this.isPowerup()) {
                    this.startIdleAnimation();
                }
            }
        });
    }

    /**
     * Cập nhật grid position
     */
    setGridPosition(row, col) {
        this.row = row;
        this.col = col;
    }
}

