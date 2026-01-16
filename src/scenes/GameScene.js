/**
 * Mixue Blast - Game Scene
 * Scene gameplay chính
 */

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init(data) {
        // Receive game mode from MenuScene ('level' or 'timer')
        this.gameMode = data?.gameMode || 'level';
    }

    create() {
        this.gameEnded = false;

        // Mode-specific setup
        if (this.gameMode === 'timer') {
            // Timer Mode: 60 seconds, unlimited moves, highest score wins
            this.timeRemaining = 60;
            this.currentLevel = 0; // No levels in timer mode
            this.levelMoves = 999; // Unlimited moves
        } else {
            // Level Mode: Get current level from SaveManager
            this.currentLevel = saveManager.getCurrentLevel();
            this.levelTargets = saveManager.getLevelTargets(this.currentLevel);
            this.levelMoves = saveManager.getLevelMoves(this.currentLevel);
        }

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
        this.board = new Board(this, this.levelMoves);
        this.board.initialize();

        // Lắng nghe events từ board
        this.setupEventListeners();

        // Start timer for Timer Mode
        if (this.gameMode === 'timer') {
            this.startTimer();
        }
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

        // Right side: Timer or Moves depending on mode
        if (this.gameMode === 'timer') {
            // Timer Mode UI
            this.movesText = this.add.text(380, 80, '⏱️ THỜI GIAN', {
                fontSize: '14px',
                fontFamily: 'Arial',
                color: '#FF6B00'
            }).setOrigin(0.5);

            this.movesValue = this.add.text(380, 110, this.timeRemaining.toString(), {
                fontSize: '28px',
                fontFamily: 'Arial',
                color: '#FF6B00',
                fontStyle: 'bold'
            }).setOrigin(0.5);

            // Mode title
            this.add.text(centerX, 70, '⏱️ TIMER MODE ⏱️', {
                fontSize: '20px',
                fontFamily: 'Arial',
                color: '#FF6B00',
                fontStyle: 'bold'
            }).setOrigin(0.5);

            // Description
            this.add.text(centerX, 105, 'Ghi điểm cao nhất trong 60 giây!', {
                fontSize: '14px',
                fontFamily: 'Arial',
                color: '#FFD700'
            }).setOrigin(0.5);
        } else {
            // Level Mode UI
            this.movesText = this.add.text(380, 80, 'LƯỢT', {
                fontSize: '14px',
                fontFamily: 'Arial',
                color: '#FFD700'
            }).setOrigin(0.5);

            this.movesValue = this.add.text(380, 110, this.levelMoves.toString(), {
                fontSize: '28px',
                fontFamily: 'Arial',
                color: '#FFFFFF',
                fontStyle: 'bold'
            }).setOrigin(0.5);

            // Level display
            this.add.text(centerX, 70, `🧊 LEVEL ${this.currentLevel} 🧊`, {
                fontSize: '20px',
                fontFamily: 'Arial',
                color: '#FFFFFF',
                fontStyle: 'bold'
            }).setOrigin(0.5);

            // Target score
            this.add.text(centerX, 105, `Mục tiêu: ${this.levelTargets.target}`, {
                fontSize: '14px',
                fontFamily: 'Arial',
                color: '#FFD700'
            }).setOrigin(0.5);
        }

        // Progress bar (only for Level Mode)
        if (this.gameMode === 'level') {
            this.createProgressBar(centerX, 150);
        }

        // Combo meter (shows current combo multiplier)
        this.createComboMeter();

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
        if (this.gameMode === 'timer') return; // No progress bar in timer mode

        const targetScore = this.levelTargets?.target || CONSTANTS.GAME.TARGET_SCORE_BASE;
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

    /**
     * Create combo meter UI - shows current combo multiplier
     */
    createComboMeter() {
        const centerX = this.cameras.main.width / 2;
        const bottomY = this.cameras.main.height - 95;

        // Combo container (initially hidden until combo starts)
        this.comboContainer = this.add.container(centerX, bottomY);
        this.comboContainer.setAlpha(0);

        // Background
        const comboBg = this.add.graphics();
        comboBg.fillStyle(0x000000, 0.7);
        comboBg.fillRoundedRect(-80, -20, 160, 40, 20);
        this.comboContainer.add(comboBg);

        // Combo text
        this.comboText = this.add.text(0, 0, '🔥 COMBO x1.0', {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        this.comboContainer.add(this.comboText);

        // Glow effect
        this.comboGlow = this.add.graphics();
        this.comboContainer.add(this.comboGlow);
        this.comboContainer.sendToBack(this.comboGlow);
    }

    /**
     * Update combo meter with current combo level
     */
    updateComboMeter(cascadeCount, multiplier) {
        if (!this.comboContainer) return;

        if (cascadeCount > 1) {
            // Show combo meter
            this.comboContainer.setAlpha(1);

            // Update text with rainbow color based on combo level
            const colors = ['#FFFFFF', '#FFD700', '#FF6B6B', '#6BCB77', '#4D96FF', '#9B59B6'];
            const colorIndex = Math.min(cascadeCount - 1, colors.length - 1);

            this.comboText.setText(`🔥 COMBO x${multiplier.toFixed(1)}`);
            this.comboText.setColor(colors[colorIndex]);

            // Pulse animation
            this.tweens.add({
                targets: this.comboContainer,
                scaleX: 1.15,
                scaleY: 1.15,
                duration: 100,
                yoyo: true,
                ease: 'Quad.easeOut'
            });

            // Update glow based on combo level
            this.comboGlow.clear();
            const glowColors = [0xFFD700, 0xFF6B6B, 0x4D96FF, 0x9B59B6, 0x00FF00];
            const glowColor = glowColors[Math.min(cascadeCount - 2, glowColors.length - 1)];
            this.comboGlow.fillStyle(glowColor, 0.3);
            this.comboGlow.fillCircle(0, 0, 50 + cascadeCount * 10);

        } else {
            // Fade out combo meter when combo ends
            this.tweens.add({
                targets: this.comboContainer,
                alpha: 0,
                duration: 500,
                ease: 'Quad.easeOut'
            });
        }
    }

    startTimer() {
        // Update timer every second
        this.timerEvent = this.time.addEvent({
            delay: 1000,
            callback: () => {
                if (this.gameEnded) return;

                this.timeRemaining--;
                this.movesValue.setText(this.timeRemaining.toString());

                // Warning when time is low
                if (this.timeRemaining <= 10) {
                    this.movesValue.setColor('#FF0000');
                    // Pulse animation
                    this.tweens.add({
                        targets: this.movesValue,
                        scaleX: 1.2,
                        scaleY: 1.2,
                        duration: 100,
                        yoyo: true
                    });
                }

                // Time's up!
                if (this.timeRemaining <= 0) {
                    this.timerEvent.remove();
                    this.endTimerMode();
                }
            },
            repeat: 59 // 60 seconds
        });
    }

    endTimerMode() {
        if (this.gameEnded) return;
        this.gameEnded = true;
        this.board.isProcessing = true;

        // Play time's up sound
        if (this.soundManager) {
            this.soundManager.play('sfx_lose');
        }

        this.time.delayedCall(500, () => {
            this.showTimerModeResults();
        });
    }

    createMuteButton() {
        const isMuted = this.soundManager ? this.soundManager.getMuted() : false;

        // Mute button - positioned in bottom panel area
        this.muteBtn = this.add.text(this.cameras.main.width - 60, 680, isMuted ? '🔇' : '🔊', {
            fontSize: '24px'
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
        // Bottom button panel background - moved up to be visible
        const bottomPanel = this.add.graphics();
        bottomPanel.fillStyle(0x000000, 0.5);
        bottomPanel.fillRoundedRect(20, 655, this.cameras.main.width - 40, 50, 12);
        bottomPanel.setDepth(40);

        // Menu button (left side)
        const menuBtn = this.add.text(90, 680, '🏠 Menu', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        menuBtn.setInteractive({ useHandCursor: true });
        menuBtn.setDepth(50);

        menuBtn.on('pointerover', () => menuBtn.setColor('#FFD700'));
        menuBtn.on('pointerout', () => menuBtn.setColor('#FFFFFF'));
        menuBtn.on('pointerdown', () => {
            if (this.soundManager) {
                this.soundManager.play('sfx_button');
            }
            // Save current level before going back
            saveManager.setCurrentLevel(this.currentLevel);
            this.scene.start('MenuScene');
        });

        // Restart button (center) - RESET to Level 1
        const restartBtn = this.add.text(this.cameras.main.width / 2, 680, '🔄 Chơi lại', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        restartBtn.setInteractive({ useHandCursor: true });
        restartBtn.setDepth(50);

        restartBtn.on('pointerover', () => restartBtn.setColor('#FFD700'));
        restartBtn.on('pointerout', () => restartBtn.setColor('#FFFFFF'));
        restartBtn.on('pointerdown', () => {
            if (this.soundManager) {
                this.soundManager.play('sfx_button');
            }
            // Reset to Level 1 - start fresh
            saveManager.resetProgress();
            this.scene.restart();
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

            // Kiểm tra win condition - only in Level Mode
            if (this.gameMode === 'level' && this.levelTargets && score >= this.levelTargets.target) {
                this.checkWinCondition();
            }
        });

        // Moves changed - only relevant in Level Mode
        this.events.on('movesChanged', (moves) => {
            if (this.gameMode === 'timer') return; // Timer mode doesn't use moves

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

        // Combo changed - update combo meter UI
        this.events.on('comboChanged', (cascadeCount, multiplier) => {
            this.updateComboMeter(cascadeCount, multiplier);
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
            if (this.board.getScore() < this.levelTargets.target) {
                this.gameEnded = true;
                this.showGameOver(false);
            }
        });
    }

    showGameOver(isWin) {
        const finalScore = this.board.getScore();
        let result = null;

        // Save progress if won
        if (isWin) {
            result = saveManager.completeLevel(this.currentLevel, finalScore);
        }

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
        panel.fillRoundedRect(centerX - 160, centerY - 180, 320, 360, 20);
        panel.setDepth(101);

        // Title
        const title = this.add.text(centerX, centerY - 140, isWin ? '🎉 TUYỆT VỜI! 🎉' : '😢 HẾT LƯỢT!', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        // Level completed
        if (isWin) {
            this.add.text(centerX, centerY - 100, `Level ${this.currentLevel} Hoàn Thành!`, {
                fontSize: '16px',
                fontFamily: 'Arial',
                color: '#FFD700'
            }).setOrigin(0.5).setDepth(102);
        }

        // Stars display
        if (isWin && result) {
            const starsText = '⭐'.repeat(result.starsEarned) + '☆'.repeat(3 - result.starsEarned);
            this.add.text(centerX, centerY - 60, starsText, {
                fontSize: '36px'
            }).setOrigin(0.5).setDepth(102);

            // New high score indicator
            if (result.isNewHighScore) {
                this.add.text(centerX, centerY - 25, '🏆 KỶ LỤC MỚI!', {
                    fontSize: '16px',
                    fontFamily: 'Arial',
                    color: '#FFD700',
                    fontStyle: 'bold'
                }).setOrigin(0.5).setDepth(102);
            }
        }

        // Score
        this.add.text(centerX, centerY + 5, 'Điểm của bạn:', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5).setDepth(102);

        this.add.text(centerX, centerY + 40, finalScore.toString(), {
            fontSize: '36px',
            fontFamily: 'Arial',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        // Buttons
        if (isWin) {
            // Next Level button
            const nextBg = this.add.graphics();
            nextBg.fillStyle(0xFFD700, 1);
            nextBg.fillRoundedRect(centerX - 70, centerY + 80, 140, 45, 22);
            nextBg.setDepth(102);

            const nextText = this.add.text(centerX, centerY + 102, '▶ TIẾP TỤC', {
                fontSize: '18px',
                fontFamily: 'Arial',
                color: '#E60012',
                fontStyle: 'bold'
            }).setOrigin(0.5).setDepth(102);

            const nextHit = this.add.rectangle(centerX, centerY + 102, 140, 45);
            nextHit.setInteractive({ useHandCursor: true });
            nextHit.setDepth(103);

            nextHit.on('pointerdown', () => {
                if (this.soundManager) {
                    this.soundManager.play('sfx_button');
                }
                this.scene.restart(); // Will load next level
            });

            // Menu button
            const menuBtn = this.add.text(centerX, centerY + 145, '← Menu', {
                fontSize: '16px',
                fontFamily: 'Arial',
                color: '#FFFFFF'
            }).setOrigin(0.5).setDepth(102);
            menuBtn.setInteractive({ useHandCursor: true });
            menuBtn.on('pointerdown', () => {
                this.scene.start('MenuScene');
            });
        } else {
            // Retry button
            const retryBg = this.add.graphics();
            retryBg.fillStyle(0xFFD700, 1);
            retryBg.fillRoundedRect(centerX - 70, centerY + 80, 140, 45, 22);
            retryBg.setDepth(102);

            const retryText = this.add.text(centerX, centerY + 102, '🔄 THỎ LẠI', {
                fontSize: '18px',
                fontFamily: 'Arial',
                color: '#E60012',
                fontStyle: 'bold'
            }).setOrigin(0.5).setDepth(102);

            const retryHit = this.add.rectangle(centerX, centerY + 102, 140, 45);
            retryHit.setInteractive({ useHandCursor: true });
            retryHit.setDepth(103);

            retryHit.on('pointerdown', () => {
                if (this.soundManager) {
                    this.soundManager.play('sfx_button');
                }
                // Reset to current level before retry
                saveManager.setCurrentLevel(this.currentLevel);
                this.scene.restart();
            });

            // Menu button
            const menuBtn = this.add.text(centerX, centerY + 145, '← Menu', {
                fontSize: '16px',
                fontFamily: 'Arial',
                color: '#FFFFFF'
            }).setOrigin(0.5).setDepth(102);
            menuBtn.setInteractive({ useHandCursor: true });
            menuBtn.on('pointerdown', () => {
                saveManager.setCurrentLevel(this.currentLevel);
                this.scene.start('MenuScene');
            });
        }

        // Confetti for win
        if (isWin) {
            this.createConfetti();
        }
    }

    createConfetti() {
        // Use enhanced particle-based confetti
        this.particles.createWinConfetti();
    }

    showTimerModeResults() {
        const finalScore = this.board.getScore();
        const timerHighScore = saveManager.data.timerHighScore || 0;
        const isNewHighScore = finalScore > timerHighScore;

        // Save high score if new record
        if (isNewHighScore) {
            saveManager.data.timerHighScore = finalScore;
            saveManager.save();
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
        panel.fillStyle(0xFF6B00, 1);
        panel.fillRoundedRect(centerX - 160, centerY - 180, 320, 360, 20);
        panel.setDepth(101);

        // Title
        this.add.text(centerX, centerY - 140, '⏱️ HẾT GIỜ! ⏱️', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        // Score label
        this.add.text(centerX, centerY - 80, 'Điểm của bạn:', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5).setDepth(102);

        // Final Score
        this.add.text(centerX, centerY - 40, finalScore.toString(), {
            fontSize: '48px',
            fontFamily: 'Arial',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        // New high score indicator
        if (isNewHighScore) {
            this.add.text(centerX, centerY + 10, '🏆 KỶ LỤC MỚI! 🏆', {
                fontSize: '20px',
                fontFamily: 'Arial',
                color: '#FFD700',
                fontStyle: 'bold'
            }).setOrigin(0.5).setDepth(102);

            // Confetti for new high score
            this.createConfetti();
        } else {
            this.add.text(centerX, centerY + 10, `Kỷ lục: ${timerHighScore}`, {
                fontSize: '16px',
                fontFamily: 'Arial',
                color: '#FFFFFF'
            }).setOrigin(0.5).setDepth(102);
        }

        // Play Again button
        const playAgainBg = this.add.graphics();
        playAgainBg.fillStyle(0xFFD700, 1);
        playAgainBg.fillRoundedRect(centerX - 70, centerY + 60, 140, 45, 22);
        playAgainBg.setDepth(102);

        this.add.text(centerX, centerY + 82, '🔄 CHƠI LẠI', {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: '#FF6B00',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(102);

        const playAgainHit = this.add.rectangle(centerX, centerY + 82, 140, 45);
        playAgainHit.setInteractive({ useHandCursor: true });
        playAgainHit.setDepth(103);

        playAgainHit.on('pointerdown', () => {
            if (this.soundManager) {
                this.soundManager.play('sfx_button');
            }
            this.scene.restart();
        });

        // Menu button
        const menuBtn = this.add.text(centerX, centerY + 130, '🏠 Menu', {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#FFFFFF'
        }).setOrigin(0.5).setDepth(102);
        menuBtn.setInteractive({ useHandCursor: true });
        menuBtn.on('pointerdown', () => {
            if (this.soundManager) {
                this.soundManager.play('sfx_button');
            }
            this.scene.start('MenuScene');
        });
    }
}
