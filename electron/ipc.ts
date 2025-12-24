const electron = require('electron');
const { ipcMain, Notification, shell } = electron;
type BrowserWindowType = Electron.BrowserWindow;
import axios from 'axios';
import { JsonStore } from './store';

interface NotificationData {
  stockName: string;
  stockCode: string;
  currentPrice: number;
  targetPrice: number;
  type: 'upper' | 'lower';
  changeRate: number;
}

// 토스트 광고 데이터 (추후 서버에서 가져올 수 있음)
const toastAds = [
  {
    id: 1,
    title: '키움증권 수수료 0.015%',
    description: '지금 계좌 개설하고 혜택 받기',
    link: 'https://www.kiwoom.com',
    active: true,
  },
  {
    id: 2,
    title: 'Stock Alert 프리미엄',
    description: '광고 없이 사용하기',
    link: 'https://stockalert.kr/premium',
    active: true,
  },
];

function getRandomAd() {
  const activeAds = toastAds.filter((ad) => ad.active);
  if (activeAds.length === 0) return null;
  return activeAds[Math.floor(Math.random() * activeAds.length)];
}

export function registerIpcHandlers(store: JsonStore, mainWindow: BrowserWindowType) {
  // Storage handlers
  ipcMain.handle('storage:getWatchlist', () => {
    return store.get('watchlist') || [];
  });

  ipcMain.handle('storage:saveWatchlist', (_, watchlist) => {
    store.set('watchlist', watchlist);
  });

  ipcMain.handle('storage:getSettings', () => {
    return store.get('settings');
  });

  ipcMain.handle('storage:saveSettings', (_, settings) => {
    store.set('settings', settings);
  });

  // Window handlers
  ipcMain.handle('window:minimizeToTray', () => {
    mainWindow.hide();
  });

  // Notification handler
  ipcMain.handle('notification:send', (_, data: NotificationData) => {
    const ad = getRandomAd();
    const typeText = data.type === 'upper' ? '상한가' : '하한가';
    const changeSign = data.changeRate >= 0 ? '+' : '';

    let body = `현재가: ${data.currentPrice.toLocaleString()}원 (${changeSign}${data.changeRate.toFixed(2)}%)\n`;
    body += `${typeText}: ${data.targetPrice.toLocaleString()}원`;

    if (ad) {
      body += `\n━━━━━━━━━━━━━━━\n📢 ${ad.title}`;
    }

    const notification = new Notification({
      title: `🔔 ${data.stockName} 목표가 도달!`,
      body,
      silent: false,
    });

    notification.on('click', () => {
      if (ad) {
        shell.openExternal(ad.link);
      } else {
        mainWindow.show();
        mainWindow.focus();
      }
    });

    notification.show();
  });

  // Stock API handlers (Main process에서 호출하여 CORS 우회)
  ipcMain.handle('stock:fetchPrice', async (_, code: string) => {
    try {
      const response = await axios.get(
        `https://m.stock.naver.com/api/stock/${code}/basic`,
        {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
          timeout: 10000,
        }
      );

      const data = response.data;
      return {
        name: data.stockName || '',
        currentPrice: Number(data.closePrice) || 0,
        change: Number(data.compareToPreviousClosePrice) || 0,
        changeRate: Number(data.fluctuationsRatio) || 0,
      };
    } catch (error) {
      console.error('Failed to fetch stock price:', code, error);
      throw error;
    }
  });

  ipcMain.handle('stock:search', async (_, query: string) => {
    try {
      const response = await axios.get(
        `https://m.stock.naver.com/api/json/search/searchListJson.nhn`,
        {
          params: {
            keyword: query,
          },
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
          timeout: 10000,
        }
      );

      const result = response.data?.result?.d || [];
      return result
        .filter((item: any) => item.cd && item.nm)
        .slice(0, 10)
        .map((item: any) => ({
          code: item.cd,
          name: item.nm,
        }));
    } catch (error) {
      console.error('Failed to search stock:', query, error);
      return [];
    }
  });
}
