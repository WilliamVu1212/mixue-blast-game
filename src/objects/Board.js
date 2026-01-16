/**
 * Mixue Blast - Board Class
 * Quản lý grid 8x8 và các hoạt động trên board
 */

class Board {
    constructor(scene, initialMoves = CONSTANTS.GAME.INITIAL_MOVES) {
        this.scene = scene;
        this.rows = CONSTANTS.GRID.ROWS;
        this.cols = CONSTANTS.GRID.COLS;
        this.cellSize = CONSTANTS.GRID.CELL_SIZE;
        this.spacing = CONSTANTS.GRID.SPACING;
        this.offsetX = CONSTANTS.GRID.OFFSET_X;
        this.offsetY = CONSTANTS.GRID.OFFSET_Y;

        // Sound Manager reference
        this.soundManager = typeof getSoundManager !== 'undefined' ? getSoundManager(scene) : null;

        // Ma trận chứa tiles
        this.tiles = [];
        // Ma trận chứa tile types (cho MatchFinder)
        this.grid = [];

        // State management
        this.selectedTile = null;
        this.isProcessing = false;
        this.cascadeCount = 0;

        // Power-up positions to create after destruction
        this.pendingPowerups = [];

        // Score
        this.score = 0;
        this.moves = initialMoves;
    }

