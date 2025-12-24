// 광고 페이지 URL (추후 실제 서버 URL로 변경)
export const AD_PAGE_URL = 'https://stockalert.kr/ad';

// 개발 환경에서는 로컬 광고 페이지 사용
export function getAdPageUrl(): string {
  // 실제 광고 페이지가 없으면 빈 페이지 반환
  return AD_PAGE_URL;
}

// 광고 스킵 가능 여부 확인
export function canSkipAd(elapsedSeconds: number, requiredSeconds: number): boolean {
  return elapsedSeconds >= requiredSeconds;
}
