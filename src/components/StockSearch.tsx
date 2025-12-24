import { useState, useEffect, useCallback } from 'react';
import { useStore } from '../stores/useStore';
import { searchStock } from '../services/stockAPI';
import { Stock } from '../types';

export function StockSearch() {
  const { setSearchOpen, addStock, watchlist } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Stock[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const stocks = await searchStock(searchQuery);
      setResults(stocks);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  // 디바운스 검색
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, handleSearch]);

  const handleAdd = (stock: Stock) => {
    addStock({
      code: stock.code,
      name: stock.name,
      alerts: {
        upper: null,
        lower: null,
        enabled: false,
      },
    });
    setSearchOpen(false);
  };

  const isAlreadyAdded = (code: string) => {
    return watchlist.some((item) => item.code === code);
  };

  const handleClose = () => {
    setSearchOpen(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-start justify-center pt-20 z-50"
      onClick={handleClose}
    >
      <div
        className="bg-gray-800 rounded-xl w-full max-w-md mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-white">종목 검색</h2>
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

        {/* 검색 입력 */}
        <div className="p-4">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="종목명 또는 종목코드 입력"
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              autoFocus
            />
            {isSearching && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
              </div>
            )}
          </div>
        </div>

        {/* 검색 결과 */}
        <div className="max-h-80 overflow-y-auto">
          {results.length === 0 && query && !isSearching && (
            <div className="p-4 text-center text-gray-500">
              검색 결과가 없습니다
            </div>
          )}

          {results.map((stock) => {
            const added = isAlreadyAdded(stock.code);
            return (
              <button
                key={stock.code}
                onClick={() => !added && handleAdd(stock)}
                disabled={added}
                className={`w-full px-4 py-3 flex items-center justify-between hover:bg-gray-700 transition-colors ${
                  added ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <div className="text-left">
                  <p className="font-semibold text-white">{stock.name}</p>
                  <p className="text-sm text-gray-500">{stock.code}</p>
                </div>
                {added ? (
                  <span className="text-sm text-gray-500">추가됨</span>
                ) : (
                  <svg
                    className="w-5 h-5 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        {/* 하단 안내 */}
        <div className="p-4 border-t border-gray-700">
          <p className="text-xs text-gray-500 text-center">
            종목명 또는 6자리 종목코드로 검색하세요
          </p>
        </div>
      </div>
    </div>
  );
}
