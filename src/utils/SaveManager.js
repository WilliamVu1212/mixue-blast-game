/**
 * Mixue Blast - Save Manager
 * Quản lý lưu trữ game progress vào localStorage
 */

class SaveManager {
    constructor() {
        this.storageKey = 'mixue_blast_save';
        this.load();
    }

    /**
     * Load save data từ localStorage
     */
    load() {
        try {
            const data = localStorage.getItem(this.storageKey);
            if (data) {
                this.data = JSON.parse(data);
            } else {
                this.data = this.getDefaultData();
            }
        } catch (e) {
            console.warn('SaveManager: Failed to load save data', e);
            this.data = this.getDefaultData();
        }
        return this.data;
    }

    /**
     * Save data vào localStorage
     */
    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
            return true;
        } catch (e) {
            console.warn('SaveManager: Failed to save data', e);
            return false;
        }
    }

    /**
     * Default save data
     */
    getDefaultData() {
        return {
            currentLevel: 1,
            highestLevel: 1,
            highScore: 0,
            totalStars: 0,
            levelScores: {}, // { "1": { score: 1000, stars: 3 }, ... }
            settings: {
                muted: false
            },
            stats: {
                totalGamesPlayed: 0,
                totalMatchesMade: 0,
                totalPowerupsUsed: 0
            }
        };
    }

    // ============ GETTERS ============

    getCurrentLevel() {
        return this.data.currentLevel || 1;
    }

    getHighestLevel() {
        return this.data.highestLevel || 1;
    }

    getHighScore() {
        return this.data.highScore || 0;
    }

    getTotalStars() {
        return this.data.totalStars || 0;
    }

    getLevelScore(level) {
        return this.data.levelScores[level] || null;
    }

    isMuted() {
        return this.data.settings?.muted || false;
    }

    // ============ SETTERS ============

    setCurrentLevel(level) {
        this.data.currentLevel = level;
        this.save();
    }

    /**
     * Hoàn thành level với điểm số
     * @param {number} level - Level vừa hoàn thành
     * @param {number} score - Điểm đạt được
     * @returns {object} - { isNewHighScore, starsEarned, isNewLevel }
     */
    completeLevel(level, score) {
        const result = {
            isNewHighScore: false,
            starsEarned: this.calculateStars(level, score),
            isNewLevel: false
        };

        // Cập nhật high score
        if (score > this.data.highScore) {
            this.data.highScore = score;
            result.isNewHighScore = true;
        }

        // Cập nhật level score
        const existingScore = this.data.levelScores[level];
        if (!existingScore || score > existingScore.score) {
            const previousStars = existingScore?.stars || 0;
            this.data.levelScores[level] = {
                score: score,
                stars: result.starsEarned
            };
            // Cập nhật total stars
            this.data.totalStars += (result.starsEarned - previousStars);
        }

        // Unlock next level
        if (level >= this.data.highestLevel) {
            this.data.highestLevel = level + 1;
            result.isNewLevel = true;
        }

        // Update current level to next
        this.data.currentLevel = level + 1;

        // Stats
        this.data.stats.totalGamesPlayed++;

        this.save();
        return result;
    }

    /**
     * Tính số sao dựa trên điểm
     */
    calculateStars(level, score) {
        const targets = this.getLevelTargets(level);
        if (score >= targets.threeStars) return 3;
        if (score >= targets.twoStars) return 2;
        if (score >= targets.oneStar) return 1;
        return 0;
    }

    /**
     * Lấy target scores cho level
     */
    getLevelTargets(level) {
        const baseScore = 3000;
        const increment = 500; // Mỗi level tăng 500 điểm

        const oneStar = baseScore + (level - 1) * increment;
        const twoStars = Math.floor(oneStar * 1.5);
        const threeStars = Math.floor(oneStar * 2);

        return {
            oneStar,
            twoStars,
            threeStars,
            target: oneStar // Target để pass level
        };
    }

    /**
     * Lấy số moves cho level
     */
    getLevelMoves(level) {
        // Bắt đầu với 30, giảm dần
        const baseMoves = 30;
        const reduction = Math.floor((level - 1) / 3); // Giảm 1 move mỗi 3 levels
        return Math.max(baseMoves - reduction, 20); // Minimum 20 moves
    }

    setMuted(muted) {
        this.data.settings.muted = muted;
        this.save();
    }

    addStat(statName, amount = 1) {
        if (this.data.stats[statName] !== undefined) {
            this.data.stats[statName] += amount;
            this.save();
        }
    }

    /**
     * Reset all progress
     */
    resetProgress() {
        this.data = this.getDefaultData();
        this.save();
    }
}

// Global instance
const saveManager = new SaveManager();
