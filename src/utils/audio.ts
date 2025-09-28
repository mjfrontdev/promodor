import { AudioSettings } from '../types/pomodoro';

class AudioManager {
  private audioContext: AudioContext | null = null;
  private settings: AudioSettings;

  constructor(settings: AudioSettings) {
    this.settings = settings;
    this.initializeAudioContext();
  }

  private initializeAudioContext(): void {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (error) {
      console.error('Failed to initialize audio context:', error);
    }
  }

  private createTone(frequency: number, duration: number, type: OscillatorType = 'sine'): void {
    if (!this.audioContext || !this.settings.enabled) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    oscillator.type = type;

    // Set volume based on settings
    const volume = this.settings.volume / 100;
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  private playBeep(): void {
    // Simple beep sound
    this.createTone(800, 0.2);
  }

  private playBell(): void {
    // Bell-like sound with harmonics
    this.createTone(523.25, 0.3); // C5
    setTimeout(() => this.createTone(659.25, 0.3), 100); // E5
    setTimeout(() => this.createTone(783.99, 0.4), 200); // G5
  }

  private playChime(): void {
    // Gentle chime sound
    this.createTone(440, 0.5); // A4
    setTimeout(() => this.createTone(554.37, 0.5), 200); // C#5
    setTimeout(() => this.createTone(659.25, 0.6), 400); // E5
  }

  playNotificationSound(): void {
    if (!this.settings.enabled) return;

    // Resume audio context if suspended
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }

    switch (this.settings.soundType) {
      case 'beep':
        this.playBeep();
        break;
      case 'bell':
        this.playBell();
        break;
      case 'chime':
        this.playChime();
        break;
      default:
        this.playBell();
    }
  }

  playWorkCompleteSound(): void {
    if (!this.settings.enabled) return;

    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }

    // Play a more celebratory sound for work completion
    this.createTone(523.25, 0.2); // C5
    setTimeout(() => this.createTone(659.25, 0.2), 100); // E5
    setTimeout(() => this.createTone(783.99, 0.2), 200); // G5
    setTimeout(() => this.createTone(1046.50, 0.3), 300); // C6
  }

  playBreakCompleteSound(): void {
    if (!this.settings.enabled) return;

    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }

    // Play a gentle sound for break completion
    this.createTone(440, 0.3); // A4
    setTimeout(() => this.createTone(523.25, 0.3), 150); // C5
  }

  updateSettings(newSettings: AudioSettings): void {
    this.settings = newSettings;
  }

  // Test sound method
  testSound(): void {
    this.playNotificationSound();
  }
}

export default AudioManager;
