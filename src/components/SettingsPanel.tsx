import React, { useState } from 'react';
import { AppSettings } from '../types/pomodoro';
import AudioManager from '../utils/audio';
import { Volume2, Bell, Music, Sun, Moon, Play } from 'lucide-react';

interface SettingsPanelProps {
  settings: AppSettings;
  onSettingsChange: (settings: Partial<AppSettings>) => void;
  audioManager: AudioManager | null;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onSettingsChange,
  audioManager
}) => {
  const [activeTab, setActiveTab] = useState<'timer' | 'notifications' | 'appearance'>('timer');

  const handleInputChange = (key: keyof AppSettings, value: any) => {
    onSettingsChange({ [key]: value });
  };

  const testSound = () => {
    if (audioManager) {
      audioManager.testSound();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-800 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('timer')}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors font-persian ${
            activeTab === 'timer'
              ? 'bg-primary-600 text-white'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          تنظیمات تایمر
        </button>
        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors font-persian ${
            activeTab === 'notifications'
              ? 'bg-primary-600 text-white'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          اعلان‌ها
        </button>
        <button
          onClick={() => setActiveTab('appearance')}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors font-persian ${
            activeTab === 'appearance'
              ? 'bg-primary-600 text-white'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          ظاهر
        </button>
      </div>

      {/* Timer Settings */}
      {activeTab === 'timer' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-100 mb-4 font-persian">مدت زمان‌ها</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
                  مدت زمان کار (دقیقه)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.workDuration}
                  onChange={(e) => handleInputChange('workDuration', parseInt(e.target.value))}
                  className="input w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
                  مدت زمان استراحت (دقیقه)
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={settings.breakDuration}
                  onChange={(e) => handleInputChange('breakDuration', parseInt(e.target.value))}
                  className="input w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
                  مدت زمان استراحت طولانی (دقیقه)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.longBreakDuration}
                  onChange={(e) => handleInputChange('longBreakDuration', parseInt(e.target.value))}
                  className="input w-full"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
                فاصله استراحت طولانی (پومودورو)
              </label>
              <input
                type="number"
                min="2"
                max="10"
                value={settings.longBreakInterval}
                onChange={(e) => handleInputChange('longBreakInterval', parseInt(e.target.value))}
                className="input w-full max-w-xs"
              />
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-100 mb-4 font-persian">شروع خودکار</h3>
            
            <div className="space-y-4">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={settings.autoStartBreaks}
                  onChange={(e) => handleInputChange('autoStartBreaks', e.target.checked)}
                  className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                />
                <span className="text-gray-300 font-persian">شروع خودکار استراحت</span>
              </label>
              
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={settings.autoStartPomodoros}
                  onChange={(e) => handleInputChange('autoStartPomodoros', e.target.checked)}
                  className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                />
                <span className="text-gray-300 font-persian">شروع خودکار پومودورو</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Settings */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Desktop Notifications
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={settings.desktopNotifications}
                  onChange={(e) => handleInputChange('desktopNotifications', e.target.checked)}
                  className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                />
                <span className="text-gray-300">Enable desktop notifications</span>
              </label>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
              <Volume2 className="w-5 h-5 mr-2" />
              Sound Settings
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) => handleInputChange('soundEnabled', e.target.checked)}
                  className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                />
                <span className="text-gray-300">Enable sounds</span>
              </label>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Volume: {settings.volume}%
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
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Sound Type
                </label>
                <div className="flex space-x-4">
                  {[
                    { value: 'beep', label: 'Beep', icon: Bell },
                    { value: 'bell', label: 'Bell', icon: Music },
                    { value: 'chime', label: 'Chime', icon: Volume2 }
                  ].map(({ value, label, icon: Icon }) => (
                    <label key={value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="soundType"
                        value={value}
                        checked={settings.soundType === value}
                        onChange={(e) => handleInputChange('soundType', e.target.value)}
                        className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 focus:ring-primary-500 focus:ring-2"
                      />
                      <Icon className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={testSound}
                className="btn-secondary flex items-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>Test Sound</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Appearance Settings */}
      {activeTab === 'appearance' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
              <Sun className="w-5 h-5 mr-2" />
              Theme Settings
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Theme
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="theme"
                      value="dark"
                      checked={settings.theme === 'dark'}
                      onChange={(e) => handleInputChange('theme', e.target.value)}
                      className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 focus:ring-primary-500 focus:ring-2"
                    />
                    <Moon className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">Dark</span>
                  </label>
                  
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="theme"
                      value="light"
                      checked={settings.theme === 'light'}
                      onChange={(e) => handleInputChange('theme', e.target.value)}
                      className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 focus:ring-primary-500 focus:ring-2"
                    />
                    <Sun className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">Light</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPanel;
