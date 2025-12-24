import { useState, useEffect } from 'react';
import { useStore } from '../stores/useStore';
import { AD_COUNTDOWN_SECONDS } from '../utils/constants';

export function AdScreen() {
  const { setAdComplete } = useStore();
  const [countdown, setCountdown] = useState(AD_COUNTDOWN_SECONDS);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanSkip(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSkip = () => {
    if (canSkip) {
      setAdComplete(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* 광고 콘텐츠 영역 */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Stock Alert</h1>
            <p className="text-gray-400">실시간 주식 알림 프로그램</p>
          </div>

          {/* 오늘의 시장 브리핑 (데모) */}
          <div className="space-y-4 mb-8">
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-300 mb-2">
                오늘의 시장
              </h3>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">KOSPI</span>
                <span className="text-red-400">2,456.78 (+0.85%)</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-gray-400">KOSDAQ</span>
                <span className="text-blue-400">742.15 (-0.32%)</span>
              </div>
            </div>

            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-300 mb-2">
                강세 업종 TOP 3
              </h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">1. 반도체</span>
                  <span className="text-red-400">+2.8%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">2. 2차전지</span>
                  <span className="text-red-400">+1.9%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">3. 자동차</span>
                  <span className="text-red-400">+1.2%</span>
                </div>
              </div>
            </div>

            {/* 광고 영역 (데모) */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-4 text-center">
              <p className="text-white font-semibold">키움증권 수수료 0.015%</p>
              <p className="text-blue-200 text-sm">지금 계좌 개설하고 혜택 받기</p>
            </div>
          </div>

          {/* 면책 조항 */}
          <p className="text-xs text-gray-500 text-center mb-4">
            본 서비스는 투자 참고용이며, 투자에 대한 책임은 사용자 본인에게 있습니다.
          </p>
        </div>
      </div>

      {/* 하단 버튼 */}
      <div className="p-6 bg-gray-800 border-t border-gray-700">
        <button
          onClick={handleSkip}
          disabled={!canSkip}
          className={`w-full py-3 rounded-lg font-semibold text-lg transition-all ${
            canSkip
              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          {canSkip ? '앱 시작하기' : `${countdown}초 후 시작 가능`}
        </button>
      </div>
    </div>
  );
}
