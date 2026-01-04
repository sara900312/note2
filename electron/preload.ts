import { contextBridge, ipcRenderer } from 'electron';

// Expose IPC to renderer process with strict API
contextBridge.exposeInMainWorld('electronAPI', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
});

// Type definitions for TypeScript support
declare global {
  interface Window {
    electronAPI: {
      getAppVersion: () => Promise<string>;
    };
  }
}
