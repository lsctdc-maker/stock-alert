import { useEffect, useRef, useCallback } from 'react';
import { useStore } from '../stores/useStore';
import { getMultiplePrices } from '../services/stockAPI';

export function useStockPolling() {
  const { watchlist, updatePrices, settings, isAdComplete } = useStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isPollingRef = useRef(false);

  const fetchPrices = useCallback(async () => {
    if (watchlist.length === 0 || isPollingRef.current) return;

    isPollingRef.current = true;
    try {
      const codes = watchlist.map((item) => item.code);
      const prices = await getMultiplePrices(codes);
      updatePrices(prices);
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    } finally {
      isPollingRef.current = false;
    }
  }, [watchlist, updatePrices]);

  useEffect(() => {
    // 광고 화면이 완료되지 않으면 폴링 시작하지 않음
    if (!isAdComplete) return;

    // 초기 fetch
    fetchPrices();

    // 주기적 폴링 설정
    intervalRef.current = setInterval(fetchPrices, settings.refreshInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [fetchPrices, settings.refreshInterval, isAdComplete]);

  // watchlist가 변경되면 즉시 fetch
  useEffect(() => {
    if (isAdComplete && watchlist.length > 0) {
      fetchPrices();
    }
  }, [watchlist.length, isAdComplete, fetchPrices]);

  return { refetch: fetchPrices };
}
