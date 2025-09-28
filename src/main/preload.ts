import { contextBridge, ipcRenderer } from 'electron';
import { AppSettings, NotificationOptions, WindowState } from '../types/pomodoro';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Notification methods
  showNotification: (options: NotificationOptions) => 
    ipcRenderer.invoke('show-notification', options),
  
  // App settings
  getAppSettings: () => 
    ipcRenderer.invoke('get-app-settings'),
  
  // Window management
  getWindowState: () => 
    ipcRenderer.invoke('get-window-state'),
  
  minimizeToTray: () => 
    ipcRenderer.invoke('minimize-to-tray'),
  
  quitApp: () => 
    ipcRenderer.invoke('quit-app'),
  
  // Tray events
  onTrayStartTimer: (callback: () => void) => 
    ipcRenderer.on('tray-start-timer', callback),
  
  onTrayPauseTimer: (callback: () => void) => 
    ipcRenderer.on('tray-pause-timer', callback),
  
  onTrayResetTimer: (callback: () => void) => 
    ipcRenderer.on('tray-reset-timer', callback),
  
  // Remove listeners
  removeAllListeners: (channel: string) => 
    ipcRenderer.removeAllListeners(channel),
});

// Type definitions for the exposed API
declare global {
  interface Window {
    electronAPI: {
      showNotification: (options: NotificationOptions) => Promise<void>;
      getAppSettings: () => Promise<AppSettings>;
      getWindowState: () => Promise<WindowState | null>;
      minimizeToTray: () => Promise<void>;
      quitApp: () => Promise<void>;
      onTrayStartTimer: (callback: () => void) => void;
      onTrayPauseTimer: (callback: () => void) => void;
      onTrayResetTimer: (callback: () => void) => void;
      removeAllListeners: (channel: string) => void;
    };
  }
}
