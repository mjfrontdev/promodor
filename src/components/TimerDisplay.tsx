import React from 'react';
import { TimerState, AppSettings } from '../types/pomodoro';

interface TimerDisplayProps {
  timerState: TimerState;
  settings: AppSettings;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timerState, settings }) => {
  const getProgress = () => {
    const totalDuration = timerState.isWorkMode 
      ? settings.workDuration * 60 
      : (timerState.isLongBreak ? settings.longBreakDuration * 60 : settings.breakDuration * 60);
    
    return ((totalDuration - timerState.timeLeft) / totalDuration) * 100;
  };

  const getTimeRemaining = () => {
    const minutes = Math.floor(timerState.timeLeft / 60);
    const seconds = timerState.timeLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex justify-center">
      <div className="relative">
        {/* Digital Clock Style Background */}
        <div className="w-96 h-96 rounded-3xl bg-gradient-to-br from-gray-800 via-gray-900 to-black shadow-2xl border-2 border-gray-700 flex items-center justify-center relative overflow-hidden">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-2 h-2 bg-primary-400 rounded-full animate-pulse"></div>
            <div className="absolute top-8 right-8 w-1 h-1 bg-success-400 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-warning-400 rounded-full animate-pulse delay-500"></div>
            <div className="absolute bottom-4 right-4 w-2 h-2 bg-primary-400 rounded-full animate-pulse delay-1500"></div>
          </div>
          
          {/* Main Timer Display */}
          <div className="relative z-10 text-center">
            {/* Digital Clock Style Time */}
            <div className={`text-8xl font-mono font-black ${timerState.isWorkMode ? 'text-primary-400' : timerState.isLongBreak ? 'text-warning-400' : 'text-success-400'} drop-shadow-2xl tracking-wider`}>
              <div className="relative">
                {getTimeRemaining()}
                {/* Glowing effect */}
                <div className={`absolute inset-0 text-8xl font-mono font-black ${timerState.isWorkMode ? 'text-primary-400' : timerState.isLongBreak ? 'text-warning-400' : 'text-success-400'} blur-sm opacity-50`}>
                  {getTimeRemaining()}
                </div>
              </div>
            </div>
            
            {/* Status indicator with digital style */}
            <div className="mt-8 flex items-center justify-center space-x-4">
              <div className={`w-6 h-6 rounded-full ${timerState.isRunning ? 'animate-pulse' : ''} ${
                timerState.isWorkMode ? 'bg-primary-400 shadow-lg shadow-primary-400/50' : 
                timerState.isLongBreak ? 'bg-warning-400 shadow-lg shadow-warning-400/50' : 
                'bg-success-400 shadow-lg shadow-success-400/50'
              }`} />
              <span className={`text-2xl font-persian font-bold ${timerState.isWorkMode ? 'text-primary-400' : timerState.isLongBreak ? 'text-warning-400' : 'text-success-400'}`}>
                {timerState.isRunning ? 'در حال اجرا' : 'متوقف'}
              </span>
            </div>
            
            {/* Progress indicator */}
            <div className="mt-6 w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-2 rounded-full transition-all duration-1000 ${
                  timerState.isWorkMode ? 'bg-gradient-to-r from-primary-500 to-primary-400' : 
                  timerState.isLongBreak ? 'bg-gradient-to-r from-warning-500 to-warning-400' : 
                  'bg-gradient-to-r from-success-500 to-success-400'
                }`}
                style={{ width: `${getProgress()}%` }}
              />
            </div>
          </div>
          
          {/* Corner decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary-400 rounded-tl-lg"></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary-400 rounded-tr-lg"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary-400 rounded-bl-lg"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary-400 rounded-br-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default TimerDisplay;