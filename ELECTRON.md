# Electron Desktop App - Setup & Build Guide

This document provides complete instructions for running and building the Notes app as a desktop application using Electron.

---

## 🎯 Overview

Your Vite + React note-taking app has been successfully converted to a cross-platform Electron desktop application. All existing React features, hooks, and UI components work exactly as they did in the web version.

### Key Features Implemented
- ✅ Full Electron main process with window management
- ✅ HashRouter for proper routing in Electron environment
- ✅ IndexedDB persistence (works without modifications)
- ✅ Secure preload script with contextIsolation enabled
- ✅ Hot-reload support for development
- ✅ Cross-platform build configuration (Windows, macOS, Linux)
- ✅ Application menu (File, Edit, View, Help)
- ✅ Production-ready executable generation

---

## 📦 Project Structure

```
project-root/
├── src/                          # React source code (unchanged)
│   ├── components/               # React components
│   ├── pages/                    # Page components
│   ├── hooks/                    # Custom hooks (useNotes, etc.)
│   ├── lib/                      # Utilities (db.ts with IndexedDB)
│   ├── App.tsx                   # Main App (now uses HashRouter)
│   └── main.tsx                  # Renderer entry point
├── electron/                     # Electron-specific files (NEW)
│   ├── main.ts                   # Main process (manages windows, menu, security)
│   └── preload.ts                # Preload script (secure bridge)
├── vite.config.ts                # Vite config for renderer
├── vite.config.electron.ts       # Vite config for main/preload (NEW)
├── assets/                       # App icons (NEW)
│   ├── icon.svg                  # Source icon
│   ├── icon.png                  # Linux icon (create from .svg)
│   ├── icon.ico                  # Windows icon (create from .svg)
│   └── icon.icns                 # macOS icon (create from .svg)
├── package.json                  # Updated with Electron scripts & config
├── ELECTRON.md                   # This file
├── ICON_SETUP.md                 # Guide to generate proper icons
└── dist/                         # Built web assets (created by `npm run build`)
    └── index.html
└── dist-electron/                # Built Electron main/preload (created by build)
    ├── main.js
    └── preload.js
```

---

## 🚀 Getting Started - Development Mode

### Prerequisites
- Node.js 16+ and npm
- Git (to manage your project)

### Step 1: Install Dependencies

All Electron dependencies have already been installed:
- `electron` - Electron framework
- `electron-builder` - Build executables
- `concurrently` - Run multiple commands in parallel
- `wait-on` - Wait for HTTP server before starting Electron
- `cross-env` - Cross-platform environment variables

If you need to reinstall:
```bash
npm install
```

### Step 2: Run Development Server

Start the Vite development server:

```bash
npm run dev
```

This command:
1. Starts the Vite dev server on `http://localhost:5173`
2. Opens http://localhost:5173 in your browser to test the app
3. Provides hot-reload for React changes

The app is ready to use in your browser!

### Step 2b: (Optional) Test as Desktop App

If you want to test the Electron desktop version while developing, open a **separate terminal** and run:

```bash
npm run dev:electron
```

This will:
1. Build the Electron main process and preload script
2. Launch the Electron app window (still connected to the dev server)
3. Allow you to test desktop-specific features

**Note**: Keep the first terminal running `npm run dev` to maintain hot-reload functionality.

### Step 3: Test Features

In development mode (browser or Electron), you can:
- Create, edit, and delete notes
- Use the search functionality
- Check the browser console (DevTools - F12 in browser, auto-open in Electron) for any errors
- Verify data persists when you close and reopen the app
- Edit React components and see changes instantly (hot-reload)

### Environment Variables

The app passes the Vite dev server URL to Electron automatically:
- In development: `http://localhost:5173` (set by dev:electron script)
- In production: App serves from bundled assets

---

## 🏗️ Building for Production

### Step 1: Create App Icons (One-time Setup)

Before building, you need platform-specific icons:

**Quick Start:**
1. Use **icon-converter.com** or similar online tool
2. Upload `assets/icon.svg`
3. Download `.ico`, `.icns`, and `.png` files
4. Place them in `assets/` folder

See [ICON_SETUP.md](./ICON_SETUP.md) for detailed instructions on generating icons.

**For Testing Without Icons:**
You can skip icons initially - the build will warn but still work. Icons are only needed for the final distribution.

### Step 2: Build Executables

Once icons are ready:

