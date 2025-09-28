export interface TimerState {
  isRunning: boolean;
  isWorkMode: boolean;
  timeLeft: number; // in seconds
  pomodoroCount: number;
  totalSessions: number;
  currentSession: number;
  isLongBreak: boolean;
}

export interface AppSettings {
  workDuration: number; // in minutes
  breakDuration: number; // in minutes
  longBreakDuration: number; // in minutes
  longBreakInterval: number; // pomodoros before long break
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  desktopNotifications: boolean;
  soundEnabled: boolean;
  theme: 'dark' | 'light';
  volume: number; // 0-100
  soundType: 'beep' | 'bell' | 'chime';
}

export interface SessionData {
  id: string;
  date: string;
  duration: number; // in seconds
  type: 'work' | 'break' | 'longBreak';
  completed: boolean;
}

export interface Statistics {
  totalPomodoros: number;
  totalWorkTime: number; // in minutes
  totalBreakTime: number; // in minutes
  averageSessionLength: number; // in minutes
  longestStreak: number;
  currentStreak: number;
  weeklyData: SessionData[];
  monthlyData: SessionData[];
}

export interface NotificationOptions {
  title: string;
  body: string;
  icon?: string;
  sound?: boolean;
}

export type TimerMode = 'work' | 'break' | 'longBreak';

export interface TimerConfig {
  workTime: number;
  breakTime: number;
  longBreakTime: number;
  longBreakInterval: number;
}

export interface AudioSettings {
  enabled: boolean;
  volume: number;
  soundType: 'beep' | 'bell' | 'chime';
}

export interface WindowState {
  x: number;
  y: number;
  width: number;
  height: number;
  isMaximized: boolean;
  isMinimized: boolean;
}