    /**
     * Khởi tạo board với tiles ngẫu nhiên
     */
    initialize() {
        // Tạo ma trận rỗng
        for (let row = 0; row < this.rows; row++) {
            this.tiles[row] = [];
            this.grid[row] = [];
        }

        // Tạo tiles, đảm bảo không có match sẵn
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const tileType = this.getRandomTileTypeNoMatch(row, col);
                this.createTile(row, col, tileType);
            }
        }

        // Vẽ background cho board
        this.drawBoardBackground();
    }

    /**
     * Vẽ background cho board
     */
    drawBoardBackground() {
        const boardWidth = this.cols * (this.cellSize + this.spacing) - this.spacing;
        const boardHeight = this.rows * (this.cellSize + this.spacing) - this.spacing;

        const bg = this.scene.add.graphics();
        bg.fillStyle(0x000000, 0.3);
        bg.fillRoundedRect(
            this.offsetX - 10,
            this.offsetY - 10,
            boardWidth + 20,
            boardHeight + 20,
            16
        );
        bg.setDepth(-1);
    }

    /**
     * Lấy loại tile ngẫu nhiên nhưng không tạo match
     */
    getRandomTileTypeNoMatch(row, col) {
        const numTypes = CONSTANTS.TILE_KEYS.length;
        let tileType;
        let attempts = 0;

        do {
            tileType = Phaser.Math.Between(0, numTypes - 1);
            attempts++;

            // Kiểm tra horizontal match
            if (col >= 2) {
                if (this.grid[row][col - 1] === tileType &&
                    this.grid[row][col - 2] === tileType) {
                    continue;
                }
            }

            // Kiểm tra vertical match
            if (row >= 2) {
                if (this.grid[row - 1][col] === tileType &&
                    this.grid[row - 2][col] === tileType) {
                    continue;
                }
            }

            break;
        } while (attempts < 50);

        return tileType;
    }

    /**
     * Tạo tile tại vị trí (row, col)
     */
    createTile(row, col, tileType, animated = false, powerupType = 0) {
        const x = this.offsetX + col * (this.cellSize + this.spacing) + this.cellSize / 2;
        const y = this.offsetY + row * (this.cellSize + this.spacing) + this.cellSize / 2;

        const tile = new Tile(this.scene, x, animated ? -50 : y, tileType, row, col, powerupType);

        // Thêm sự kiện click
        tile.on('pointerdown', () => this.onTileClick(tile));

        this.tiles[row][col] = tile;
        this.grid[row][col] = tileType;

        if (animated) {
            // Animation rơi từ trên xuống
            this.scene.tweens.add({
                targets: tile,
                y: y,
                duration: CONSTANTS.ANIM.FALL_DURATION,
                ease: 'Bounce.easeOut'
            });
        }

        return tile;
    }

    /**
     * Xử lý khi click vào tile
     */
    onTileClick(tile) {
        if (this.isProcessing || tile.isMatched) return;

        // Play select sound
        if (this.soundManager) {
            this.soundManager.play('sfx_select');
        }

        if (!this.selectedTile) {
            // Chọn tile đầu tiên
            this.selectedTile = tile;
            tile.select();
        } else if (this.selectedTile === tile) {
            // Click lại tile đã chọn → bỏ chọn
            tile.deselect();
            this.selectedTile = null;
        } else {
            // Đã chọn tile thứ hai
            if (this.areAdjacent(this.selectedTile, tile)) {
                // Hai tile liền kề → thử swap
                this.trySwap(this.selectedTile, tile);
            } else {
                // Không liền kề → chọn tile mới
                this.selectedTile.deselect();
                this.selectedTile = tile;
                tile.select();
            }
        }
    }

    /**
     * Kiểm tra hai tile có liền kề không
     */
    areAdjacent(tile1, tile2) {
        const rowDiff = Math.abs(tile1.row - tile2.row);
        const colDiff = Math.abs(tile1.col - tile2.col);

        return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
    }

    /**
     * Thử hoán đổi hai tile
     */
    trySwap(tile1, tile2) {
        tile1.deselect();
        tile2.deselect();
        this.selectedTile = null;
        this.isProcessing = true;

        // Kiểm tra nếu một trong hai là power-up → luôn swap được
        const hasPowerup = tile1.isPowerup() || tile2.isPowerup();

        // Kiểm tra swap có tạo match không
        const pos1 = { row: tile1.row, col: tile1.col };
        const pos2 = { row: tile2.row, col: tile2.col };

        const isValidSwap = hasPowerup || MatchFinder.checkSwapValid(this.grid, pos1, pos2);

        if (isValidSwap) {
            // Play swap sound
            if (this.soundManager) {
                this.soundManager.play('sfx_swap');
            }
            // Swap hợp lệ
            this.performSwap(tile1, tile2, () => {
                // Giảm số moves
                this.moves--;
                this.scene.events.emit('movesChanged', this.moves);

                // Reset cascade count
                this.cascadeCount = 0;

                // Kiểm tra power-up activation
                if (tile1.isPowerup() || tile2.isPowerup()) {
                    this.activatePowerups(tile1, tile2);
                } else {
                    // Xử lý matches thông thường
                    this.processMatches();
                }
            });
        } else {
            // Swap không hợp lệ → animation lắc và hoàn nguyên
            if (this.soundManager) {
                this.soundManager.play('sfx_invalid');
            }
            this.performInvalidSwap(tile1, tile2);
        }
    }

    /**
     * Kích hoạt power-ups khi swap
     */
    activatePowerups(tile1, tile2) {
        const positionsToDestroy = new Set();

        // Xử lý từng tile
        [tile1, tile2].forEach(tile => {
            if (tile.isPowerup()) {
                const affected = this.getPowerupAffectedPositions(tile);
                affected.forEach(pos => positionsToDestroy.add(`${pos.row},${pos.col}`));
            }
        });

        // Convert set to positions array
        const positions = Array.from(positionsToDestroy).map(key => {
            const [row, col] = key.split(',').map(Number);
            return { row, col };
        });

        // Tính điểm bonus từ power-up
        const bonusScore = tile1.isPowerup() && tile2.isPowerup()
            ? CONSTANTS.SCORE.POWERUP_LINE + CONSTANTS.SCORE.POWERUP_BOMB
            : (tile1.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST || tile2.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST)
                ? CONSTANTS.SCORE.POWERUP_LINE
                : CONSTANTS.SCORE.POWERUP_BOMB;

        this.score += bonusScore;
        this.scene.events.emit('scoreChanged', this.score);

        // Hiệu ứng đặc biệt
        this.playPowerupEffect(tile1.isPowerup() ? tile1 : tile2);

        // Destroy affected tiles
        this.destroyMatches(positions, () => {
            this.applyGravity(() => {
                this.fillEmptySpaces(() => {
                    this.scene.time.delayedCall(100, () => {
                        this.processMatches();
                    });
                });
            });
        });
    }

    /**
     * Lấy các vị trí bị ảnh hưởng bởi power-up
     */
    getPowerupAffectedPositions(tile) {
        const positions = [];

        if (tile.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST) {
            // Phá cả hàng
            for (let col = 0; col < this.cols; col++) {
                positions.push({ row: tile.row, col: col });
            }
        } else if (tile.powerupType === CONSTANTS.POWERUP_TYPES.AREA_BOMB) {
            // Phá vùng 3x3
            for (let r = tile.row - 1; r <= tile.row + 1; r++) {
                for (let c = tile.col - 1; c <= tile.col + 1; c++) {
                    if (r >= 0 && r < this.rows && c >= 0 && c < this.cols) {
                        positions.push({ row: r, col: c });
                    }
                }
            }
        }

        return positions;
    }

    /**
     * Hiệu ứng khi power-up được kích hoạt
     */
    playPowerupEffect(tile) {
        const x = tile.x;
        const y = tile.y;

        // Emit event for screen shake
        this.scene.events.emit('powerupActivated', tile.powerupType);

        // Play power-up sound based on type
        if (this.soundManager) {
            if (tile.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST) {
                this.soundManager.play('sfx_line');
            } else {
                this.soundManager.play('sfx_bomb');
            }
        }

        // Star burst particles
        if (this.scene.particles) {
            this.scene.particles.createPowerupStars(x, y, tile.powerupType);
        }

        if (tile.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST) {
            // Enhanced Line effect with ParticleManager
            const boardWidth = this.cols * (this.cellSize + this.spacing);
            if (this.scene.particles) {
                this.scene.particles.createLineFlash(y, this.offsetX, boardWidth);
            }

            // Additional line graphics
            const line = this.scene.add.graphics();
            line.fillStyle(0xFFD700, 0.8);
            line.fillRect(this.offsetX - 10, y - 5,
                this.cols * (this.cellSize + this.spacing), 10);

            this.scene.tweens.add({
                targets: line,
                alpha: 0,
                scaleY: 3,
                duration: 300,
                onComplete: () => line.destroy()
            });
        } else if (tile.powerupType === CONSTANTS.POWERUP_TYPES.AREA_BOMB) {
            // Enhanced ripple effect with ParticleManager
            if (this.scene.particles) {
                this.scene.particles.createRippleEffect(x, y);
            }

            // Explosion effect
            const circle = this.scene.add.graphics();
            circle.fillStyle(0xFF6B6B, 0.6);
            circle.fillCircle(x, y, 20);

            this.scene.tweens.add({
                targets: circle,
                scaleX: 4,
                scaleY: 4,
                alpha: 0,
                duration: 400,
                ease: 'Quad.easeOut',
                onComplete: () => circle.destroy()
            });
        }
    }

    /**
     * Thực hiện animation swap
     */
    performSwap(tile1, tile2, callback) {
        const x1 = tile1.x;
        const y1 = tile1.y;
        const x2 = tile2.x;
        const y2 = tile2.y;

        // Swap positions trong data
        const tempRow = tile1.row;
        const tempCol = tile1.col;

        tile1.setGridPosition(tile2.row, tile2.col);
        tile2.setGridPosition(tempRow, tempCol);

        // Update arrays
        this.tiles[tile1.row][tile1.col] = tile1;
        this.tiles[tile2.row][tile2.col] = tile2;
        this.grid[tile1.row][tile1.col] = tile1.tileType;
        this.grid[tile2.row][tile2.col] = tile2.tileType;

        // Animate
        this.scene.tweens.add({
            targets: tile1,
            x: x2,
            y: y2,
            duration: CONSTANTS.ANIM.SWAP_DURATION,
            ease: 'Quad.easeInOut'
        });

        this.scene.tweens.add({
            targets: tile2,
            x: x1,
            y: y1,
            duration: CONSTANTS.ANIM.SWAP_DURATION,
            ease: 'Quad.easeInOut',
            onComplete: callback
        });
    }

    /**
     * Animation swap không hợp lệ
     */
    performInvalidSwap(tile1, tile2) {
        const x1 = tile1.x;
        const y1 = tile1.y;
        const x2 = tile2.x;
        const y2 = tile2.y;

        // Swap đi
        this.scene.tweens.add({
            targets: tile1,
            x: x2,
            y: y2,
            duration: CONSTANTS.ANIM.SWAP_DURATION / 2,
            ease: 'Quad.easeInOut',
            yoyo: true,
            onComplete: () => {
                // Lắc nhẹ
                this.scene.tweens.add({
                    targets: [tile1, tile2],
                    x: '+=5',
                    duration: 50,
                    yoyo: true,
                    repeat: 2,
                    onComplete: () => {
                        this.isProcessing = false;
                    }
                });
            }
        });

        this.scene.tweens.add({
            targets: tile2,
            x: x1,
            y: y1,
            duration: CONSTANTS.ANIM.SWAP_DURATION / 2,
            ease: 'Quad.easeInOut',
            yoyo: true
        });
    }

    /**
     * Xử lý matches sau swap
     */
    processMatches() {
        const matches = MatchFinder.findMatches(this.grid);

        if (matches.length === 0) {
            this.isProcessing = false;
            return;
        }

        this.cascadeCount++;

        // Tính điểm với combo multiplier (enhanced)
        let baseScore = MatchFinder.calculateMatchScore(matches);
        let multiplier = 1.0;

        switch (this.cascadeCount) {
            case 1: multiplier = CONSTANTS.COMBO.CASCADE_1; break;
            case 2: multiplier = CONSTANTS.COMBO.CASCADE_2; break;
            case 3: multiplier = CONSTANTS.COMBO.CASCADE_3; break;
            case 4: multiplier = CONSTANTS.COMBO.CASCADE_4; break;
            case 5: multiplier = CONSTANTS.COMBO.CASCADE_5; break;
            default: multiplier = CONSTANTS.COMBO.CASCADE_6_PLUS; break;
        }

        const scoreGain = Math.floor(baseScore * multiplier);
        this.score += scoreGain;
        this.scene.events.emit('scoreChanged', this.score);

        // Emit combo event for UI meter
        this.scene.events.emit('comboChanged', this.cascadeCount, multiplier);

        // Hiển thị combo text nếu cascade > 1
        if (this.cascadeCount > 1) {
            // Play combo sound
            if (this.soundManager) {
                this.soundManager.play('sfx_combo');
            }
            this.showComboText(this.cascadeCount, multiplier);

            // Screen shake for high combos (4+)
            if (this.cascadeCount >= 4 && this.scene.cameras && this.scene.cameras.main) {
                const shakeIntensity = Math.min(0.005 + (this.cascadeCount - 3) * 0.002, 0.015);
                this.scene.cameras.main.shake(200, shakeIntensity);
            }
        } else {
            // Play match sound for regular matches
            if (this.soundManager) {
                this.soundManager.play('sfx_match');
            }
        }

        // Xác định power-ups cần tạo
        this.pendingPowerups = this.determinePowerups(matches);

        // Lấy positions cần destroy
        const matchedPositions = MatchFinder.getMatchedPositions(matches);

        // Destroy matched tiles
        this.destroyMatches(matchedPositions, () => {
            // Tạo power-ups tại vị trí đã xác định
            this.createPendingPowerups();

            // Sau khi destroy, rơi tiles xuống
            this.applyGravity(() => {
                // Fill tiles mới
                this.fillEmptySpaces(() => {
                    // Đệ quy kiểm tra matches mới (cascade)
                    this.scene.time.delayedCall(100, () => {
                        this.processMatches();
                    });
                });
            });
        });
    }

    /**
     * Hiển thị combo text - Enhanced with rainbow & bounce
     */
    showComboText(comboCount, multiplier) {
        const centerX = this.offsetX + (this.cols * (this.cellSize + this.spacing)) / 2;
        const centerY = this.offsetY + (this.rows * (this.cellSize + this.spacing)) / 2;

        // Rainbow colors for combo
        const rainbowColors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#9B59B6', '#FF6B6B'];
        const colorIndex = (comboCount - 1) % rainbowColors.length;

        const comboText = this.scene.add.text(centerX, centerY, `🔥 COMBO x${comboCount}! 🔥`, {
            fontSize: '36px',
            fontFamily: 'Arial',
            color: rainbowColors[colorIndex],
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 6,
            shadow: {
                offsetX: 2,
                offsetY: 2,
                color: '#000000',
                blur: 8,
                fill: true
            }
        });
        comboText.setOrigin(0.5);
        comboText.setDepth(100);
        comboText.setScale(0.3);

        // Bounce in animation
        this.scene.tweens.add({
            targets: comboText,
            scaleX: 1.2,
            scaleY: 1.2,
            duration: 200,
            ease: 'Back.easeOut',
            onComplete: () => {
                // Then float up and fade
                this.scene.tweens.add({
                    targets: comboText,
                    y: centerY - 60,
                    alpha: 0,
                    scaleX: 1.5,
                    scaleY: 1.5,
                    duration: 600,
                    ease: 'Quad.easeOut',
                    onComplete: () => comboText.destroy()
                });
            }
        });

        // Add glow pulse effect
        const glowColors = [0xFFD700, 0xFF6B6B, 0x4D96FF];
        const glow = this.scene.add.graphics();
        glow.fillStyle(glowColors[comboCount % glowColors.length], 0.3);
        glow.fillCircle(centerX, centerY, 60);
        glow.setDepth(99);

        this.scene.tweens.add({
            targets: glow,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 400,
            ease: 'Quad.easeOut',
            onComplete: () => glow.destroy()
        });
    }

    /**
     * Xác định power-ups từ matches
     */
    determinePowerups(matches) {
        const powerups = [];

        matches.forEach(match => {
            if (match.length >= 5) {
                // Match-5: Area Bomb
                const centerTile = match.tiles[Math.floor(match.tiles.length / 2)];
                powerups.push({
                    row: centerTile.row,
                    col: centerTile.col,
                    type: match.type,
                    powerupType: CONSTANTS.POWERUP_TYPES.AREA_BOMB
                });
            } else if (match.length === 4) {
                // Match-4: Line Blast
                const centerTile = match.tiles[Math.floor(match.tiles.length / 2)];
                powerups.push({
                    row: centerTile.row,
                    col: centerTile.col,
                    type: match.type,
                    powerupType: CONSTANTS.POWERUP_TYPES.LINE_BLAST
                });
            }
        });

        return powerups;
    }

    /**
     * Tạo power-ups sau khi destroy
     */
    createPendingPowerups() {
        this.pendingPowerups.forEach(pu => {
            // Chỉ tạo nếu vị trí còn trống
            if (this.tiles[pu.row][pu.col] === null) {
                const tile = this.createTile(pu.row, pu.col, pu.type, false, pu.powerupType);
                tile.playSpawnAnimation();

                // Play power-up create sound
                if (this.soundManager) {
                    this.soundManager.play('sfx_powerup');
                }

                // Hiệu ứng tạo power-up
                this.showPowerupCreatedText(pu);
            }
        });

        this.pendingPowerups = [];
    }

    /**
     * Hiển thị text khi tạo power-up
     */
    showPowerupCreatedText(powerup) {
        const x = this.offsetX + powerup.col * (this.cellSize + this.spacing) + this.cellSize / 2;
        const y = this.offsetY + powerup.row * (this.cellSize + this.spacing) + this.cellSize / 2;

        const text = powerup.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST
            ? '⚡ LINE!'
            : '💥 BOMB!';

        const powerupText = this.scene.add.text(x, y - 20, text, {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: powerup.powerupType === CONSTANTS.POWERUP_TYPES.LINE_BLAST ? '#FFD700' : '#FF6B6B',
            fontStyle: 'bold'
        });
        powerupText.setOrigin(0.5);
        powerupText.setDepth(100);

        this.scene.tweens.add({
            targets: powerupText,
            y: y - 50,
            alpha: 0,
            duration: 600,
            onComplete: () => powerupText.destroy()
        });
    }

    /**
     * Destroy các tiles đã match
     */
    destroyMatches(positions, callback) {
        let destroyCount = positions.length;

        if (destroyCount === 0 && callback) {
            callback();
            return;
        }

        // Show score popup at center of matched tiles
        if (positions.length >= 3) {
            const avgX = positions.reduce((sum, p) => sum + (this.offsetX + p.col * (this.cellSize + this.spacing) + this.cellSize / 2), 0) / positions.length;
            const avgY = positions.reduce((sum, p) => sum + (this.offsetY + p.row * (this.cellSize + this.spacing) + this.cellSize / 2), 0) / positions.length;

            // Determine score based on match size
            let score = CONSTANTS.SCORE.MATCH_3;
            if (positions.length === 4) score = CONSTANTS.SCORE.MATCH_4;
            else if (positions.length >= 5) score = CONSTANTS.SCORE.MATCH_5;

            this.showScorePopup(avgX, avgY, score);
        }

        positions.forEach(pos => {
            const tile = this.tiles[pos.row][pos.col];
            if (tile && !tile.isMatched) {
                // Create sparkles at tile position
                if (this.scene.particles) {
                    this.scene.particles.createMatchSparkles(tile.x, tile.y);
                }

                // Nếu tile là power-up, kích hoạt nó
                if (tile.isPowerup()) {
                    const affectedPositions = this.getPowerupAffectedPositions(tile);
                    this.playPowerupEffect(tile);

                    // Thêm các vị trí bị ảnh hưởng vào danh sách destroy
                    affectedPositions.forEach(aPos => {
                        if (!positions.some(p => p.row === aPos.row && p.col === aPos.col)) {
                            const affectedTile = this.tiles[aPos.row][aPos.col];
                            if (affectedTile && !affectedTile.isMatched) {
                                destroyCount++;
                                // Sparkles for power-up affected tiles too
                                if (this.scene.particles) {
                                    this.scene.particles.createMatchSparkles(affectedTile.x, affectedTile.y);
                                }
                                affectedTile.playDestroyAnimation(() => {
                                    destroyCount--;
                                    if (destroyCount <= 0 && callback) callback();
                                });
                                this.tiles[aPos.row][aPos.col] = null;
                                this.grid[aPos.row][aPos.col] = -1;
                            }
                        }
                    });
                }

                tile.playDestroyAnimation(() => {
                    destroyCount--;
                    if (destroyCount <= 0 && callback) {
                        callback();
                    }
                });
                this.tiles[pos.row][pos.col] = null;
                this.grid[pos.row][pos.col] = -1;
            } else {
                destroyCount--;
                if (destroyCount <= 0 && callback) {
                    callback();
                }
            }
        });
    }

    /**
     * Show floating score popup at position
     */
    showScorePopup(x, y, score) {
        const colors = {
            100: '#FFFFFF',
            250: '#FFD700',
            500: '#FF6B6B'
        };

        const color = colors[score] || '#FFFFFF';
        const fontSize = score >= 500 ? '28px' : score >= 250 ? '24px' : '20px';

        const popup = this.scene.add.text(x, y, `+${score}`, {
            fontSize: fontSize,
            fontFamily: 'Arial',
            color: color,
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        });
        popup.setOrigin(0.5);
        popup.setDepth(90);
        popup.setScale(0.5);

        // Scale up then float and fade
        this.scene.tweens.add({
            targets: popup,
            scaleX: 1.2,
            scaleY: 1.2,
            y: y - 30,
            duration: 150,
            ease: 'Back.easeOut',
            onComplete: () => {
                this.scene.tweens.add({
                    targets: popup,
                    y: y - 60,
                    alpha: 0,
                    duration: 400,
                    ease: 'Quad.easeOut',
                    onComplete: () => popup.destroy()
                });
            }
        });
    }

    /**
     * Áp dụng trọng lực - tiles rơi xuống
     */
    applyGravity(callback) {
        let hasFalling = false;
        let fallCount = 0;

        // Duyệt từ dưới lên trên, từ trái qua phải
        for (let col = 0; col < this.cols; col++) {
            let emptyRow = -1;

            for (let row = this.rows - 1; row >= 0; row--) {
                if (this.tiles[row][col] === null) {
                    if (emptyRow === -1) {
                        emptyRow = row;
                    }
                } else if (emptyRow !== -1) {
                    // Có tile phía trên, cần rơi xuống
                    const tile = this.tiles[row][col];
                    const newRow = emptyRow;

                    // Di chuyển trong data
                    this.tiles[newRow][col] = tile;
                    this.tiles[row][col] = null;
                    this.grid[newRow][col] = tile.tileType;
                    this.grid[row][col] = -1;

                    // Animation rơi
                    const newY = this.offsetY + newRow * (this.cellSize + this.spacing) + this.cellSize / 2;

                    hasFalling = true;
                    fallCount++;

                    tile.fallTo(newRow, newY, () => {
                        fallCount--;
                        if (fallCount <= 0 && callback) {
                            callback();
                        }
                    });
                    tile.col = col;

                    // Tìm empty row mới
                    emptyRow--;
                }
            }
        }

        if (!hasFalling && callback) {
            callback();
        }
    }

    /**
     * Fill các ô trống với tiles mới
     */
    fillEmptySpaces(callback) {
        let fillCount = 0;

        for (let col = 0; col < this.cols; col++) {
            for (let row = this.rows - 1; row >= 0; row--) {
                if (this.tiles[row][col] === null) {
                    fillCount++;
                    const tileType = Phaser.Math.Between(0, CONSTANTS.TILE_KEYS.length - 1);
                    this.createTile(row, col, tileType, true);
                }
            }
        }

        if (fillCount === 0 && callback) {
            callback();
        } else {
            // Đợi animation fill hoàn thành
            this.scene.time.delayedCall(CONSTANTS.ANIM.FALL_DURATION + 50, callback);
        }
    }

    /**
     * Get current score
     */
    getScore() {
        return this.score;
    }

    /**
     * Get remaining moves
     */
    getMoves() {
        return this.moves;
    }
}
