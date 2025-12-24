import { useStore } from '../stores/useStore';
import { REFRESH_INTERVAL_OPTIONS, APP_INFO } from '../utils/constants';

export function Settings() {
  const { settings, updateSettings, setSettingsOpen } = useStore();

  const handleClose = () => {
    setSettingsOpen(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleClose}
    >
      <div
        className="bg-gray-800 rounded-xl w-full max-w-md mx-4 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700 sticky top-0 bg-gray-800">
          <h2 className="text-lg font-semibold text-white">설정</h2>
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

        {/* 설정 항목 */}
        <div className="p-4 space-y-6">
          {/* 새로고침 간격 */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              시세 갱신 간격
            </label>
            <select
              value={settings.refreshInterval}
              onChange={(e) =>
                updateSettings({ refreshInterval: Number(e.target.value) })
              }
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              {REFRESH_INTERVAL_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* 소리 알림 */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">소리 알림</p>
              <p className="text-sm text-gray-500">
                목표가 도달 시 알림음 재생
              </p>
            </div>
            <button
              onClick={() => updateSettings({ soundAlert: !settings.soundAlert })}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.soundAlert ? 'bg-blue-600' : 'bg-gray-600'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.soundAlert ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* 트레이로 최소화 */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">트레이로 최소화</p>
              <p className="text-sm text-gray-500">
                닫기 버튼 클릭 시 트레이로 이동
              </p>
            </div>
            <button
              onClick={() =>
                updateSettings({ minimizeToTray: !settings.minimizeToTray })
              }
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.minimizeToTray ? 'bg-blue-600' : 'bg-gray-600'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.minimizeToTray ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* 시작 시 자동 실행 */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">Windows 시작 시 실행</p>
              <p className="text-sm text-gray-500">
                컴퓨터 시작 시 자동으로 실행
              </p>
            </div>
            <button
              onClick={() => updateSettings({ autoStart: !settings.autoStart })}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.autoStart ? 'bg-blue-600' : 'bg-gray-600'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.autoStart ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* 테마 */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              테마
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => updateSettings({ theme: 'dark' })}
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  settings.theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}
              >
                다크
              </button>
              <button
                onClick={() => updateSettings({ theme: 'light' })}
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  settings.theme === 'light'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}
              >
                라이트
              </button>
            </div>
          </div>
        </div>

        {/* 앱 정보 */}
        <div className="p-4 border-t border-gray-700">
          <div className="text-center text-gray-500">
            <p className="font-semibold">{APP_INFO.name}</p>
            <p className="text-sm">버전 {APP_INFO.version}</p>
            <p className="text-xs mt-2">
              본 서비스는 투자 참고용이며, 투자에 대한 책임은 사용자 본인에게
              있습니다.
            </p>
          </div>
        </div>

        {/* 닫기 버튼 */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleClose}
            className="w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
