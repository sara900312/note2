import { spawn } from 'child_process';
import path from 'path';

const isDev = process.env.NODE_ENV === 'development';

// Start Vite dev server
const viteProcess = spawn('npm', ['run', 'dev:vite'], {
  stdio: 'inherit',
  shell: true,
});

// Wait for Vite server to start, then start Electron
setTimeout(() => {
  // Build and start main process
  const electronProcess = spawn('npm', ['run', 'build:electron'], {
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      VITE_DEV_SERVER_URL: 'http://localhost:5173',
    },
  });

  electronProcess.on('exit', () => {
    viteProcess.kill();
    process.exit(0);
  });
}, 2000);

process.on('SIGINT', () => {
  viteProcess.kill();
  process.exit(0);
});
