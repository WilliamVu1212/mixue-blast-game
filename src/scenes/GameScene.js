/**
 * Mixue Blast - Game Scene
 * Scene gameplay chính
 */

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        // Initialize Particle Manager
        this.particles = new ParticleManager(this);

        // Initialize Sound Manager
        this.soundManager = getSoundManager(this);
        this.soundManager.init();
        this.soundManager.playBGM('bgm_game');

        // Tạo background
        this.createBackground();

        // Tạo UI elements
        this.createUI();

        // Tạo board và pass sound manager
        this.board = new Board(this);
        this.board.initialize();

        // Lắng nghe events từ board
        this.setupEventListeners();
    }

    /**
     * Shake camera for impact effects
     */
    shakeCamera(intensity = CONSTANTS.EFFECTS.SHAKE_INTENSITY, duration = CONSTANTS.EFFECTS.SHAKE_DURATION) {
        this.cameras.main.shake(duration, intensity);
    }

    createBackground() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Gradient background
        const graphics = this.add.graphics();

        for (let i = 0; i < height; i += 5) {
            const ratio = i / height;
            const r = Math.floor(0xE6 - ratio * 0x5E);
            const g = Math.floor(0x00);
            const b = Math.floor(0x12 - ratio * 0x12);
            const color = (r << 16) | (g << 8) | b;

            graphics.fillStyle(color, 1);
            graphics.fillRect(0, i, width, 5);
        }
        graphics.setDepth(-10);
    }

    createUI() {
        const centerX = this.cameras.main.width / 2;

        // Header panel (moved down to avoid browser chrome)
        this.createHeaderPanel(centerX, 100);

        // Score display
        this.scoreText = this.add.text(100, 80, 'ĐIỂM', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#FFD700'
        }).setOrigin(0.5);

        this.scoreValue = this.add.text(100, 110, '0', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Moves display
        this.movesText = this.add.text(380, 80, 'LƯỢT', {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#FFD700'
        }).setOrigin(0.5);

        this.movesValue = this.add.text(380, 110, CONSTANTS.GAME.INITIAL_MOVES.toString(), {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Level display
        this.add.text(centerX, 70, '🧊 LEVEL 1 🧊', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Target score
        this.add.text(centerX, 105, `Mục tiêu: ${CONSTANTS.GAME.TARGET_SCORE_BASE}`, {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#FFD700'
        }).setOrigin(0.5);

        // Progress bar
        this.createProgressBar(centerX, 150);

        // Mute button
        this.createMuteButton();

        // Back button
        this.createBackButton();
    }

    createHeaderPanel(x, y) {
        const panel = this.add.graphics();
        panel.fillStyle(0x000000, 0.4);
        panel.fillRoundedRect(20, 50, this.cameras.main.width - 40, 80, 15);
    }

    createProgressBar(x, y) {
        // Background
        const bgWidth = 300;
        this.progressBg = this.add.graphics();
        this.progressBg.fillStyle(0x000000, 0.5);
        this.progressBg.fillRoundedRect(x - bgWidth / 2, y, bgWidth, 15, 7);

        // Progress fill
        this.progressFill = this.add.graphics();
        this.updateProgressBar(0);
    }

    updateProgressBar(score) {
        const targetScore = CONSTANTS.GAME.TARGET_SCORE_BASE;
        const progress = Math.min(score / targetScore, 1);
        const bgWidth = 300;
        const centerX = this.cameras.main.width / 2;

        this.progressFill.clear();
        this.progressFill.fillStyle(0xFFD700, 1);
        this.progressFill.fillRoundedRect(
            centerX - bgWidth / 2 + 2,
            152,
            (bgWidth - 4) * progress,
            11,
            5
        );
    }

    createMuteButton() {
        const isMuted = this.soundManager ? this.soundManager.getMuted() : false;

        // Mute button background - moved up to stay in viewport
        this.muteBtn = this.add.text(this.cameras.main.width - 50, 765, isMuted ? '🔇' : '🔊', {
            fontSize: '28px'
        });
        this.muteBtn.setInteractive({ useHandCursor: true });
        this.muteBtn.setDepth(50);

        this.muteBtn.on('pointerdown', () => {
            if (this.soundManager) {
                this.soundManager.play('sfx_button');
                const muted = this.soundManager.toggleMute();
                this.muteBtn.setText(muted ? '🔇' : '🔊');
            }
        });

        this.muteBtn.on('pointerover', () => this.muteBtn.setScale(1.2));
        this.muteBtn.on('pointerout', () => this.muteBtn.setScale(1));
    }


    createBackButton() {
        const backBtn = this.add.text(30, 765, '← Menu', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        });
        backBtn.setInteractive({ useHandCursor: true });

        backBtn.on('pointerover', () => backBtn.setColor('#FFD700'));
        backBtn.on('pointerout', () => backBtn.setColor('#FFFFFF'));
        backBtn.on('pointerdown', () => {
            if (this.soundManager) {
                this.soundManager.play('sfx_button');
            }
            this.scene.start('MenuScene');
        });
    }

    setupEventListeners() {
        // Score changed
        this.events.on('scoreChanged', (score) => {
            this.scoreValue.setText(score.toString());
            this.updateProgressBar(score);

            // Animation khi score tăng
            this.tweens.add({
                targets: this.scoreValue,
                scaleX: 1.3,
                scaleY: 1.3,
                duration: 100,
                yoyo: true
            });

            // Kiểm tra win condition
            if (score >= CONSTANTS.GAME.TARGET_SCORE_BASE) {
                this.checkWinCondition();
            }
        });

        // Moves changed
        this.events.on('movesChanged', (moves) => {
            this.movesValue.setText(moves.toString());

            // Animation
            this.tweens.add({
                targets: this.movesValue,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 100,
                yoyo: true
            });

            // Cảnh báo khi sắp hết moves
            if (moves <= 5) {
                this.movesValue.setColor('#FF6B6B');
            }

            // Kiểm tra lose condition
            if (moves <= 0) {
                this.checkLoseCondition();
            }
        });

        // Power-up activated - screen shake
        this.events.on('powerupActivated', (type) => {
            this.shakeCamera(
                CONSTANTS.EFFECTS.POWERUP_SHAKE_INTENSITY,
                CONSTANTS.EFFECTS.POWERUP_SHAKE_DURATION
            );
        });
    }

    checkWinCondition() {
        if (this.gameEnded) return;
        this.gameEnded = true;
        this.board.isProcessing = true;

        this.time.delayedCall(500, () => {
            this.showGameOver(true);
        });
    }

    checkLoseCondition() {
        if (this.gameEnded) return;

        // Đợi cascade hoàn thành
        this.time.delayedCall(1000, () => {
            if (this.board.getScore() < CONSTANTS.GAME.TARGET_SCORE_BASE) {
                this.gameEnded = true;
                this.showGameOver(false);
            }
        });
    }

    showGameOver(isWin) {
        // Play win/lose sound
        if (this.soundManager) {
            this.soundManager.play(isWin ? 'sfx_win' : 'sfx_lose');
        }

        // Overlay
        const overlay = this.add.graphics();
        overlay.fillStyle(0x000000, 0.7);
        overlay.fillRect(0, 0, this.cameras.main.width, this.cameras.main.height);
        overlay.setDepth(100);

        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;

        // Panel
        const panel = this.add.graphics();
        panel.fillStyle(isWin ? 0x4CAF50 : 0xE60012, 1);
        panel.fillRoundedRect(centerX - 150, centerY - 150, 300, 300, 20);
        panel.setDepth(101);

        // Title
        const title = this.add.text(centerX, centerY - 80, isWin ? '🎉 TUYỆT VỜI! 🎉' : '😢 HẾT LƯỢT!', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        // Score
        this.add.text(centerX, centerY - 20, 'Điểm của bạn:', {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5).setDepth(102);

        this.add.text(centerX, centerY + 20, this.board.getScore().toString(), {
            fontSize: '42px',
            fontFamily: 'Arial',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        // Retry button
        const retryBg = this.add.graphics();
        retryBg.fillStyle(0xFFD700, 1);
        retryBg.fillRoundedRect(centerX - 80, centerY + 80, 160, 50, 25);
        retryBg.setDepth(102);

        const retryText = this.add.text(centerX, centerY + 105, '🔄 CHƠI LẠI', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#E60012',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        const retryHit = this.add.rectangle(centerX, centerY + 105, 160, 50);
        retryHit.setInteractive({ useHandCursor: true });
        retryHit.setDepth(103);

        retryHit.on('pointerdown', () => {
            if (this.soundManager) {
                this.soundManager.play('sfx_button');
            }
            this.scene.restart();
        });

        // Confetti for win
        if (isWin) {
            this.createConfetti();
        }
    }

    createConfetti() {
        // Use enhanced particle-based confetti
        this.particles.createWinConfetti();
    }
}
