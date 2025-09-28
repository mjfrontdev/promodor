import Store from 'electron-store';
import { AppSettings, SessionData, Statistics, WindowState } from '../types/pomodoro';

interface StoreSchema {
  settings: AppSettings;
  sessions: SessionData[];
  statistics: Statistics;
  windowState: WindowState;
}

class DataStore {
  private store: Store<StoreSchema>;

  constructor() {
    this.store = new Store<StoreSchema>({
      defaults: {
        settings: {
          workDuration: 25,
          breakDuration: 5,
          longBreakDuration: 15,
          longBreakInterval: 4,
          autoStartBreaks: false,
          autoStartPomodoros: false,
          desktopNotifications: true,
          soundEnabled: true,
          theme: 'dark',
          volume: 70,
          soundType: 'bell'
        },
        sessions: [],
        statistics: {
          totalPomodoros: 0,
          totalWorkTime: 0,
          totalBreakTime: 0,
          averageSessionLength: 0,
          longestStreak: 0,
          currentStreak: 0,
          weeklyData: [],
          monthlyData: []
        },
        windowState: {
          x: 100,
          y: 100,
          width: 400,
          height: 600,
          isMaximized: false,
          isMinimized: false
        }
      }
    });
  }

  // Settings methods
  getSettings(): AppSettings {
    return this.store.get('settings');
  }

  updateSettings(settings: Partial<AppSettings>): void {
    const currentSettings = this.getSettings();
    this.store.set('settings', { ...currentSettings, ...settings });
  }

  // Session methods
  getSessions(): SessionData[] {
    return this.store.get('sessions');
  }

  addSession(session: SessionData): void {
    const sessions = this.getSessions();
    sessions.push(session);
    this.store.set('sessions', sessions);
    this.updateStatistics();
  }

  getSessionsByDateRange(startDate: Date, endDate: Date): SessionData[] {
    const sessions = this.getSessions();
    return sessions.filter(session => {
      const sessionDate = new Date(session.date);
      return sessionDate >= startDate && sessionDate <= endDate;
    });
  }

  // Statistics methods
  getStatistics(): Statistics {
    return this.store.get('statistics');
  }

  private updateStatistics(): void {
    const sessions = this.getSessions();
    const completedWorkSessions = sessions.filter(s => s.type === 'work' && s.completed);
    const completedBreakSessions = sessions.filter(s => s.type === 'break' && s.completed);
    const completedLongBreakSessions = sessions.filter(s => s.type === 'longBreak' && s.completed);

    const totalWorkTime = completedWorkSessions.reduce((sum, session) => sum + session.duration, 0) / 60;
    const totalBreakTime = [...completedBreakSessions, ...completedLongBreakSessions]
      .reduce((sum, session) => sum + session.duration, 0) / 60;

    const totalPomodoros = completedWorkSessions.length;
    const averageSessionLength = totalPomodoros > 0 ? totalWorkTime / totalPomodoros : 0;

    // Calculate streaks
    const streaks = this.calculateStreaks(completedWorkSessions);
    const longestStreak = Math.max(...streaks);
    const currentStreak = streaks[streaks.length - 1] || 0;

    // Get weekly and monthly data
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const weeklyData = this.getSessionsByDateRange(weekAgo, now);
    const monthlyData = this.getSessionsByDateRange(monthAgo, now);

    const statistics: Statistics = {
      totalPomodoros,
      totalWorkTime,
      totalBreakTime,
      averageSessionLength,
      longestStreak,
      currentStreak,
      weeklyData,
      monthlyData
    };

    this.store.set('statistics', statistics);
  }

  private calculateStreaks(workSessions: SessionData[]): number[] {
    if (workSessions.length === 0) return [0];

    const streaks: number[] = [];
    let currentStreak = 0;
    let lastDate: Date | null = null;

    // Sort sessions by date
    const sortedSessions = workSessions.sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    for (const session of sortedSessions) {
      const sessionDate = new Date(session.date);
      const sessionDay = new Date(sessionDate.getFullYear(), sessionDate.getMonth(), sessionDate.getDate());

      if (lastDate === null) {
        currentStreak = 1;
      } else {
        const lastDay = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
        const dayDiff = Math.floor((sessionDay.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24));

        if (dayDiff === 1) {
          currentStreak++;
        } else if (dayDiff > 1) {
          streaks.push(currentStreak);
          currentStreak = 1;
        }
      }

      lastDate = sessionDay;
    }

    streaks.push(currentStreak);
    return streaks;
  }

  // Window state methods
  getWindowState(): WindowState {
    return this.store.get('windowState');
  }

  updateWindowState(windowState: Partial<WindowState>): void {
    const currentState = this.getWindowState();
    this.store.set('windowState', { ...currentState, ...windowState });
  }

  // Utility methods
  clearAllData(): void {
    this.store.clear();
  }

  exportData(): string {
    return JSON.stringify(this.store.store, null, 2);
  }

  importData(data: string): boolean {
    try {
      const parsedData = JSON.parse(data);
      this.store.store = parsedData;
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }
}

// Create singleton instance
export const dataStore = new DataStore();
