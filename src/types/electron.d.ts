import { WatchlistItem, NotificationData } from './stock';
import { AppSettings } from './settings';

export interface ElectronAPI {
  // Storage
  getWatchlist: () => Promise<WatchlistItem[]>;
  saveWatchlist: (watchlist: WatchlistItem[]) => Promise<void>;
  getSettings: () => Promise<AppSettings>;
  saveSettings: (settings: AppSettings) => Promise<void>;

  // Notifications
  sendNotification: (data: NotificationData) => Promise<void>;

  // Window
  minimizeToTray: () => Promise<void>;

  // Stock API (via main process to avoid CORS)
  fetchStockPrice: (code: string) => Promise<{
    name: string;
    currentPrice: number;
    change: number;
    changeRate: number;
  }>;
  searchStock: (query: string) => Promise<Array<{ code: string; name: string }>>;
}

declare global {
  interface Window {
    electron: ElectronAPI;
  }
}

export {};