```bash
npm run build
```

This command:
1. Builds the React app (`npm run build:vite`)
2. Builds the Electron main process (`npm run build:electron`)
3. Runs Electron Builder to package executables

### Step 3: Find Your Packages

Executables are created in the `dist/` directory:

#### Windows
```
dist/
├── Notes App Setup 1.0.0.exe         # Installer (recommended)
└── Notes App 1.0.0 Portable.exe      # Standalone executable
```

Run the installer or portable version to install/run the app.

#### macOS
```
dist/
├── Notes App-1.0.0.dmg              # Disk image (recommended for distribution)
└── Notes App-1.0.0.zip              # Zipped app bundle
```

Double-click the `.dmg` to mount and drag the app to Applications.

#### Linux
```
dist/
├── Notes App-1.0.0.AppImage          # Standalone executable (portable)
└── Notes.App-1.0.0.deb               # Debian package
```

Run the `.AppImage` directly or install the `.deb`:
```bash
sudo dpkg -i Notes.App-1.0.0.deb
```

---

## 🔒 Security Configuration

The app implements security best practices:

### Preload Script (`electron/preload.ts`)
- Provides a secure bridge between main process and renderer
- Exposes only necessary APIs using `contextBridge`
- All IPC communication goes through this bridge

### Main Process (`electron/main.ts`)
```typescript
webPreferences: {
  preload: path.join(__dirname, 'preload.js'),
  contextIsolation: true,           // ✅ Enabled
  enableRemoteModule: false,        // ✅ Disabled
  nodeIntegration: false,           // ✅ Disabled
  sandbox: true,                    // ✅ Enabled
}
```

**What This Means:**
- ✅ Renderer process cannot directly access Node.js APIs
- ✅ No unsafe `remote` module access
- ✅ All communication goes through preload script
- ✅ Maximum security for your data

### Data Storage
- IndexedDB runs in isolated context (still works perfectly)
- No local file system access (unless explicitly exposed via preload)
- All data stays on user's machine

---

## 📱 App Menu

The app includes a standard application menu:

### File Menu
- **Exit** (Cmd+Q / Ctrl+Q) - Close the app

### Edit Menu
- **Undo** (Cmd+Z / Ctrl+Z)
- **Redo** (Cmd+Y / Ctrl+Y)
- **Cut** (Cmd+X / Ctrl+X)
- **Copy** (Cmd+C / Ctrl+C)
- **Paste** (Cmd+V / Ctrl+V)

### View Menu
- **Reload** (Cmd+R / Ctrl+R) - Reload the app
- **Full Screen** (Cmd+F / Ctrl+F) - Toggle full screen

### Help Menu
- **About** - Shows app info and version

To customize the menu, edit `electron/main.ts` function `createMenu()`.

---

## 🛠️ Troubleshooting

### Problem: Dev server doesn't start
```bash
# Make sure port 5173 is free
lsof -i :5173  # macOS/Linux
netstat -ano | findstr :5173  # Windows

# Kill the process using the port or use a different port
```

### Problem: Electron window is blank
```bash
# Check DevTools console for errors:
# 1. The app will open DevTools automatically in dev mode
# 2. Look for any red error messages
# 3. Common issues:
#    - Vite server hasn't started yet (wait a few seconds)
#    - Router not using HashRouter (check src/App.tsx)
#    - IndexedDB errors (check browser console)
```

### Problem: Data doesn't persist
```bash
# IndexedDB should work automatically. If data is lost:
# 1. Check browser console for IDB errors
# 2. Try clearing browser cache and reopening
# 3. Verify you're not in incognito/private mode
# 4. Check that saveNote() function is being called (add console.log)
```

### Problem: Build fails with icon errors
```bash
# Icons are optional for development. For production:
# 1. Place .ico (Windows), .icns (macOS), .png (Linux) in assets/
# 2. Or comment out icon paths in package.json "build" section temporarily
```

### Problem: "Cannot find module 'electron'" during dev
```bash
npm install --save-dev electron
npm run dev
```

---

## 📋 Common Tasks

### Add a new IPC handler

If your app needs to access main process functions, update the preload:

**electron/preload.ts:**
```typescript
contextBridge.exposeInMainWorld('electronAPI', {
  // Existing...
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  
  // New handler
  openFile: () => ipcRenderer.invoke('open-file'),
});
```

