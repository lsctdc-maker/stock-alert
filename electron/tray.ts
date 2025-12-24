const electron = require('electron');
const { Tray, Menu, nativeImage, BrowserWindow } = electron;
type BrowserWindowType = Electron.BrowserWindow;
type AppType = Electron.App;
import path from 'path';

export function createTray(
  mainWindow: BrowserWindowType,
  app: AppType,
  getIsQuitting: () => boolean,
  setIsQuitting: (val: boolean) => void
): Electron.Tray {
  // 트레이 아이콘 생성 (16x16 추천)
  const iconPath = path.join(__dirname, '../assets/icon.png');
  let trayIcon = nativeImage.createFromPath(iconPath);

  // 아이콘이 없으면 기본 아이콘 사용
  if (trayIcon.isEmpty()) {
    trayIcon = nativeImage.createEmpty();
  }

  // Windows에서 적절한 크기로 리사이즈
  trayIcon = trayIcon.resize({ width: 16, height: 16 });

  const tray = new Tray(trayIcon);

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '열기',
      click: () => {
        mainWindow.show();
        mainWindow.focus();
      },
    },
    { type: 'separator' },
    {
      label: '종료',
      click: () => {
        setIsQuitting(true);
        app.quit();
      },
    },
  ]);

  tray.setToolTip('Stock Alert - 주식 알림');
  tray.setContextMenu(contextMenu);

  // 트레이 아이콘 클릭 시 창 표시
  tray.on('click', () => {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  // 더블클릭 시 창 표시
  tray.on('double-click', () => {
    mainWindow.show();
    mainWindow.focus();
  });

  return tray;
}
