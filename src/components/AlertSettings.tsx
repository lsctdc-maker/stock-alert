import { useState, useEffect } from 'react';
import { useStore } from '../stores/useStore';
import { formatPrice } from '../utils/formatters';

export function AlertSettings() {
  const { selectedStock, setSelectedStock, watchlist, updateAlert, prices } =
    useStore();

  const stock = watchlist.find((s) => s.code === selectedStock);
  const price = selectedStock ? prices[selectedStock] : null;

  const [upper, setUpper] = useState<string>('');
  const [lower, setLower] = useState<string>('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (stock) {
      setUpper(stock.alerts.upper?.toString() || '');
      setLower(stock.alerts.lower?.toString() || '');
      setEnabled(stock.alerts.enabled);
    }
  }, [stock]);

  if (!stock || !selectedStock) return null;

  const handleSave = () => {
    updateAlert(selectedStock, {
      upper: upper ? Number(upper) : null,
      lower: lower ? Number(lower) : null,
      enabled,
    });
    setSelectedStock(null);
  };

  const handleClose = () => {
    setSelectedStock(null);
  };

  const handleUpperChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setUpper(value);
  };

  const handleLowerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setLower(value);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleClose}
    >
      <div
        className="bg-gray-800 rounded-xl w-full max-w-md mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div>
            <h2 className="text-lg font-semibold text-white">{stock.name}</h2>
            <p className="text-sm text-gray-500">{stock.code}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* 현재가 */}
        {price && (
          <div className="p-4 bg-gray-750 border-b border-gray-700">
            <p className="text-sm text-gray-500 mb-1">현재가</p>
            <p className="text-2xl font-bold text-white">
              {formatPrice(price.currentPrice)}
            </p>
          </div>
        )}

        {/* 알림 설정 */}
        <div className="p-4 space-y-4">
          {/* 알림 활성화 */}
          <div className="flex items-center justify-between">
            <label className="text-white font-semibold">알림 활성화</label>
            <button
              onClick={() => setEnabled(!enabled)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                enabled ? 'bg-blue-600' : 'bg-gray-600'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  enabled ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* 상한가 */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              상한가 (이상일 때 알림)
            </label>
            <div className="relative">
              <input
                type="text"
                value={upper}
                onChange={handleUpperChange}
                placeholder="예: 85000"
                disabled={!enabled}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                원
              </span>
            </div>
            {upper && (
              <p className="mt-1 text-sm text-red-400">
                {Number(upper).toLocaleString()}원 이상이면 알림
              </p>
            )}
          </div>

          {/* 하한가 */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              하한가 (이하일 때 알림)
            </label>
            <div className="relative">
              <input
                type="text"
                value={lower}
                onChange={handleLowerChange}
                placeholder="예: 70000"
                disabled={!enabled}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                원
              </span>
            </div>
            {lower && (
              <p className="mt-1 text-sm text-blue-400">
                {Number(lower).toLocaleString()}원 이하면 알림
              </p>
            )}
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="p-4 border-t border-gray-700 flex gap-3">
          <button
            onClick={handleClose}
            className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
}