**electron/main.ts:**
```typescript
import { dialog } from 'electron';

ipcMain.handle('open-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openFile'],
  });
  return result.filePaths[0] || null;
});
```

**In React component (src/components/MyComponent.tsx):**
```typescript
const filePath = await window.electronAPI.openFile();
```

### Change app name/version

**package.json:**
```json
{
  "name": "my-notes-app",
  "version": "1.0.1",
  "build": {
    "appId": "com.mynotesapp.desktop",
    "productName": "My Notes App"
  }
}
```

### Customize window size/appearance

**electron/main.ts - createWindow():**
```typescript
mainWindow = new BrowserWindow({
  width: 1400,      // Change width
  height: 900,      // Change height
  minWidth: 800,    // Minimum width
  minHeight: 600,   // Minimum height
  // ... rest of config
});
```

### Add auto-update (advanced)

For production apps, consider adding auto-update:

```bash
npm install electron-updater
```

Then in `electron/main.ts`:
```typescript
import { autoUpdater } from 'electron-updater';

app.on('ready', () => {
  autoUpdater.checkForUpdatesAndNotify();
  createWindow();
});
```

---

## 📊 Development Tips

### Debug Electron Main Process

In `electron/main.ts`, add console logs:
```typescript
console.log('App started');
ipcMain.handle('get-app-version', () => {
  console.log('App version requested');
  return app.getVersion();
});
```

These logs appear in your terminal, not in DevTools.

### Debug Renderer Process

Your React component logs appear in DevTools (opens automatically in dev mode).

### Monitor Hot-Reload

1. Edit a React component in `src/`
2. File save triggers Vite rebuild
3. Browser automatically reloads
4. Electron window updates

### Use React DevTools

Install React Developer Tools browser extension in Electron:
- App has DevTools open by default in dev mode
- You can use it just like Chrome DevTools

---

## 🎓 How It Works

### Electron Architecture

```
Main Process (Node.js)
├── electron/main.ts
├── Window management
├── App menu
├── IPC communication
└── File system access

          ↕ IPC Bridge ↕
          
Renderer Process (Chromium)
├── React App
├── src/App.tsx
├── src/components/
├── IndexedDB
└── UI rendering
```

### Build Process

1. **Development**:
   - `npm run dev` starts Vite dev server
   - `npm run dev` builds Electron main/preload once
   - Electron connects to `http://localhost:5173`
   - React changes hot-reload in real-time

2. **Production**:
   - `npm run build` builds React app to static files
   - `npm run build` builds Electron main/preload
   - Electron Builder packages everything
   - Creates standalone executables for each platform

### Data Persistence

- IndexedDB works unchanged in Electron
- Data stored in user's app data directory:
  - **Windows**: `%APPDATA%/Notes App/`
  - **macOS**: `~/Library/Application Support/Notes App/`
  - **Linux**: `~/.config/Notes App/`
- Persists between app restarts automatically

---

## 🚢 Distribution

### For Personal Use
1. Build the app: `npm run build`
2. Run the installer or executable from `dist/`
3. Share the executable with others

### For Team Distribution
1. Create a GitHub Release
2. Upload executables (.exe, .dmg, .AppImage)
3. Share the release link

### For App Store (Advanced)
- **Windows Store**: Use msix format (Electron Builder supports this)
- **macOS App Store**: Requires additional signing
- **Linux**: Publish .deb or .AppImage

---

## 📖 Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [Electron Builder Docs](https://www.electron.build/)
- [Electron Security](https://www.electronjs.org/docs/tutorial/security)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)

---

## ✅ Verification Checklist

Before distributing, verify:

- [ ] App runs locally: `npm run dev`
- [ ] Can create/edit/delete notes
- [ ] Search functionality works
- [ ] Data persists after closing and reopening
- [ ] All React components render correctly
- [ ] No console errors in DevTools
- [ ] App menu works
- [ ] Build succeeds: `npm run build`
- [ ] Executables are created in `dist/`
- [ ] Executables run and function correctly

---

## 🎉 You're Done!

Your Electron desktop app is ready to use and distribute. The setup includes:

✅ Cross-platform compatibility (Windows, macOS, Linux)
✅ Secure IPC communication
✅ Full React feature support
✅ IndexedDB data persistence
✅ Hot-reload in development
✅ Professional executable builds
✅ Application menu and shortcuts
✅ Production-ready code

Happy note-taking! 📝
