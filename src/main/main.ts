import { app, BrowserWindow, Tray, Menu, Notification, ipcMain } from 'electron';
import * as path from 'path';
import { NotificationOptions } from '../types/pomodoro';

class PomodoroApp {
  private mainWindow: BrowserWindow | null = null;
  private tray: Tray | null = null;
  private isQuitting = false;

  constructor() {
    this.initializeApp();
  }

  private initializeApp(): void {
    // Handle app ready
    app.whenReady().then(() => {
      this.createMainWindow();
      this.createTray();
      this.setupIPC();
      
      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createMainWindow();
        }
      });
    });

    // Handle window closed
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    // Handle before quit
    app.on('before-quit', () => {
      this.isQuitting = true;
    });
  }

  private createMainWindow(): void {
    this.mainWindow = new BrowserWindow({
      width: 800,
      height: 900,
      minWidth: 600,
      minHeight: 700,
      resizable: true,
      maximizable: true,
      minimizable: true,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, 'preload.js')
      },
      titleBarStyle: 'hiddenInset',
      show: false,
      icon: this.getAppIcon()
    });

    // Load the app
    if (process.env.NODE_ENV === 'development') {
      this.mainWindow.loadURL('http://localhost:3000');
      this.mainWindow.webContents.openDevTools();
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    }

    // Show window when ready
    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow?.show();
    });

    // Handle window closed
    this.mainWindow.on('close', (event) => {
      if (!this.isQuitting) {
        event.preventDefault();
        this.mainWindow?.hide();
      }
    });

    // Handle window minimize
    this.mainWindow.on('minimize', () => {
      this.mainWindow?.hide();
    });
  }

  private createTray(): void {
    const iconPath = this.getTrayIcon();
    this.tray = new Tray(iconPath);
    
    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'Show Pomodoro Timer',
        click: () => {
          this.mainWindow?.show();
          this.mainWindow?.focus();
        }
      },
      {
        label: 'Start Timer',
        click: () => {
          this.mainWindow?.webContents.send('tray-start-timer');
        }
      },
      {
        label: 'Pause Timer',
        click: () => {
          this.mainWindow?.webContents.send('tray-pause-timer');
        }
      },
      {
        label: 'Reset Timer',
        click: () => {
          this.mainWindow?.webContents.send('tray-reset-timer');
        }
      },
      { type: 'separator' },
      {
        label: 'Quit',
        click: () => {
          this.isQuitting = true;
          app.quit();
        }
      }
    ]);

    this.tray.setContextMenu(contextMenu);
    this.tray.setToolTip('Pomodoro Timer');
    
    // Double click to show window
    this.tray.on('double-click', () => {
      this.mainWindow?.show();
      this.mainWindow?.focus();
    });
  }

  private setupIPC(): void {
    // Handle notification requests
    ipcMain.handle('show-notification', async (_, options: NotificationOptions) => {
      if (Notification.isSupported()) {
        const notification = new Notification({
          title: options.title,
          body: options.body,
          icon: options.icon || this.getAppIcon(),
          silent: !options.sound
        });
        
        notification.show();
        
        notification.on('click', () => {
          this.mainWindow?.show();
          this.mainWindow?.focus();
        });
      }
    });

    // Handle app settings
    ipcMain.handle('get-app-settings', async () => {
      // This will be handled by the store in the renderer process
      return {};
    });

    // Handle window state
    ipcMain.handle('get-window-state', async () => {
      if (this.mainWindow) {
        const bounds = this.mainWindow.getBounds();
        return {
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height,
          isMaximized: this.mainWindow.isMaximized(),
          isMinimized: this.mainWindow.isMinimized()
        };
      }
      return null;
    });

    // Handle minimize to tray
    ipcMain.handle('minimize-to-tray', async () => {
      this.mainWindow?.hide();
    });

    // Handle quit app
    ipcMain.handle('quit-app', async () => {
      this.isQuitting = true;
      app.quit();
    });
  }

  private getAppIcon(): string {
    return path.join(__dirname, '../../assets/icon.png');
  }

  private getTrayIcon(): string {
    return path.join(__dirname, '../../assets/tray-icon.png');
  }
}

// Initialize the app
new PomodoroApp();
