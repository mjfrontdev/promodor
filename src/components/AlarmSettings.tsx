import React, { useState } from 'react';
import { Clock, Bell, Volume2, Play, Pause, RotateCcw } from 'lucide-react';
import { AppSettings } from '../types/pomodoro';
import AudioManager from '../utils/audio';

interface AlarmSettingsProps {
  settings: AppSettings;
  onSettingsChange: (settings: Partial<AppSettings>) => void;
  audioManager: AudioManager | null;
}

const AlarmSettings: React.FC<AlarmSettingsProps> = ({
  settings,
  onSettingsChange,
  audioManager
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [customAlarmTime, setCustomAlarmTime] = useState('');

  const handleInputChange = (key: keyof AppSettings, value: any) => {
    onSettingsChange({ [key]: value });
  };

  const testAlarm = () => {
    if (audioManager) {
      setIsPlaying(true);
      audioManager.testSound();
      setTimeout(() => setIsPlaying(false), 2000);
    }
  };

  const setCustomAlarm = () => {
    if (customAlarmTime) {
      const [hours, minutes] = customAlarmTime.split(':').map(Number);
      const alarmTime = hours * 60 + minutes;
      
      // Store custom alarm time
      localStorage.setItem('custom-alarm-time', alarmTime.toString());
      
      // Show notification
      if (window.electronAPI) {
        window.electronAPI.showNotification({
          title: 'تایمر پومودورو',
          body: `آلارم برای ساعت ${customAlarmTime} تنظیم شد`,
          sound: settings.soundEnabled
        });
      }
    }
  };

  const clearCustomAlarm = () => {
    localStorage.removeItem('custom-alarm-time');
    setCustomAlarmTime('');
    
    if (window.electronAPI) {
      window.electronAPI.showNotification({
        title: 'تایمر پومودورو',
        body: 'آلارم سفارشی حذف شد',
        sound: settings.soundEnabled
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 min-h-full">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Clock className="w-6 h-6 text-primary-400" />
        <h2 className="text-2xl font-bold text-gray-100 font-persian">تنظیمات آلارم</h2>
      </div>

      {/* Sound Settings */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center font-persian">
          <Bell className="w-5 h-5 mr-2" />
          تنظیمات صدا
        </h3>
        
        <div className="space-y-4">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => handleInputChange('soundEnabled', e.target.checked)}
              className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
            />
            <span className="text-gray-300 font-persian">فعال کردن صدا</span>
          </label>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
              حجم صدا: {settings.volume}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.volume}
              onChange={(e) => handleInputChange('volume', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
              نوع صدا
            </label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: 'beep', label: 'بوق', icon: Bell },
                { value: 'bell', label: 'زنگ', icon: Volume2 },
                { value: 'chime', label: 'آهنگ', icon: Play }
              ].map(({ value, label, icon: Icon }) => (
                <label key={value} className="flex items-center space-x-2 cursor-pointer p-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors">
                  <input
                    type="radio"
                    name="soundType"
                    value={value}
                    checked={settings.soundType === value}
                    onChange={(e) => handleInputChange('soundType', e.target.value)}
                    className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 focus:ring-primary-500 focus:ring-2"
                  />
                  <Icon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-300 font-persian">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={testAlarm}
              disabled={isPlaying}
              className={`btn-primary flex items-center space-x-2 ${isPlaying ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="font-persian">تست صدا</span>
            </button>
          </div>
        </div>
      </div>

      {/* Custom Alarm */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center font-persian">
          <Clock className="w-5 h-5 mr-2" />
          آلارم سفارشی
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
              زمان آلارم (ساعت:دقیقه)
            </label>
            <div className="flex space-x-3">
              <input
                type="time"
                value={customAlarmTime}
                onChange={(e) => setCustomAlarmTime(e.target.value)}
                className="input flex-1"
              />
              <button
                onClick={setCustomAlarm}
                disabled={!customAlarmTime}
                className="btn-success font-persian"
              >
                تنظیم
              </button>
            </div>
          </div>

          {customAlarmTime && (
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 font-persian">آلارم تنظیم شده:</p>
                  <p className="text-primary-400 font-mono text-lg">{customAlarmTime}</p>
                </div>
                <button
                  onClick={clearCustomAlarm}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="font-persian">حذف</span>
                </button>
              </div>
            </div>
          )}

          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <p className="text-blue-300 text-sm font-persian">
              💡 نکته: آلارم سفارشی در زمان مشخص شده فعال خواهد شد و نوتیفیکیشن نمایش داده می‌شود.
            </p>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-100 mb-4 font-persian">
          تنظیمات اعلان‌ها
        </h3>
        
        <div className="space-y-4">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={settings.desktopNotifications}
              onChange={(e) => handleInputChange('desktopNotifications', e.target.checked)}
              className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
            />
            <span className="text-gray-300 font-persian">اعلان‌های دسکتاپ</span>
          </label>

          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
            <p className="text-green-300 text-sm font-persian">
              ✅ اعلان‌ها به زبان فارسی نمایش داده می‌شوند و شامل پیام‌های مناسب برای هر نوع جلسه هستند.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlarmSettings;
