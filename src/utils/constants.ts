// API 관련 상수
export const NAVER_API_BASE = 'https://m.stock.naver.com/api';

// 기본 새로고침 간격 (ms)
export const DEFAULT_REFRESH_INTERVAL = 5000;

// 새로고침 간격 옵션 (ms)
export const REFRESH_INTERVAL_OPTIONS = [
  { label: '3초', value: 3000 },
  { label: '5초', value: 5000 },
  { label: '10초', value: 10000 },
  { label: '30초', value: 30000 },
  { label: '1분', value: 60000 },
];

// 광고 카운트다운 시간 (초)
export const AD_COUNTDOWN_SECONDS = 5;

// 앱 정보
export const APP_INFO = {
  name: 'Stock Alert',
  version: '1.0.0',
  description: '실시간 주식 알림 프로그램',
};

// 기본 관심 종목 (처음 사용 시)
export const DEFAULT_WATCHLIST = [
  { code: '005930', name: '삼성전자' },
  { code: '000660', name: 'SK하이닉스' },
  { code: '035720', name: '카카오' },
];
