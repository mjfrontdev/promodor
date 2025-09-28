import React, { useState, useEffect, useCallback } from 'react';
import { PomodoroTimer } from '../utils/timer';
import { AppSettings, TimerState, SessionData } from '../types/pomodoro';
import AudioManager from '../utils/audio';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';
import SettingsPanel from './SettingsPanel';
import Statistics from './Statistics';
import NotesPanel from './NotesPanel';
import AlarmSettings from './AlarmSettings';
import { Settings, BarChart3, Timer as TimerIcon, X, Minimize2, FileText, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'timer' | 'settings' | 'statistics' | 'notes' | 'alarm'>('timer');
  const [settings, setSettings] = useState<AppSettings>({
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
  });
  
  const [timerState, setTimerState] = useState<TimerState>({
    isRunning: false,
    isWorkMode: true,
    timeLeft: 25 * 60,
    pomodoroCount: 0,
    totalSessions: 0,
    currentSession: 1,
    isLongBreak: false
  });

  const [pomodoroTimer, setPomodoroTimer] = useState<PomodoroTimer | null>(null);
  const [audioManager, setAudioManager] = useState<AudioManager | null>(null);

  // Initialize timer and audio manager
  useEffect(() => {
    const timer = new PomodoroTimer(
      settings,
      handleTimerStateChange,
      handleSessionComplete
    );
    
    const audio = new AudioManager({
      enabled: settings.soundEnabled,
      volume: settings.volume,
      soundType: settings.soundType
    });

    setPomodoroTimer(timer);
    setAudioManager(audio);

    return () => {
      timer.destroy();
    };
  }, []);

  // Update timer settings when settings change
  useEffect(() => {
    if (pomodoroTimer) {
      pomodoroTimer.updateSettings(settings);
    }
    if (audioManager) {
      audioManager.updateSettings({
        enabled: settings.soundEnabled,
        volume: settings.volume,
        soundType: settings.soundType
      });
    }
  }, [settings, pomodoroTimer, audioManager]);

  const handleTimerStateChange = useCallback((newState: TimerState) => {
    setTimerState(newState);
  }, []);

  const handleSessionComplete = useCallback((session: SessionData) => {
    // Play appropriate sound
    if (audioManager) {
      if (session.type === 'work') {
        audioManager.playWorkCompleteSound();
      } else {
        audioManager.playBreakCompleteSound();
      }
    }

    // Show notification
    if (settings.desktopNotifications && window.electronAPI) {
      const message = session.type === 'work' 
        ? 'جلسه کار تمام شد! وقت استراحت است.' 
        : 'استراحت تمام شد! آماده کار هستید؟';
      
      window.electronAPI.showNotification({
        title: 'تایمر پومودورو',
        body: message,
        sound: settings.soundEnabled
      });
    }
  }, [audioManager, settings]);

  const handleStart = () => {
    pomodoroTimer?.start();
  };

  const handlePause = () => {
    pomodoroTimer?.pause();
  };

  const handleReset = () => {
    pomodoroTimer?.reset();
  };

  const handleSkip = () => {
    pomodoroTimer?.skip();
  };

  const handleSettingsChange = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleMinimizeToTray = () => {
    if (window.electronAPI) {
      window.electronAPI.minimizeToTray();
    }
  };

  const handleClose = () => {
    if (window.electronAPI) {
      window.electronAPI.quitApp();
    }
  };

  // Handle tray events
  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.onTrayStartTimer(() => handleStart());
      window.electronAPI.onTrayPauseTimer(() => handlePause());
      window.electronAPI.onTrayResetTimer(() => handleReset());

      return () => {
        window.electronAPI.removeAllListeners('tray-start-timer');
        window.electronAPI.removeAllListeners('tray-pause-timer');
        window.electronAPI.removeAllListeners('tray-reset-timer');
      };
    }
  }, [handleStart, handlePause, handleReset]);

  const getModeColor = () => {
    if (timerState.isWorkMode) return 'text-primary-400';
    return timerState.isLongBreak ? 'text-warning-400' : 'text-success-400';
  };

  const getModeText = () => {
    if (timerState.isWorkMode) return 'زمان تمرکز';
    return timerState.isLongBreak ? 'استراحت طولانی' : 'استراحت کوتاه';
  };

  return (
    <div className={`h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 transition-colors duration-300 overflow-hidden flex flex-col`}>
      {/* Title Bar */}
      <div className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-800 to-gray-700 border-b border-gray-600 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-500/20 rounded-lg">
            <img src="/assets/icon.png" alt="تایمر پومودورو" className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold text-gray-100 font-persian">تایمر پومودورو</h1>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleMinimizeToTray}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
            title="Minimize to tray"
          >
            <Minimize2 className="w-4 h-4 text-gray-400" />
          </button>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
            title="Close"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex border-b border-gray-600 bg-gradient-to-r from-gray-800 to-gray-700 shadow-md">
        <button
          onClick={() => setCurrentView('timer')}
          className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-all duration-200 ${
            currentView === 'timer'
              ? 'text-primary-400 border-b-2 border-primary-400 bg-gray-700/50 shadow-lg'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/30'
          }`}
        >
          <TimerIcon className="w-5 h-5" />
          <span className="font-persian">تایمر</span>
        </button>
        <button
          onClick={() => setCurrentView('statistics')}
          className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-all duration-200 ${
            currentView === 'statistics'
              ? 'text-primary-400 border-b-2 border-primary-400 bg-gray-700/50 shadow-lg'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/30'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span className="font-persian">آمار</span>
        </button>
        <button
          onClick={() => setCurrentView('settings')}
          className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-all duration-200 ${
            currentView === 'settings'
              ? 'text-primary-400 border-b-2 border-primary-400 bg-gray-700/50 shadow-lg'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/30'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="font-persian">تنظیمات</span>
        </button>
        <button
          onClick={() => setCurrentView('notes')}
          className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-all duration-200 ${
            currentView === 'notes'
              ? 'text-primary-400 border-b-2 border-primary-400 bg-gray-700/50 shadow-lg'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/30'
          }`}
        >
          <FileText className="w-5 h-5" />
          <span className="font-persian">یادداشت‌ها</span>
        </button>
        <button
          onClick={() => setCurrentView('alarm')}
          className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-all duration-200 ${
            currentView === 'alarm'
              ? 'text-primary-400 border-b-2 border-primary-400 bg-gray-700/50 shadow-lg'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/30'
          }`}
        >
          <Clock className="w-5 h-5" />
          <span className="font-persian">آلارم</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {currentView === 'timer' && (
          <div className="space-y-8">
            {/* Mode Display */}
            <div className="text-center">
              <h2 className={`text-3xl font-bold font-persian ${getModeColor()} drop-shadow-lg`}>
                {getModeText()}
              </h2>
              <p className="text-gray-300 mt-3 text-lg font-persian">
                جلسه {timerState.currentSession} • پومودورو: {timerState.pomodoroCount}
              </p>
            </div>

            {/* Timer Display */}
            <TimerDisplay
              timerState={timerState}
              settings={settings}
            />

            {/* Timer Controls */}
            <TimerControls
              isRunning={timerState.isRunning}
              onStart={handleStart}
              onPause={handlePause}
              onReset={handleReset}
              onSkip={handleSkip}
            />
          </div>
        )}

        {currentView === 'statistics' && (
          <Statistics />
        )}

        {currentView === 'settings' && (
          <SettingsPanel
            settings={settings}
            onSettingsChange={handleSettingsChange}
            audioManager={audioManager}
          />
        )}

        {currentView === 'notes' && (
          <NotesPanel
            currentSessionType={timerState.isWorkMode ? 'work' : timerState.isLongBreak ? 'longBreak' : 'break'}
            pomodoroCount={timerState.pomodoroCount}
          />
        )}

        {currentView === 'alarm' && (
          <AlarmSettings
            settings={settings}
            onSettingsChange={handleSettingsChange}
            audioManager={audioManager}
          />
        )}
      </div>
    </div>
  );
};

export default App;
