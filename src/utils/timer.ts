import { TimerState, AppSettings, SessionData, TimerMode } from '../types/pomodoro';

export class PomodoroTimer {
  private state: TimerState;
  private settings: AppSettings;
  private intervalId: NodeJS.Timeout | null = null;
  private startTime: number = 0;
  private pausedTime: number = 0;
  private onStateChange: (state: TimerState) => void;
  private onSessionComplete: (session: SessionData) => void;

  constructor(
    settings: AppSettings,
    onStateChange: (state: TimerState) => void,
    onSessionComplete: (session: SessionData) => void
  ) {
    this.settings = settings;
    this.onStateChange = onStateChange;
    this.onSessionComplete = onSessionComplete;
    
    this.state = {
      isRunning: false,
      isWorkMode: true,
      timeLeft: settings.workDuration * 60,
      pomodoroCount: 0,
      totalSessions: 0,
      currentSession: 1,
      isLongBreak: false
    };

    this.notifyStateChange();
  }

  start(): void {
    if (this.state.isRunning) return;

    this.state.isRunning = true;
    this.startTime = Date.now() - this.pausedTime;
    this.pausedTime = 0;

    this.intervalId = setInterval(() => {
      this.tick();
    }, 1000);

    this.notifyStateChange();
  }

  pause(): void {
    if (!this.state.isRunning) return;

    this.state.isRunning = false;
    this.pausedTime = Date.now() - this.startTime;

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    this.notifyStateChange();
  }

  reset(): void {
    this.state.isRunning = false;
    this.state.isWorkMode = true;
    this.state.timeLeft = this.settings.workDuration * 60;
    this.state.currentSession = 1;
    this.state.isLongBreak = false;
    this.pausedTime = 0;
    this.startTime = 0;

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    this.notifyStateChange();
  }

  skip(): void {
    this.completeCurrentSession();
  }

  private tick(): void {
    this.state.timeLeft--;

    if (this.state.timeLeft <= 0) {
      this.completeCurrentSession();
    }

    this.notifyStateChange();
  }

  private completeCurrentSession(): void {
    const sessionData: SessionData = {
      id: this.generateSessionId(),
      date: new Date().toISOString(),
      duration: this.getSessionDuration(),
      type: this.state.isWorkMode ? 'work' : (this.state.isLongBreak ? 'longBreak' : 'break'),
      completed: true
    };

    this.onSessionComplete(sessionData);

    if (this.state.isWorkMode) {
      this.state.pomodoroCount++;
      this.state.totalSessions++;
      this.startBreak();
    } else {
      this.startWork();
    }

    this.notifyStateChange();
  }

  private startBreak(): void {
    this.state.isWorkMode = false;
    
    // Determine if this should be a long break
    const shouldBeLongBreak = this.state.pomodoroCount % this.settings.longBreakInterval === 0;
    this.state.isLongBreak = shouldBeLongBreak;
    
    this.state.timeLeft = shouldBeLongBreak 
      ? this.settings.longBreakDuration * 60 
      : this.settings.breakDuration * 60;

    // Auto-start break if enabled
    if (this.settings.autoStartBreaks) {
      this.start();
    } else {
      this.state.isRunning = false;
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }
  }

  private startWork(): void {
    this.state.isWorkMode = true;
    this.state.isLongBreak = false;
    this.state.currentSession++;
    this.state.timeLeft = this.settings.workDuration * 60;

    // Auto-start work if enabled
    if (this.settings.autoStartPomodoros) {
      this.start();
    } else {
      this.state.isRunning = false;
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }
  }

  private getSessionDuration(): number {
    const totalDuration = this.state.isWorkMode 
      ? this.settings.workDuration * 60 
      : (this.state.isLongBreak ? this.settings.longBreakDuration * 60 : this.settings.breakDuration * 60);
    
    return totalDuration - this.state.timeLeft;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private notifyStateChange(): void {
    this.onStateChange({ ...this.state });
  }

  updateSettings(newSettings: AppSettings): void {
    this.settings = newSettings;
    
    // Update current time if timer is not running
    if (!this.state.isRunning) {
      if (this.state.isWorkMode) {
        this.state.timeLeft = newSettings.workDuration * 60;
      } else {
        this.state.timeLeft = this.state.isLongBreak 
          ? newSettings.longBreakDuration * 60 
          : newSettings.breakDuration * 60;
      }
    }
    
    this.notifyStateChange();
  }

  getCurrentMode(): TimerMode {
    if (this.state.isWorkMode) return 'work';
    return this.state.isLongBreak ? 'longBreak' : 'break';
  }

  getProgress(): number {
    const totalDuration = this.state.isWorkMode 
      ? this.settings.workDuration * 60 
      : (this.state.isLongBreak ? this.settings.longBreakDuration * 60 : this.settings.breakDuration * 60);
    
    return ((totalDuration - this.state.timeLeft) / totalDuration) * 100;
  }

  getTimeRemaining(): { minutes: number; seconds: number } {
    return {
      minutes: Math.floor(this.state.timeLeft / 60),
      seconds: this.state.timeLeft % 60
    };
  }

  getFormattedTime(): string {
    const { minutes, seconds } = this.getTimeRemaining();
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  isRunning(): boolean {
    return this.state.isRunning;
  }

  getState(): TimerState {
    return { ...this.state };
  }

  destroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
