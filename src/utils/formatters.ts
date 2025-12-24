/**
 * 가격을 천 단위 구분자와 함께 포맷팅
 */
export function formatPrice(price: number): string {
  return price.toLocaleString('ko-KR') + '원';
}

/**
 * 변동률을 부호와 함께 포맷팅
 */
export function formatChangeRate(rate: number): string {
  const sign = rate > 0 ? '+' : '';
  return `${sign}${rate.toFixed(2)}%`;
}

/**
 * 변동금액을 부호와 함께 포맷팅
 */
export function formatChange(change: number): string {
  const sign = change > 0 ? '+' : '';
  return `${sign}${change.toLocaleString('ko-KR')}`;
}

/**
 * 거래량을 간략하게 포맷팅 (억, 만 단위)
 */
export function formatVolume(volume: number): string {
  if (volume >= 100000000) {
    return `${(volume / 100000000).toFixed(1)}억`;
  }
  if (volume >= 10000) {
    return `${(volume / 10000).toFixed(1)}만`;
  }
  return volume.toLocaleString('ko-KR');
}

/**
 * 날짜를 한국 형식으로 포맷팅
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

/**
 * 시간을 한국 형식으로 포맷팅
 */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}
