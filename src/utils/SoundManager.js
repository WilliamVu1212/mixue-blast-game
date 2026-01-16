/**
 * Mixue Blast - Sound Manager
 * Quản lý audio với Web Audio API procedural sounds
 */

class SoundManager {
    constructor(scene) {
        this.scene = scene;
        this.sounds = {};
        this.bgm = null;
        this.bgmKey = null;

        // Load mute state from localStorage
        this.isMuted = localStorage.getItem('mixue_muted') === 'true';
        this.sfxVolume = parseFloat(localStorage.getItem('mixue_sfx_volume') || '0.5');
        this.bgmVolume = parseFloat(localStorage.getItem('mixue_bgm_volume') || '0.3');

        // Web Audio context for procedural sounds
        this.audioContext = null;

        // Initialize audio context on first user interaction
        this.initialized = false;
    }

    /**
     * Initialize Web Audio context (must be called after user interaction)
     */
    init() {
        if (this.initialized) return;

        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.initialized = true;
            console.log('🔊 SoundManager initialized');
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    }

    /**
     * Ensure audio context is ready
     */
    ensureContext() {
        if (!this.initialized) {
            this.init();
        }
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    /**
     * Play a sound effect
     */
    play(soundKey) {
        if (this.isMuted) return;

        this.ensureContext();
        if (!this.audioContext) return;

        switch (soundKey) {
            case 'sfx_select':
                this.playClick();
                break;
            case 'sfx_swap':
                this.playWhoosh();
                break;
            case 'sfx_match':
                this.playMatch();
                break;
            case 'sfx_combo':
                this.playCombo();
                break;
            case 'sfx_powerup':
                this.playPowerupCreate();
                break;
            case 'sfx_line':
                this.playLineBlast();
                break;
            case 'sfx_bomb':
                this.playBomb();
                break;
            case 'sfx_invalid':
                this.playInvalid();
                break;
            case 'sfx_win':
                this.playWin();
                break;
            case 'sfx_lose':
                this.playLose();
                break;
            case 'sfx_button':
                this.playButton();
                break;
        }
    }

    /**
     * Play click sound (short tick)
     */
    playClick() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.05);

        gain.gain.setValueAtTime(this.sfxVolume * 0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
    }

    /**
     * Play whoosh sound (swap)
     */
    playWhoosh() {
        const ctx = this.audioContext;
        const bufferSize = ctx.sampleRate * 0.2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1000, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.2);
        filter.Q.value = 1;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(this.sfxVolume * 0.4, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(ctx.currentTime);
    }

    /**
     * Play match success (happy ting)
     */
    playMatch() {
        const ctx = this.audioContext;
        const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 chord

        frequencies.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);

