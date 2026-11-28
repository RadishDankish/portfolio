type SoundName =
  | 'hover'
  | 'click'
  | 'select'
  | 'coin'
  | 'levelup'
  | 'achievement'
  | 'start'
  | 'powerup'
  | 'back'
  | 'error';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false; // muted until the visitor turns sound on

  setEnabled(on: boolean) {
    this.enabled = on;
    if (on) this.ensure();
  }

  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  private tone(freq: number, start: number, dur: number, type: OscillatorType, vol = 0.08, slideTo?: number) {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + start + dur);
    }
    gain.gain.setValueAtTime(vol, ctx.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + dur + 0.02);
  }

  play(name: SoundName) {
    if (!this.enabled) return;
    switch (name) {
      case 'hover':
        this.tone(880, 0, 0.04, 'square', 0.025);
        break;
      case 'click':
        this.tone(520, 0, 0.05, 'square', 0.07);
        this.tone(760, 0.04, 0.06, 'square', 0.06);
        break;
      case 'select':
        this.tone(660, 0, 0.05, 'square', 0.06);
        this.tone(990, 0.05, 0.08, 'square', 0.05);
        break;
      case 'back':
        this.tone(400, 0, 0.08, 'square', 0.06, 200);
        break;
      case 'coin':
        this.tone(988, 0, 0.06, 'square', 0.07);
        this.tone(1319, 0.06, 0.14, 'square', 0.07);
        break;
      case 'levelup':
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.07, 0.1, 'square', 0.06));
        break;
      case 'achievement':
        [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
          this.tone(f, i * 0.09, 0.12, 'square', 0.06),
        );
        break;
      case 'start':
        [392, 523, 659, 784].forEach((f, i) => this.tone(f, i * 0.08, 0.12, 'square', 0.07));
        this.tone(1047, 0.4, 0.25, 'square', 0.08);
        break;
      case 'powerup':
        [440, 554, 659, 880, 1109].forEach((f, i) => this.tone(f, i * 0.05, 0.08, 'triangle', 0.08));
        break;
      case 'error':
        this.tone(220, 0, 0.15, 'sawtooth', 0.06, 110);
        break;
    }
  }
}

export const sound = new SoundEngine();
