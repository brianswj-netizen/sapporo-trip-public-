# SAPPORO Winter Trip 2027 — GitHub Pages
무료 정적 여행 웹사이트. Netlify 빌드·AI Agent·크레딧과 완전히 분리되어 있습니다.

## 게시 주소 (GitHub Pages 활성화 후)
https://brianswj-netizen.github.io/sapporo-trip-public-/

## 최초 게시 설정
1. https://github.com/brianswj-netizen/sapporo-trip-public-/settings/pages
2. **Build and deployment → Source: Deploy from a branch**
3. **Branch: main / (root) → Save**
4. GitHub의 Pages 표시 상태가 게시 완료가 된 후 위 URL에 접속

## 소스
- `index.html`: 삿포로 여행 메인
- `style.css`: 모바일/PC 레이아웃
- `site.js`: D-day · 링크공유 · 계좌 복사 · 준비물 체크
- `img/`: 기존 여행 사이트에서 복사한 17개 이미지
- `bali/index.html`: 발리 여름 여행 소개 페이지
- `credits.html`: 여행 사진의 원작자/라이선스/출처

## 운영
GitHub `main` 브랜치의 변경사항을 GitHub Pages가 다시 게시합니다.
Netlify 계정과 추가 결제는 필요하지 않습니다.

## 현재 페이지에 반영된 여행 정보
- 2027년 2월 20일~23일 / 6명 확정
- 12월 19일 송년회 + 여행 사전 모임 (겨울 제철미식회, BYOB)
- 숙소: 南10条西6丁目3－1, 숙박비 세금 포함 JPY 222,500
- 공동경비 선입금 총액 300만 원
- Tabelog 맛집 후보 10곳(각 식당 페이지 연결; 음식 사진은 참고용)
- 실내 스포츠, 4일 일정, 발리 2027 안내

### Netlify 버전과 차이
React/TanStack Start 및 Netlify Image CDN/Serverless와 결별하고 정적 HTML+CSS+JavaScript를 사용합니다.
기본 정보·디자인 톤·사진·모바일·공유·복사는 유지하되, 동적 이미지 최적화나 React 애니메이션 같은 부가기능은 간소화되었습니다.
