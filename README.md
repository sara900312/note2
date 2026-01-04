# Notes App - Web & Desktop Edition

## 🎉 What's New

This project has been converted to a **cross-platform Electron desktop application** while maintaining full web functionality!

### ✨ Features
- ✅ **Web Version**: Run in any browser
- ✅ **Desktop Version**: Windows, macOS, and Linux executables
- ✅ **Full React Support**: All hooks, components, and features work unchanged
- ✅ **Data Persistence**: IndexedDB works in both web and desktop versions
- ✅ **Hot Reload**: Instant updates during development
- ✅ **Secure**: Electron security best practices implemented

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm install

# Step 4a: Start the web development server (recommended for development)
npm run dev
# Open http://localhost:5173 in your browser

# Step 4b: (Optional) Start the desktop version
# In a separate terminal, run:
npm run dev:electron
# This launches the Electron app connected to the dev server
```

## 🖥️ Desktop vs Web

### Web Version (Recommended for Development)
```bash
npm run dev
```
- **Port**: http://localhost:5173
- **Advantages**: Fast, full DevTools, hot-reload
- **Browser**: Works in any modern browser

### Desktop Version (For Desktop Testing)
```bash
# Terminal 1:
npm run dev

# Terminal 2:
npm run dev:electron
```
- **Advantages**: Test as a native desktop app, all features work identically
- **Platforms**: Windows, macOS, Linux

## 📦 Build for Production

```bash
npm run build
```

Creates executables in the `dist/` directory:
- **Windows**: `.exe` installer
- **macOS**: `.dmg` disk image
- **Linux**: `.AppImage` or `.deb` package

## 📚 Documentation

- **[ELECTRON.md](./ELECTRON.md)** - Complete Electron setup guide (500+ lines)
- **[ELECTRON_QUICK_START.md](./ELECTRON_QUICK_START.md)** - 2-minute quick start
- **[DEBUG_FIXES.md](./DEBUG_FIXES.md)** - Recent fixes and development workflow
- **[ICON_SETUP.md](./ICON_SETUP.md)** - App icon setup for production builds

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn-ui
- **Desktop**: Electron, Electron Builder
- **Database**: IndexedDB (browser storage)
- **State Management**: React Query, React Hooks
- **Build Tools**: Vite, Electron Builder for cross-platform executables

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
