// Electron modules - use require to ensure proper resolution in Electron runtime
const electron = require('electron');
const { app, BrowserWindow, Tray } = electron;
import path from 'path';
import { store } from './store';
import { createTray } from './tray';
import { registerIpcHandlers } from './ipc';

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let isQuitting = false;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 700,
    minWidth: 360,
    minHeight: 500,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
    frame: true,
    resizable: true,
    icon: path.join(__dirname, '../assets/icon.png'),
    show: false,
    backgroundColor: '#111827',
  });

  // 개발 모드에서는 localhost, 프로덕션에서는 빌드된 파일 로드
  if (process.env.NODE_ENV === 'development' || !app.isPackaged) {
    mainWindow.loadURL('http://localhost:5174');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  // 닫기 버튼 클릭 시 트레이로 최소화
  mainWindow.on('close', (event) => {
    const settings = store.get('settings');
    if (settings.minimizeToTray && !isQuitting) {
      event.preventDefault();
      mainWindow?.hide();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  return mainWindow;
}

app.whenReady().then(() => {
  // Windows 알림을 위한 AppUserModelId 설정
  app.setAppUserModelId('com.stockalert.app');

  const win = createWindow();
  tray = createTray(win, app, () => isQuitting, (val) => { isQuitting = val; });
  registerIpcHandlers(store, win);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 앱 종료 전 플래그 설정
app.on('before-quit', () => {
  isQuitting = true;
});

export { store };
