export interface Stock {
  code: string;
  name: string;
}

export interface StockPrice extends Stock {
  currentPrice: number;
  change: number;
  changeRate: number;
  high?: number;
  low?: number;
  volume?: number;
}

export interface AlertConfig {
  upper: number | null;
  lower: number | null;
  enabled: boolean;
}

export interface WatchlistItem extends Stock {
  alerts: AlertConfig;
}

export interface AlertTrigger {
  stock: StockPrice;
  type: 'upper' | 'lower';
  targetPrice: number;
  triggeredAt: Date;
}

export interface ToastAd {
  id: number;
  title: string;
  description: string;
  link: string;
  active: boolean;
}

export interface NotificationData {
  stockName: string;
  stockCode: string;
  currentPrice: number;
  targetPrice: number;
  type: 'upper' | 'lower';
  changeRate: number;
}
