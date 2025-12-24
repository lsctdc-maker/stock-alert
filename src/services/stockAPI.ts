import { StockPrice, Stock } from '../types';

/**
 * 개별 종목 시세 조회 (Electron IPC 통해 Main process에서 호출)
 */
export async function getStockPrice(code: string): Promise<StockPrice> {
  const data = await window.electron.fetchStockPrice(code);

  return {
    code,
    name: data.name,
    currentPrice: data.currentPrice,
    change: data.change,
    changeRate: data.changeRate,
  };
}

/**
 * 여러 종목 시세 일괄 조회
 */
export async function getMultiplePrices(codes: string[]): Promise<StockPrice[]> {
  const promises = codes.map((code) => getStockPrice(code).catch(() => null));
  const results = await Promise.all(promises);

  return results.filter((r): r is StockPrice => r !== null);
}

/**
 * 종목 검색 (Electron IPC 통해 Main process에서 호출)
 */
export async function searchStock(query: string): Promise<Stock[]> {
  if (!query.trim()) return [];

  try {
    const results = await window.electron.searchStock(query);
    return results;
  } catch (error) {
    console.error('Failed to search stock:', error);
    return [];
  }
}
