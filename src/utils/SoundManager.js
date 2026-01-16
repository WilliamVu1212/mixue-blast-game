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
     * Start background music - DISABLED (procedural BGM was too annoying)
     * To add real BGM, load audio files and uncomment the playBGM logic
     */
    playBGM(key) {
        // BGM disabled - procedural ambient sound was causing headaches
        // To enable: load actual .mp3 files and use Phaser's sound system instead
        this.bgmKey = key;
        // Do nothing - no droning sounds
    }


    /**
     * Create procedural BGM
     */
    startBGMLoop(key) {
        const ctx = this.audioContext;

        // Create a simple ambient pad
        this.bgmGain = ctx.createGain();
        this.bgmGain.gain.value = this.bgmVolume;
        this.bgmGain.connect(ctx.destination);

        this.bgmOscillators = [];

        // Base frequencies for ambient pad
        const baseFreqs = key === 'bgm_menu'
            ? [130.81, 196, 261.63] // C3, G3, C4 (calm)
            : [164.81, 246.94, 329.63]; // E3, B3, E4 (upbeat)

        baseFreqs.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.value = freq;

            // Gentle pulsing
            gain.gain.value = 0.15;

            osc.connect(gain);
            gain.connect(this.bgmGain);

            osc.start();
            this.bgmOscillators.push({ osc, gain });

            // LFO for gentle movement
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            lfo.frequency.value = 0.1 + i * 0.05;
            lfoGain.gain.value = 0.05;
            lfo.connect(lfoGain);
            lfoGain.connect(gain.gain);
            lfo.start();
            this.bgmOscillators.push({ osc: lfo, gain: lfoGain });
        });

        this.bgm = true;
    }

    /**
     * Stop background music
     */
    stopBGM() {
        if (this.bgmOscillators) {
            this.bgmOscillators.forEach(({ osc }) => {
                try {
                    osc.stop();
                } catch (e) {
                    // Already stopped
                }
            });
            this.bgmOscillators = [];
        }
        if (this.bgmGain) {
            this.bgmGain.disconnect();
            this.bgmGain = null;
        }
        this.bgm = null;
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
    }
    return soundManager;
}
