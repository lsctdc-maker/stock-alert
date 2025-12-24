import { useEffect, useRef } from 'react';
import { useStore } from '../stores/useStore';

export function useAlertCheck() {
  const { watchlist, prices, isAdComplete } = useStore();
  const triggeredAlertsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!isAdComplete) return;

    watchlist.forEach((item) => {
      if (!item.alerts.enabled) return;

      const price = prices[item.code];
      if (!price) return;

      // 상한가 체크
      if (item.alerts.upper && price.currentPrice >= item.alerts.upper) {
        const alertKey = `${item.code}-upper-${item.alerts.upper}`;
        if (!triggeredAlertsRef.current.has(alertKey)) {
          triggeredAlertsRef.current.add(alertKey);
          sendAlert(item, price.currentPrice, item.alerts.upper, 'upper', price.changeRate);
        }
      }

      // 하한가 체크
      if (item.alerts.lower && price.currentPrice <= item.alerts.lower) {
        const alertKey = `${item.code}-lower-${item.alerts.lower}`;
        if (!triggeredAlertsRef.current.has(alertKey)) {
          triggeredAlertsRef.current.add(alertKey);
          sendAlert(item, price.currentPrice, item.alerts.lower, 'lower', price.changeRate);
        }
      }
    });
  }, [watchlist, prices, isAdComplete]);

  // 알림 설정이 변경되면 트리거 기록 초기화
  useEffect(() => {
    triggeredAlertsRef.current.clear();
  }, [watchlist.map((w) => JSON.stringify(w.alerts)).join(',')]);

  const sendAlert = async (
    item: { code: string; name: string },
    currentPrice: number,
    targetPrice: number,
    type: 'upper' | 'lower',
    changeRate: number
  ) => {
    try {
      await window.electron.sendNotification({
        stockName: item.name,
        stockCode: item.code,
        currentPrice,
        targetPrice,
        type,
        changeRate,
      });
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  };
}
