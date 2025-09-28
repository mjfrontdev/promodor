# Quick Start Guide

## Installation

1. **Install Node.js** (v16 or higher) from [nodejs.org](https://nodejs.org/)

2. **Clone and setup the project:**
```bash
git clone <your-repo-url>
cd pomodoro-electron
npm install
```

3. **Start development:**
```bash
npm run dev
```

## Building for Production

### Quick Build
```bash
npm run build:all
```

### Manual Build Steps
```bash
# Build the application
npm run build

# Create distribution packages
npm run dist
```

### Platform-specific Builds
```bash
npm run dist:win    # Windows installer
npm run dist:mac    # macOS app
npm run dist:linux  # Linux AppImage
```

## Usage

### First Run
1. The app will open with default settings (25min work, 5min break)
2. Click the play button to start your first Pomodoro session
3. Use the settings panel to customize durations and preferences

### Basic Controls
- **▶️ Start/Pause**: Main button to control timer
- **🔄 Reset**: Reset current session
- **⏭️ Skip**: Skip to next session type

### Settings
- **Timer**: Adjust work/break durations
- **Notifications**: Enable desktop alerts and sounds
- **Appearance**: Switch between dark/light themes

### System Tray
- Right-click tray icon for quick controls
- Double-click to show main window
- App minimizes to tray when closed

## Development

### Project Structure
```
src/
├── main/           # Electron main process
├── components/      # React components
├── types/          # TypeScript definitions
├── utils/          # Utility functions
└── main.tsx        # React entry point
```

### Key Files
- `src/main/main.ts` - Electron main process
- `src/components/App.tsx` - Main React component
- `src/utils/timer.ts` - Pomodoro timer logic
- `src/utils/store.ts` - Data persistence

### Adding Features
1. Define types in `src/types/pomodoro.ts`
2. Add components in `src/components/`
3. Update main app in `src/components/App.tsx`
4. Test with `npm run dev`

## Troubleshooting

### Common Issues

**App won't start:**
- Check Node.js version (v16+)
- Run `npm install` again
- Check console for errors

**Build fails:**
- Clear `node_modules` and reinstall
- Check TypeScript errors
- Verify all dependencies installed

**Icons missing:**
- App uses default Electron icons
- Add custom icons to `assets/` folder
- Update `src/main/main.ts` icon paths

### Getting Help
- Check the main README.md
- Review console output for errors
- Open GitHub issues for bugs

## Next Steps

1. **Customize**: Modify settings and themes
2. **Extend**: Add new features and components
3. **Deploy**: Build and distribute your app
4. **Share**: Contribute back to the project

Happy Pomodoro-ing! 🍅
