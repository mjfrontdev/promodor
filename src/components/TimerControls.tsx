import React from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

interface TimerControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

const TimerControls: React.FC<TimerControlsProps> = ({
  isRunning,
  onStart,
  onPause,
  onReset,
  onSkip
}) => {
  return (
    <div className="flex justify-center space-x-6">
      {/* Start/Pause Button */}
      <button
        onClick={isRunning ? onPause : onStart}
        className={`flex items-center justify-center w-20 h-20 rounded-full text-white font-medium transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-gray-900 shadow-2xl ${
          isRunning 
            ? 'bg-gradient-to-br from-warning-500 to-warning-700 hover:from-warning-600 hover:to-warning-800 focus:ring-warning-400' 
            : 'bg-gradient-to-br from-success-500 to-success-700 hover:from-success-600 hover:to-success-800 focus:ring-success-400'
        }`}
        title={isRunning ? 'توقف تایمر' : 'شروع تایمر'}
      >
        {isRunning ? (
          <Pause className="w-10 h-10" />
        ) : (
          <Play className="w-10 h-10 ml-1" />
        )}
      </button>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-gray-200 transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-900 shadow-xl"
        title="بازنشانی تایمر"
      >
        <RotateCcw className="w-7 h-7" />
      </button>

      {/* Skip Button */}
      <button
        onClick={onSkip}
        className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-gray-200 transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-900 shadow-xl"
        title="رد کردن جلسه فعلی"
      >
        <SkipForward className="w-7 h-7" />
      </button>
    </div>
  );
};

export default TimerControls;
