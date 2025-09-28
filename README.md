# Pomodoro Timer Desktop App

A modern, feature-rich Pomodoro Timer desktop application built with Electron.js, TypeScript, React, and Tailwind CSS.

## Features

- ⏱️ **Smart Timer**: Work/break cycles with customizable durations
- 🎨 **Modern UI**: Beautiful dark/light theme with smooth animations
- 🔔 **Notifications**: Desktop notifications and sound alerts
- 📊 **Statistics**: Track your productivity with detailed analytics
- ⚙️ **Customizable**: Extensive settings for personalization
- 🪟 **System Tray**: Minimize to system tray with quick controls
- ⌨️ **Keyboard Shortcuts**: Quick timer control from tray menu

## Technology Stack

- **Electron.js**: Cross-platform desktop app framework
- **TypeScript**: Type-safe development
- **React 18**: Modern UI components
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Electron Store**: Persistent data storage
- **Vite**: Fast build tool and dev server

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Development Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd pomodoro-electron
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

### Building for Production

Build the application:
```bash
npm run build
```

Create distributables:
```bash
# For current platform
npm run dist

# For specific platforms
npm run dist:win    # Windows
npm run dist:mac    # macOS
npm run dist:linux  # Linux
```

## Project Structure

```
pomodoro-electron/
├── src/
│   ├── main/              # Electron main process
│   │   ├── main.ts       # Main process entry point
│   │   └── preload.ts    # Preload script for IPC
│   ├── components/        # React components
│   │   ├── App.tsx       # Main app component
│   │   ├── TimerDisplay.tsx
│   │   ├── TimerControls.tsx
│   │   ├── SettingsPanel.tsx
│   │   └── Statistics.tsx
│   ├── types/            # TypeScript definitions
│   │   └── pomodoro.ts
│   ├── utils/            # Utility functions
│   │   ├── store.ts      # Data persistence
│   │   ├── timer.ts      # Timer logic
│   │   └── audio.ts      # Audio management
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── dist/                 # Build output
└── release/              # Distribution packages
```

## Usage

### Basic Timer Controls

- **Start/Pause**: Click the main button or use tray menu
- **Reset**: Reset current session to beginning
- **Skip**: Skip to next session (work ↔ break)

### Settings

- **Timer Durations**: Customize work, break, and long break times
- **Auto Start**: Automatically start breaks/pomodoros
- **Notifications**: Desktop notifications and sound alerts
- **Theme**: Switch between dark and light themes

### Statistics

- View your productivity metrics
- Track daily/weekly/monthly progress
- Monitor streaks and session patterns

## Configuration

The app stores all settings and data locally using Electron Store. Settings are automatically saved and restored between sessions.

### Default Settings

- Work Duration: 25 minutes
- Break Duration: 5 minutes
- Long Break Duration: 15 minutes
- Long Break Interval: 4 pomodoros
- Theme: Dark
- Notifications: Enabled
- Sound: Enabled

## Keyboard Shortcuts

- **Ctrl/Cmd + Shift + T**: Show/hide main window
- **Ctrl/Cmd + Shift + S**: Start timer
- **Ctrl/Cmd + Shift + P**: Pause timer
- **Ctrl/Cmd + Shift + R**: Reset timer

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run dist`: Create distribution packages
- `npm run pack`: Package without creating installer

### Code Style

- TypeScript strict mode enabled
- ESLint configuration for code quality
- Prettier for code formatting
- Tailwind CSS for styling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and feature requests, please use the GitHub issue tracker.

---

Built with ❤️ using Electron, React, and TypeScript
