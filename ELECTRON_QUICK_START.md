# 🚀 Quick Start - Notes App Desktop Edition

Get your Electron app running in 2 minutes.

---

## Development (Recommended for Testing)

### 1️⃣ Start Development Server

```bash
npm run dev
```

**What happens:**
- Vite dev server starts on `http://localhost:5173`
- You can open http://localhost:5173 in your browser
- Changes to React code auto-refresh
- DevTools available in browser (F12)

**That's it!** Your web app is running.

### 2️⃣ (Optional) Test as Desktop App

In a **separate terminal**, run:

```bash
npm run dev:electron
```

This launches the Electron window connected to the dev server. You can test the desktop version while keeping the dev server running.

### ✨ Features in Dev Mode
- ✅ Create, edit, delete notes
- ✅ Search notes
- ✅ Data persists
- ✅ Hot-reload for React changes
- ✅ Full browser DevTools in web version
- ✅ Electron window for desktop testing (optional)

---

## Production Build

### 1️⃣ Build Package (Optional - Setup Icons First)

Icons are optional but recommended for production. Quick setup:

1. Visit: **https://icon-converter.com**
2. Upload: `assets/icon.svg`
3. Download: `.ico`, `.icns`, `.png`
4. Save to: `assets/` folder

Or skip icons for now and come back later.

### 2️⃣ Build App

```bash
npm run build
```

**Creates:**
- **Windows**: `.exe` installer in `dist/`
- **macOS**: `.dmg` disk image in `dist/`
- **Linux**: `.AppImage` executable in `dist/`

### 3️⃣ Run the Executable

- **Windows**: Double-click `.exe` file
- **macOS**: Double-click `.dmg`, drag app to Applications
- **Linux**: `./Notes\ App-*.AppImage` (double-click or run in terminal)

---

## 📝 What Changed?

### Your React App (UNCHANGED ✅)
- All components work exactly as before
- `src/components/` - same components
- `src/pages/` - same pages
- `src/hooks/useNotes.ts` - same functionality
- `src/lib/db.ts` - IndexedDB works unchanged

### New Files Added
- `electron/main.ts` - App window & menu (Main Process)
- `electron/preload.ts` - Secure bridge (Security)
- `vite.config.electron.ts` - Build config for Electron
- `assets/icon.svg` - App icon

### Updated Files
- `package.json` - Added Electron scripts and build config
- `src/App.tsx` - Changed BrowserRouter → HashRouter (required for Electron)

---

## 🆘 Quick Troubleshooting

### Blank Window in Dev
1. Wait 3-5 seconds after running `npm run dev`
2. Check terminal for errors
3. DevTools is open automatically (F12 to close)

### Port 5173 Already in Use
```bash
# Kill the process
# Windows:
netstat -ano | findstr :5173

# macOS/Linux:
lsof -i :5173
```

### Build Fails
```bash
# Clear build cache
rm -rf dist dist-electron

# Rebuild
npm run build
```

### Data Not Persisting
- Shouldn't happen - IndexedDB works automatically
- Check browser console (DevTools) for errors
- Try closing and reopening the app

---

## 📚 Full Documentation

For detailed info, see:
- **[ELECTRON.md](./ELECTRON.md)** - Complete setup & build guide
- **[ICON_SETUP.md](./ICON_SETUP.md)** - Icon generation guide

---

## 🎯 Next Steps

1. ✅ Run `npm run dev` - test the app
2. ✅ Create/edit some notes - verify it works
3. ✅ Close and reopen - check data persists
4. ✅ When ready: `npm run build` - create executables
5. ✅ Share `.exe` / `.dmg` / `.AppImage` with others

---

**Need help?** Check ELECTRON.md for troubleshooting and detailed docs.

Happy coding! 🎉
