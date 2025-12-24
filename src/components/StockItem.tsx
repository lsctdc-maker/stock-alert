import { useStore } from '../stores/useStore';
import { WatchlistItem } from '../types';
import { formatPrice, formatChange, formatChangeRate } from '../utils/formatters';

interface StockItemProps {
  stock: WatchlistItem;
}

export function StockItem({ stock }: StockItemProps) {
  const { prices, removeStock, setSelectedStock } = useStore();
  const price = prices[stock.code];

  const isPositive = price && price.change > 0;
  const isNegative = price && price.change < 0;

  const priceColorClass = isPositive
    ? 'text-red-500'
    : isNegative
    ? 'text-blue-500'
    : 'text-gray-400';

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`${stock.name}을(를) 삭제하시겠습니까?`)) {
      removeStock(stock.code);
    }
  };

  const handleAlertSettings = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedStock(stock.code);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors">
      <div className="flex items-center justify-between">
        {/* 종목 정보 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-white truncate">{stock.name}</h3>
            {stock.alerts.enabled && (
              <span className="px-1.5 py-0.5 bg-yellow-600 text-xs rounded text-white">
                알림
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">{stock.code}</p>
        </div>

        {/* 가격 정보 */}
        <div className="text-right mr-4">
          {price ? (
            <>
              <p className="font-bold text-lg text-white">
                {formatPrice(price.currentPrice)}
              </p>
              <p className={`text-sm ${priceColorClass}`}>
                {formatChange(price.change)} ({formatChangeRate(price.changeRate)})
              </p>
            </>
          ) : (
            <div className="animate-pulse">
              <div className="h-6 w-24 bg-gray-700 rounded mb-1"></div>
              <div className="h-4 w-16 bg-gray-700 rounded ml-auto"></div>
            </div>
          )}
        </div>

        {/* 액션 버튼 */}
        <div className="flex items-center gap-1">
          <button
            onClick={handleAlertSettings}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            title="알림 설정"
          >
            <svg
              className={`w-5 h-5 ${
                stock.alerts.enabled ? 'text-yellow-500' : 'text-gray-500'
              }`}
              fill={stock.alerts.enabled ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>
          <button
            onClick={handleRemove}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            title="삭제"
          >
            <svg
              className="w-5 h-5 text-gray-500 hover:text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* 목표가 정보 */}
      {stock.alerts.enabled && (stock.alerts.upper || stock.alerts.lower) && (
        <div className="mt-3 pt-3 border-t border-gray-700 flex gap-4 text-sm">
          {stock.alerts.upper && (
            <div className="flex items-center gap-1">
              <span className="text-gray-500">상한:</span>
              <span className="text-red-400">
                {stock.alerts.upper.toLocaleString()}원
              </span>
            </div>
          )}
          {stock.alerts.lower && (
            <div className="flex items-center gap-1">
              <span className="text-gray-500">하한:</span>
              <span className="text-blue-400">
                {stock.alerts.lower.toLocaleString()}원
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
