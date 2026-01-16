/**
 * Mixue Blast - Particle Manager
 * Centralized particle effects for visual polish
 */

class ParticleManager {
    constructor(scene) {
        this.scene = scene;
    }

    /**
     * Gold sparkles when tiles match
     */
    createMatchSparkles(x, y, count = 8) {
        const colors = [0xFFD700, 0xFFA500, 0xFFFF00, 0xFFFFFF];

        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const speed = Phaser.Math.Between(80, 150);
            const size = Phaser.Math.Between(4, 8);
            const color = colors[Phaser.Math.Between(0, colors.length - 1)];

            const particle = this.scene.add.graphics();
            particle.fillStyle(color, 1);
            particle.fillCircle(0, 0, size);
            particle.x = x;
            particle.y = y;
            particle.setDepth(50);

            const targetX = x + Math.cos(angle) * speed;
            const targetY = y + Math.sin(angle) * speed;

            this.scene.tweens.add({
                targets: particle,
                x: targetX,
                y: targetY,
                alpha: 0,
                scaleX: 0.3,
                scaleY: 0.3,
                duration: Phaser.Math.Between(300, 500),
                ease: 'Quad.easeOut',
                onComplete: () => particle.destroy()
            });
        }
    }

    /**
     * Star burst when power-up is activated
     */
    createPowerupStars(x, y, powerupType = 1) {
        const count = powerupType === 1 ? 10 : 14; // Line: 10, Bomb: 14
        const color = powerupType === 1 ? 0xFFD700 : 0xFF6B6B;

        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const distance = Phaser.Math.Between(60, 120);

            // Create star shape
            const star = this.scene.add.graphics();
            star.fillStyle(color, 1);
            this.drawStar(star, 0, 0, 5, 10, 5);
            star.x = x;
            star.y = y;
            star.setDepth(55);

            const targetX = x + Math.cos(angle) * distance;
            const targetY = y + Math.sin(angle) * distance;

            this.scene.tweens.add({
                targets: star,
                x: targetX,
                y: targetY,
                alpha: 0,
                rotation: Math.PI * 2,
                scaleX: 1.5,
                scaleY: 1.5,
                duration: 400,
                ease: 'Quad.easeOut',
                onComplete: () => star.destroy()
            });
        }
    }

    /**
     * Draw a star shape
     */
    drawStar(graphics, cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        const step = Math.PI / spikes;

        graphics.beginPath();
        graphics.moveTo(cx, cy - outerRadius);

        for (let i = 0; i < spikes; i++) {
            let x = cx + Math.cos(rot) * outerRadius;
            let y = cy + Math.sin(rot) * outerRadius;
            graphics.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            graphics.lineTo(x, y);
            rot += step;
        }

        graphics.lineTo(cx, cy - outerRadius);
        graphics.closePath();
        graphics.fillPath();
    }

    /**
     * Enhanced confetti for win screen
     */
    createWinConfetti() {
        const colors = [0xFFD700, 0xFF6B6B, 0x4CAF50, 0x2196F3, 0xFF9800, 0xE91E63];
        const shapes = ['circle', 'rect', 'star'];
        const width = this.scene.cameras.main.width;
        const count = 50;

        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(0, width);
            const color = colors[Phaser.Math.Between(0, colors.length - 1)];
            const shape = shapes[Phaser.Math.Between(0, shapes.length - 1)];
            const size = Phaser.Math.Between(6, 14);

            const confetti = this.scene.add.graphics();
            confetti.fillStyle(color, 1);

            if (shape === 'circle') {
                confetti.fillCircle(0, 0, size / 2);
            } else if (shape === 'rect') {
                confetti.fillRect(-size / 2, -size / 4, size, size / 2);
            } else {
                this.drawStar(confetti, 0, 0, 5, size / 2, size / 4);
            }

            confetti.x = x;
            confetti.y = -20;
            confetti.setDepth(115);

            const targetY = this.scene.cameras.main.height + 50;
            const sway = Phaser.Math.Between(-80, 80);

            this.scene.tweens.add({
                targets: confetti,
                y: targetY,
                x: x + sway,
                rotation: Phaser.Math.Between(2, 8),
                duration: Phaser.Math.Between(2000, 3500),
                delay: i * 40,
                ease: 'Sine.easeIn',
                onComplete: () => confetti.destroy()
            });
        }
    }

    /**
     * Ripple effect for Area Bomb
     */
    createRippleEffect(x, y) {
        const rings = 3;

        for (let i = 0; i < rings; i++) {
            const ring = this.scene.add.graphics();
            ring.lineStyle(3 - i * 0.5, 0xFF6B6B, 0.8 - i * 0.2);
            ring.strokeCircle(0, 0, 20);
            ring.x = x;
            ring.y = y;
            ring.setDepth(45);

            this.scene.tweens.add({
                targets: ring,
                scaleX: 5 + i,
                scaleY: 5 + i,
                alpha: 0,
                duration: 400 + i * 100,
                delay: i * 80,
                ease: 'Quad.easeOut',
                onComplete: () => ring.destroy()
            });
        }
    }

    /**
     * Flash effect for Line Blast
     */
    createLineFlash(y, boardX, boardWidth) {
        const flash = this.scene.add.graphics();
        flash.fillStyle(0xFFD700, 0.9);
        flash.fillRect(boardX - 10, y - 3, boardWidth + 20, 6);
        flash.setDepth(45);

        // Expand and fade
        this.scene.tweens.add({
            targets: flash,
            alpha: 0,
            scaleY: 4,
            duration: 250,
            ease: 'Quad.easeOut',
            onComplete: () => flash.destroy()
        });

        // Add bright center line
        const centerLine = this.scene.add.graphics();
        centerLine.fillStyle(0xFFFFFF, 1);
        centerLine.fillRect(boardX - 10, y - 1, boardWidth + 20, 2);
        centerLine.setDepth(46);

        this.scene.tweens.add({
            targets: centerLine,
            alpha: 0,
            duration: 150,
            onComplete: () => centerLine.destroy()
        });
    }
}
