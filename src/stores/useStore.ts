import { create } from 'zustand';
import { WatchlistItem, StockPrice, AlertConfig, AppSettings, defaultSettings } from '../types';

interface StockStore {
  // 광고 화면 상태
  isAdComplete: boolean;
  setAdComplete: (complete: boolean) => void;

  // 관심 종목
  watchlist: WatchlistItem[];
  setWatchlist: (watchlist: WatchlistItem[]) => void;
  addStock: (stock: WatchlistItem) => void;
  removeStock: (code: string) => void;
  updateAlert: (code: string, alerts: AlertConfig) => void;

  // 실시간 가격
  prices: Record<string, StockPrice>;
  updatePrice: (code: string, price: StockPrice) => void;
  updatePrices: (prices: StockPrice[]) => void;

  // 설정
  settings: AppSettings;
  setSettings: (settings: AppSettings) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;

  // 선택된 종목 (알림 설정용)
  selectedStock: string | null;
  setSelectedStock: (code: string | null) => void;

  // 설정 모달 상태
  isSettingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;

  // 검색 모달 상태
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  // 로딩 상태
  isLoading: boolean;
  setLoading: (loading: boolean) => void;

  // 초기화
  initialize: () => Promise<void>;
  saveWatchlist: () => Promise<void>;
  saveSettings: () => Promise<void>;
}

export const useStore = create<StockStore>((set, get) => ({
  // 광고 화면 상태
  isAdComplete: false,
  setAdComplete: (complete) => set({ isAdComplete: complete }),

  // 관심 종목
  watchlist: [],
  setWatchlist: (watchlist) => set({ watchlist }),
  addStock: (stock) => {
    const { watchlist } = get();
    if (!watchlist.find((s) => s.code === stock.code)) {
      const newWatchlist = [...watchlist, stock];
      set({ watchlist: newWatchlist });
      get().saveWatchlist();
    }
  },
  removeStock: (code) => {
    const { watchlist, prices } = get();
    const newWatchlist = watchlist.filter((s) => s.code !== code);
    const newPrices = { ...prices };
    delete newPrices[code];
    set({ watchlist: newWatchlist, prices: newPrices });
    get().saveWatchlist();
  },
  updateAlert: (code, alerts) => {
    const { watchlist } = get();
    const newWatchlist = watchlist.map((s) =>
      s.code === code ? { ...s, alerts } : s
    );
    set({ watchlist: newWatchlist });
    get().saveWatchlist();
  },

  // 실시간 가격
  prices: {},
  updatePrice: (code, price) =>
    set((state) => ({
      prices: { ...state.prices, [code]: price },
    })),
  updatePrices: (priceList) =>
    set((state) => {
      const newPrices = { ...state.prices };
      priceList.forEach((p) => {
        newPrices[p.code] = p;
      });
      return { prices: newPrices };
    }),

  // 설정
  settings: defaultSettings,
  setSettings: (settings) => set({ settings }),
  updateSettings: (partial) => {
    const { settings } = get();
    const newSettings = { ...settings, ...partial };
    set({ settings: newSettings });
    get().saveSettings();
  },

  // 선택된 종목
  selectedStock: null,
  setSelectedStock: (code) => set({ selectedStock: code }),

  // 설정 모달
  isSettingsOpen: false,
  setSettingsOpen: (open) => set({ isSettingsOpen: open }),

  // 검색 모달
  isSearchOpen: false,
  setSearchOpen: (open) => set({ isSearchOpen: open }),

  // 로딩
  isLoading: true,
  setLoading: (loading) => set({ isLoading: loading }),

  // 초기화
  initialize: async () => {
    try {
      const [watchlist, settings] = await Promise.all([
        window.electron.getWatchlist(),
        window.electron.getSettings(),
      ]);
      set({
        watchlist: watchlist || [],
        settings: settings || defaultSettings,
        isLoading: false,
      });
    } catch (error) {
      console.error('Failed to initialize store:', error);
      set({ isLoading: false });
    }
  },

  saveWatchlist: async () => {
    try {
      await window.electron.saveWatchlist(get().watchlist);
    } catch (error) {
      console.error('Failed to save watchlist:', error);
    }
  },

  saveSettings: async () => {
    try {
      await window.electron.saveSettings(get().settings);
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  },
}));