            const startTime = ctx.currentTime + i * 0.03;
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(this.sfxVolume * 0.3, startTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

            osc.start(startTime);
            osc.stop(startTime + 0.4);
        });
    }

    /**
     * Play combo sparkle
     */
    playCombo() {
        const ctx = this.audioContext;
        const notes = [784, 988, 1175, 1318, 1568]; // G5 to G6 arpeggio

        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            const startTime = ctx.currentTime + i * 0.05;
            osc.frequency.setValueAtTime(freq, startTime);

            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(this.sfxVolume * 0.25, startTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);

            osc.start(startTime);
            osc.stop(startTime + 0.15);
        });
    }

    /**
     * Play power-up create (magic shimmer)
     */
    playPowerupCreate() {
        const ctx = this.audioContext;

        // Rising shimmer
        for (let i = 0; i < 6; i++) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            const startTime = ctx.currentTime + i * 0.06;
            const freq = 600 + i * 200;
            osc.frequency.setValueAtTime(freq, startTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.5, startTime + 0.1);

            gain.gain.setValueAtTime(this.sfxVolume * 0.2, startTime);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);

            osc.start(startTime);
            osc.stop(startTime + 0.15);
        }
    }

    /**
     * Play line blast (laser zap)
     */
    playLineBlast() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3);

        gain.gain.setValueAtTime(this.sfxVolume * 0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.35);
    }

    /**
     * Play bomb explosion
     */
    playBomb() {
        const ctx = this.audioContext;

        // Create noise for explosion
        const bufferSize = ctx.sampleRate * 0.5;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 0.5);
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.4);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(this.sfxVolume * 0.5, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(ctx.currentTime);

        // Low thump
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.connect(oscGain);
        oscGain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(80, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.3);

        oscGain.gain.setValueAtTime(this.sfxVolume * 0.5, ctx.currentTime);
        oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
    }

    /**
     * Play invalid swap (error bonk)
     */
    playInvalid() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'square';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.setValueAtTime(150, ctx.currentTime + 0.08);

        gain.gain.setValueAtTime(this.sfxVolume * 0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.2);
    }

    /**
     * Play win fanfare
     */
    playWin() {
        const ctx = this.audioContext;
        const melody = [523, 659, 784, 1047]; // C5, E5, G5, C6

        melody.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            const startTime = ctx.currentTime + i * 0.15;
            osc.frequency.setValueAtTime(freq, startTime);

            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(this.sfxVolume * 0.4, startTime + 0.05);
            gain.gain.setValueAtTime(this.sfxVolume * 0.4, startTime + 0.25);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5);

            osc.start(startTime);
            osc.stop(startTime + 0.5);
        });

        // Final chord
        const chordTime = ctx.currentTime + 0.6;
        [523, 659, 784, 1047].forEach(freq => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, chordTime);

            gain.gain.setValueAtTime(this.sfxVolume * 0.3, chordTime);
            gain.gain.exponentialRampToValueAtTime(0.001, chordTime + 1);

            osc.start(chordTime);
            osc.stop(chordTime + 1);
        });
    }

    /**
     * Play lose sound (sad descending)
     */
    playLose() {
        const ctx = this.audioContext;
        const notes = [392, 349, 311, 262]; // G4, F4, Eb4, C4

        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            const startTime = ctx.currentTime + i * 0.25;
            osc.frequency.setValueAtTime(freq, startTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.95, startTime + 0.3);

            gain.gain.setValueAtTime(this.sfxVolume * 0.3, startTime);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

            osc.start(startTime);
            osc.stop(startTime + 0.35);
        });
    }

    /**
     * Play button click
     */
    playButton() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08);

        gain.gain.setValueAtTime(this.sfxVolume * 0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
    }

    /**
     * Start background music using Phaser's audio system or enhanced procedural fallback
     */
    playBGM(key) {
        if (this.isMuted) return;

        // Stop any currently playing BGM
        this.stopBGM();

        this.bgmKey = key;

        // Check if audio is loaded in Phaser's cache
        if (this.scene.cache.audio.exists(key)) {
            try {
                this.bgm = this.scene.sound.add(key, {
                    loop: true,
                    volume: this.bgmVolume
                });
                this.bgm.play();
                console.log(`🎵 Playing BGM: ${key}`);
                return;
            } catch (e) {
                console.warn('Failed to play BGM:', e);
            }
        }

        // Fallback: Enhanced procedural music
        console.log(`🎶 Starting procedural BGM: ${key}`);
        this.startProceduralBGM(key);
    }

    /**
     * Enhanced procedural BGM with melody
     */
    startProceduralBGM(key) {
        // Menu: No music (was causing annoying droning)
        if (key === 'bgm_menu') {
            console.log('🔇 Menu BGM disabled (no droning)');
            return;
        }

        if (!this.audioContext) {
            this.ensureContext();
            if (!this.audioContext) return;
        }

        const ctx = this.audioContext;

        // Master gain for BGM
        this.bgmGain = ctx.createGain();
        this.bgmGain.gain.value = this.bgmVolume * 0.5;
        this.bgmGain.connect(ctx.destination);

        this.bgmOscillators = [];

        // Game music - use upbeat for timer, chill for level mode
        // Check current game mode from the scene if available
        const gameMode = this.scene?.gameMode || 'level';
        console.log(`🎵 Game Mode detected: "${gameMode}" - Playing ${gameMode === 'timer' ? '🌴 Tropical Vibes' : 'cheerful melody'}`);

        if (gameMode === 'timer') {
            this.playTimerMusic(ctx); // Urgent tick-tock + heartbeat
        } else {
            this.playLevelMusic(ctx); // Cheerful xylophone
        }
    }

    /**
     * Timer Mode music - TROPICAL VIBES 🌴
     * Marimba-style melody with island rhythm - cheerful and fun!
     */
    playTimerMusic(ctx) {
        // Marimba-style tropical melody in D Major
        const tropicalMelody = [
            587.33, 659.25, 739.99, 880,    // D5-E5-F#5-A5 (ascending)
            739.99, 659.25, 587.33, 493.88, // F#5-E5-D5-B4 (descending)
            659.25, 739.99, 880, 987.77,    // E5-F#5-A5-B5 (bounce high)
            880, 739.99, 659.25, 587.33     // A5-F#5-E5-D5 (smooth ending)
        ];
        let noteIndex = 0;

        // Main marimba-like voice (warm sine wave)
        const marimbaOsc = ctx.createOscillator();
        const marimbaGain = ctx.createGain();

        marimbaOsc.type = 'sine';
        marimbaOsc.frequency.value = tropicalMelody[0];
        marimbaGain.gain.value = 0;

        marimbaOsc.connect(marimbaGain);
        marimbaGain.connect(this.bgmGain);
        marimbaOsc.start();

        this.bgmOscillators.push({ osc: marimbaOsc, gain: marimbaGain });

        // High sparkle for that tropical shimmer
        const sparkleOsc = ctx.createOscillator();
        const sparkleGain = ctx.createGain();

        sparkleOsc.type = 'sine';
        sparkleOsc.frequency.value = tropicalMelody[0] * 2; // Octave above
        sparkleGain.gain.value = 0;

        sparkleOsc.connect(sparkleGain);
        sparkleGain.connect(this.bgmGain);
        sparkleOsc.start();

        this.bgmOscillators.push({ osc: sparkleOsc, gain: sparkleGain });

        // Island-style bass
        const bassOsc = ctx.createOscillator();
        const bassGain = ctx.createGain();

        bassOsc.type = 'sine';
        bassOsc.frequency.value = 146.83; // D3
        bassGain.gain.value = 0;

        bassOsc.connect(bassGain);
        bassGain.connect(this.bgmGain);
        bassOsc.start();

        this.bgmOscillators.push({ osc: bassOsc, gain: bassGain });

        let beatCount = 0;

        // Tropical island rhythm
        this.bgmInterval = setInterval(() => {
            if (this.isMuted || !this.bgmGain) {
                clearInterval(this.bgmInterval);
                return;
            }

            beatCount++;
            noteIndex = (noteIndex + 1) % tropicalMelody.length;
            const currentNote = tropicalMelody[noteIndex];

            // Marimba hit - warm and percussive
            marimbaOsc.frequency.setValueAtTime(currentNote, ctx.currentTime);
            marimbaGain.gain.cancelScheduledValues(ctx.currentTime);
            marimbaGain.gain.setValueAtTime(0.18, ctx.currentTime);
            marimbaGain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.12);

            // Sparkle on every 3rd note for shimmer effect
            if (beatCount % 3 === 0) {
                sparkleOsc.frequency.setValueAtTime(currentNote * 2, ctx.currentTime);
                sparkleGain.gain.cancelScheduledValues(ctx.currentTime);
                sparkleGain.gain.setValueAtTime(0.06, ctx.currentTime);
                sparkleGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
            }

            // Island rhythm bass (D3 and A3 alternating)
            if (beatCount % 4 === 1) {
                bassOsc.frequency.setValueAtTime(146.83, ctx.currentTime); // D3
                bassGain.gain.cancelScheduledValues(ctx.currentTime);
                bassGain.gain.setValueAtTime(0.14, ctx.currentTime);
                bassGain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.1);
            } else if (beatCount % 4 === 3) {
                bassOsc.frequency.setValueAtTime(220, ctx.currentTime); // A3
                bassGain.gain.cancelScheduledValues(ctx.currentTime);
                bassGain.gain.setValueAtTime(0.1, ctx.currentTime);
                bassGain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.08);
            }
        }, 160); // 160ms per note - relaxed tropical tempo
    }

    /**
     * Level Mode music - cheerful, pleasant melody (happy puzzle vibe)
     */
    playLevelMusic(ctx) {
        // Happy melody (C Major scale - cheerful, like xylophone)
        // Pattern: C-E-G-E-C-G-E-C (playful and pleasant)
        const happyNotes = [523.25, 659.25, 783.99, 659.25, 523.25, 783.99, 659.25, 523.25]; // C5, E5, G5...
        let noteIndex = 0;

        // Soft bell/xylophone-like oscillator
        const melodyOsc = ctx.createOscillator();
        const melodyGain = ctx.createGain();

        melodyOsc.type = 'sine'; // Soft sine wave
        melodyOsc.frequency.value = happyNotes[0];
        melodyGain.gain.value = 0;

        melodyOsc.connect(melodyGain);
        melodyGain.connect(this.bgmGain);
        melodyOsc.start();

        this.bgmOscillators.push({ osc: melodyOsc, gain: melodyGain });

        // Play happy melody pattern
        this.bgmInterval = setInterval(() => {
            if (this.isMuted || !this.bgmGain) {
                clearInterval(this.bgmInterval);
                return;
            }

            noteIndex = (noteIndex + 1) % happyNotes.length;
            melodyOsc.frequency.setValueAtTime(happyNotes[noteIndex], ctx.currentTime);

            // Bell-like envelope (quick attack, gentle decay)
            melodyGain.gain.cancelScheduledValues(ctx.currentTime);
            melodyGain.gain.setValueAtTime(0.12, ctx.currentTime);
            melodyGain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.4);
        }, 500); // 500ms per note - cheerful tempo but not rushed
    }

    /**
     * Stop background music
     */
    stopBGM() {
        // Clear the arpeggio interval if running
        if (this.bgmInterval) {
            clearInterval(this.bgmInterval);
            this.bgmInterval = null;
        }

        if (this.bgm) {
            try {
                this.bgm.stop();
                this.bgm.destroy();
            } catch (e) {
                // Already stopped
            }
            this.bgm = null;
        }

        // Also stop procedural BGM if any
        if (this.bgmOscillators) {
            this.bgmOscillators.forEach(({ osc }) => {
                try {
                    osc.stop();
                } catch (e) { }
            });
            this.bgmOscillators = [];
        }
        if (this.bgmGain) {
            try {
                this.bgmGain.disconnect();
            } catch (e) { }
            this.bgmGain = null;
        }
    }

    /**
     * Toggle mute
     */
    toggleMute() {
        this.isMuted = !this.isMuted;
        localStorage.setItem('mixue_muted', this.isMuted);

        if (this.isMuted) {
            this.stopBGM();
        } else if (this.bgmKey) {
            this.playBGM(this.bgmKey);
        }

        return this.isMuted;
    }

    /**
     * Set SFX volume
     */
    setSFXVolume(volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
        localStorage.setItem('mixue_sfx_volume', this.sfxVolume);
    }

    /**
     * Set BGM volume
     */
    setBGMVolume(volume) {
        this.bgmVolume = Math.max(0, Math.min(1, volume));
        localStorage.setItem('mixue_bgm_volume', this.bgmVolume);

        // Update Phaser BGM volume
        if (this.bgm && this.bgm.setVolume) {
            this.bgm.setVolume(this.bgmVolume);
        }

        // Update procedural BGM volume (if any)
        if (this.bgmGain) {
            this.bgmGain.gain.value = this.bgmVolume;
        }
    }

    /**
     * Check if muted
     */
    getMuted() {
        return this.isMuted;
    }
}

// Global sound manager instance
let soundManager = null;

function getSoundManager(scene) {
    if (!soundManager) {
        soundManager = new SoundManager(scene);
    } else {
        // Always update scene reference so we can read gameMode correctly
        soundManager.scene = scene;
    }
    return soundManager;
}
