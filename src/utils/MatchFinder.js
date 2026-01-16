/**
 * Mixue Blast - Match Finder Utility
 * Thuật toán phát hiện các chuỗi match trong grid
 */

const MatchFinder = {
    /**
     * Tìm tất cả matches trong grid
     * @param {Array} grid - Ma trận 2D chứa tile types
     * @returns {Array} Danh sách các matches
     */
    findMatches: function (grid) {
        const matches = [];
        const rows = grid.length;
        const cols = grid[0].length;

        // Tìm matches theo hàng ngang
        const horizontalMatches = this.findHorizontalMatches(grid, rows, cols);

        // Tìm matches theo hàng dọc
        const verticalMatches = this.findVerticalMatches(grid, rows, cols);

        return [...horizontalMatches, ...verticalMatches];
    },

    /**
     * Tìm matches theo hàng ngang
     */
    findHorizontalMatches: function (grid, rows, cols) {
        const matches = [];

        for (let row = 0; row < rows; row++) {
            let matchStart = 0;
            let matchType = grid[row][0];
            let matchLength = 1;

            for (let col = 1; col <= cols; col++) {
                const currentType = col < cols ? grid[row][col] : -1;

                if (currentType === matchType && matchType !== -1 && matchType !== null) {
                    matchLength++;
                } else {
                    // Kết thúc chuỗi match hiện tại
                    if (matchLength >= 3 && matchType !== null && matchType !== -1) {
                        const matchTiles = [];
                        for (let i = matchStart; i < matchStart + matchLength; i++) {
                            matchTiles.push({ row: row, col: i });
                        }
                        matches.push({
                            type: matchType,
                            tiles: matchTiles,
                            direction: 'horizontal',
                            length: matchLength
                        });
                    }

                    // Bắt đầu chuỗi mới
                    matchStart = col;
                    matchType = currentType;
                    matchLength = 1;
                }
            }
        }

        return matches;
    },

    /**
     * Tìm matches theo hàng dọc
     */
    findVerticalMatches: function (grid, rows, cols) {
        const matches = [];

        for (let col = 0; col < cols; col++) {
            let matchStart = 0;
            let matchType = grid[0][col];
            let matchLength = 1;

            for (let row = 1; row <= rows; row++) {
                const currentType = row < rows ? grid[row][col] : -1;

                if (currentType === matchType && matchType !== -1 && matchType !== null) {
                    matchLength++;
                } else {
                    // Kết thúc chuỗi match hiện tại
                    if (matchLength >= 3 && matchType !== null && matchType !== -1) {
                        const matchTiles = [];
                        for (let i = matchStart; i < matchStart + matchLength; i++) {
                            matchTiles.push({ row: i, col: col });
                        }
                        matches.push({
                            type: matchType,
                            tiles: matchTiles,
                            direction: 'vertical',
                            length: matchLength
                        });
                    }

                    // Bắt đầu chuỗi mới
                    matchStart = row;
                    matchType = currentType;
                    matchLength = 1;
                }
            }
        }

        return matches;
    },

    /**
     * Lấy tất cả positions của tiles matched (unique)
     * @param {Array} matches - Danh sách matches
     * @returns {Array} Unique positions
     */
    getMatchedPositions: function (matches) {
        const positionSet = new Set();
        const positions = [];

        matches.forEach(match => {
            match.tiles.forEach(tile => {
                const key = `${tile.row},${tile.col}`;
                if (!positionSet.has(key)) {
                    positionSet.add(key);
                    positions.push({ row: tile.row, col: tile.col });
                }
            });
        });

        return positions;
    },

    /**
     * Kiểm tra xem swap có tạo match không
     * @param {Array} grid - Grid hiện tại
     * @param {Object} pos1 - Vị trí tile 1
     * @param {Object} pos2 - Vị trí tile 2
     * @returns {Boolean} True nếu swap tạo match
     */
    checkSwapValid: function (grid, pos1, pos2) {
        // Clone grid và thực hiện swap tạm thời
        const tempGrid = grid.map(row => [...row]);

        // Swap
        const temp = tempGrid[pos1.row][pos1.col];
        tempGrid[pos1.row][pos1.col] = tempGrid[pos2.row][pos2.col];
        tempGrid[pos2.row][pos2.col] = temp;

        // Kiểm tra có match không
        const matches = this.findMatches(tempGrid);

        return matches.length > 0;
    },

    /**
     * Tính điểm từ matches
     * @param {Array} matches - Danh sách matches
     * @returns {Number} Tổng điểm
     */
    calculateMatchScore: function (matches) {
        let score = 0;

        matches.forEach(match => {
            switch (match.length) {
                case 3:
                    score += CONSTANTS.SCORE.MATCH_3;
                    break;
                case 4:
                    score += CONSTANTS.SCORE.MATCH_4;
                    break;
                case 5:
                default:
                    score += CONSTANTS.SCORE.MATCH_5;
                    break;
            }
        });

        return score;
    }
};
