import { useEffect } from 'react';
import { useStore } from './stores/useStore';
import { AdScreen } from './components/AdScreen';
import { StockList } from './components/StockList';
import { StockSearch } from './components/StockSearch';
import { AlertSettings } from './components/AlertSettings';
import { Settings } from './components/Settings';
import { Header } from './components/Header';
import { useStockPolling } from './hooks/useStockPolling';
import { useAlertCheck } from './hooks/useAlertCheck';

function App() {
  const {
    isAdComplete,
    isLoading,
    initialize,
    isSearchOpen,
    selectedStock,
    isSettingsOpen,
  } = useStore();

  // 앱 초기화
  useEffect(() => {
    initialize();
  }, [initialize]);

  // 실시간 시세 폴링
  useStockPolling();

  // 알림 체크
  useAlertCheck();

  // 로딩 중
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">로딩 중...</p>
        </div>
      </div>
    );
  }

  // 광고 화면
  if (!isAdComplete) {
    return <AdScreen />;
  }

  // 메인 화면
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Header />
      <main className="flex-1 overflow-auto">
        <StockList />
      </main>

      {/* 종목 검색 모달 */}
      {isSearchOpen && <StockSearch />}

      {/* 알림 설정 모달 */}
      {selectedStock && <AlertSettings />}

      {/* 설정 모달 */}
      {isSettingsOpen && <Settings />}
    </div>
  );
}

export default App;
