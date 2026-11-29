/**
 * Audio Engine for Interactive Birthday Card
 * 100% synthesized using Web Audio API - Zero external dependencies/audio files needed!
 */

class BirthdayAudioEngine {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.isPlayingBGM = false;
        this.bgmTimeout = null;
        this.currentNoteIndex = 0;
        this.masterGain = null;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
            this.masterGain.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    setMuted(muted) {
        this.isMuted = muted;
        if (this.masterGain && this.ctx) {
            this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
            this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.4, this.ctx.currentTime);
        }
    }

    toggleMute() {
        this.setMuted(!this.isMuted);
        return this.isMuted;
    }

    // Play a lovely celesta/music box tone
    playTone(freq, duration = 0.5, type = 'sine', gainMultiplier = 1.0) {
        if (!this.ctx || this.isMuted) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        // Subtle harmonic overtone for music box shimmer
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, now);

        // Envelope: instant pluck with natural exponential ring out
        const volume = 0.3 * gainMultiplier;
        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(noteGain);
        overtone.connect(noteGain);
        noteGain.connect(this.masterGain);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + duration + 0.05);
        overtone.stop(now + duration + 0.05);
    }

    // Happy Birthday melody notes & durations
    // [frequency, beats, bass accompaniment frequency or null]
    getMelodyData() {
        const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, B4 = 493.88;
        const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880.00;
        const C3 = 130.81, G3 = 196.00, F3 = 174.61;

        return [
            // Line 1: Happy birthday to you
            { note: G4, duration: 0.75, bass: C3 },
            { note: G4, duration: 0.25, bass: null },
            { note: A4, duration: 1.0, bass: null },
            { note: G4, duration: 1.0, bass: null },
            { note: C5, duration: 1.0, bass: E4 },
            { note: B4, duration: 2.0, bass: G3 },

            // Line 2: Happy birthday to you
            { note: G4, duration: 0.75, bass: G3 },
            { note: G4, duration: 0.25, bass: null },
            { note: A4, duration: 1.0, bass: null },
            { note: G4, duration: 1.0, bass: null },
            { note: D5, duration: 1.0, bass: F3 },
            { note: C5, duration: 2.0, bass: C3 },

            // Line 3: Happy birthday dear friend
            { note: G4, duration: 0.75, bass: C3 },
            { note: G4, duration: 0.25, bass: null },
            { note: G5, duration: 1.0, bass: E4 },
            { note: E5, duration: 1.0, bass: C4 },
            { note: C5, duration: 1.0, bass: F3 },
            { note: B4, duration: 1.0, bass: null },
            { note: A4, duration: 2.0, bass: F3 },

            // Line 4: Happy birthday to you!
            { note: F5, duration: 0.75, bass: F3 },
            { note: F5, duration: 0.25, bass: null },
            { note: E5, duration: 1.0, bass: C3 },
            { note: C5, duration: 1.0, bass: G3 },
            { note: D5, duration: 1.0, bass: G3 },
            { note: C5, duration: 2.8, bass: C3 },
        ];
    }

    startBirthdaySong() {
        this.init();
        if (this.isPlayingBGM) return;
        this.isPlayingBGM = true;
        this.currentNoteIndex = 0;
        this.playNextNote();
    }

    stopBirthdaySong() {
        this.isPlayingBGM = false;
        if (this.bgmTimeout) {
            clearTimeout(this.bgmTimeout);
            this.bgmTimeout = null;
        }
    }

    playNextNote() {
        if (!this.isPlayingBGM) return;

        const melody = this.getMelodyData();
        const item = melody[this.currentNoteIndex];
        const tempo = 480; // ms per beat

        const noteDuration = (item.duration * tempo) / 1000;

        // Play main melody note
        this.playTone(item.note, Math.max(noteDuration * 1.5, 0.4), 'sine', 1.0);

        // If bass chord present, play gentle warm bass accompaniment
        if (item.bass) {
            this.playTone(item.bass, noteDuration * 2.0, 'triangle', 0.6);
        }

        this.currentNoteIndex = (this.currentNoteIndex + 1) % melody.length;

        // Loop after song ends with a nice breath of silence
        const nextDelay = this.currentNoteIndex === 0 
            ? (item.duration * tempo) + 2500 
            : item.duration * tempo;

        this.bgmTimeout = setTimeout(() => {
            this.playNextNote();
        }, nextDelay);
    }

    // Balloon pop sound effect
    playPop() {
        this.init();
        if (this.isMuted) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.09);

        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.1);

        // Add secondary little high pop click
        setTimeout(() => {
            this.playTone(880, 0.05, 'sine', 0.3);
        }, 30);
    }

    // Candle blow sound (whoosh of air)
    playBlow() {
        this.init();
        if (this.isMuted) return;

        // Synthesize wind noise with buffer
        const bufferSize = this.ctx.sampleRate * 0.7;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = this.ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(800, this.ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(250, this.ctx.currentTime + 0.6);
        filter.Q.setValueAtTime(3.0, this.ctx.currentTime);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.5, this.ctx.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.65);

        whiteNoise.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        whiteNoise.start(this.ctx.currentTime);
        whiteNoise.stop(this.ctx.currentTime + 0.7);
    }

    // Magic celebration fanfare when candles are blown out
    playFanfare() {
        this.init();
        if (this.isMuted) return;

        const notes = [
            { f: 523.25, t: 0 },    // C5
            { f: 659.25, t: 120 },  // E5
            { f: 783.99, t: 240 },  // G5
            { f: 1046.50, t: 360 }, // C6
            { f: 1318.51, t: 550 }, // E6
        ];

        notes.forEach(n => {
            setTimeout(() => {
                this.playTone(n.f, 0.8, 'sine', 0.7);
                this.playTone(n.f / 2, 0.8, 'triangle', 0.4);
            }, n.t);
        });
    }

    // Sweet harp sparkle on open/unfold
    playSparkle() {
        this.init();
        if (this.isMuted) return;

        const arpeggio = [659.25, 783.99, 987.77, 1174.66, 1318.51, 1567.98];
        arpeggio.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 0.4, 'sine', 0.5);
            }, idx * 60);
        });
    }

    // Kalimba heart tap sound
    playHeart() {
        this.init();
        if (this.isMuted) return;
        const notes = [880, 1174.66, 1318.51];
        const randomNote = notes[Math.floor(Math.random() * notes.length)];
        this.playTone(randomNote, 0.35, 'triangle', 0.5);
    }
}

// Global instance
window.birthdayAudio = new BirthdayAudioEngine();
