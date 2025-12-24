import { useStore } from '../stores/useStore';
import { StockItem } from './StockItem';

export function StockList() {
  const { watchlist, setSearchOpen } = useStore();

  if (watchlist.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-gray-300 mb-2">
          관심 종목이 없습니다
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          + 버튼을 눌러 관심 종목을 추가하세요
        </p>
        <button
          onClick={() => setSearchOpen(true)}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
        >
          종목 추가하기
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2">
      {watchlist.map((item) => (
        <StockItem key={item.code} stock={item} />
      ))}
    </div>
  );
}
