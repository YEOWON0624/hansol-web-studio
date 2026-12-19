# 한솔 웹스튜디오 (HANSOL WEB STUDIO) — 웹 에이전시 공식 브랜드 사이트 & 견적 · 주문 · 관리자 시스템

> **Live Service**: https://hansolwebstudio.kr/

소상공인·전문직·로컬 브랜드를 위한 1:1 맞춤 웹사이트 제작 스튜디오의 공식 홈페이지로, **브랜드 쇼케이스 + 30초 실시간 견적 계산기 + 5단계 사전 기획 질문지 + 주문 접수 + 관리자 대시보드**까지 엔드투엔드로 구현한 실전 웹 프로젝트입니다.

---

## 주요 구현 기능

- **하이엔드 브랜드 UI & 마이크로 인터랙션**
  - Obsidian Black(`#050507`) × Champagne Gold(`#d4af37`) 아틀리에 톤앤매너
  - 한글 어절 단위 줄바꿈(`word-break: keep-all`), Pretendard 타이포그래피, 전 기기 반응형 및 글자 크기 조절 지원
- **30초 실시간 견적기 & 주문 접수 플로우**
  - 업종·페이지 규모·필요 옵션 선택에 따른 실시간 예상 견적 산출
  - 계좌이체 주문 접수, 주문 요약 자동 복사, 접수 알림 자동화 연동 구조
- **5단계 고객 사전 기획 체크리스트 (`checklist.html`) & 업종 특화 페이지 (`football-club.html`, `mini-shop/`)**
  - 비전문가 고객도 쉽게 제작 요구사항을 정리해 제출할 수 있는 인터랙티브 체크리스트
  - 업종별 샘플 및 특화 랜딩페이지 구성
- **전용 관리자 대시보드 (`admin.html`)**
  - Firebase Auth 기반 관리자 인증 후 접수된 문의·주문·체크리스트 조회, 상태 관리 및 운영 설정(입금 계좌 보안 보관 등) 지원
- **보안 · SEO · AEO 설계**
  - 관리자 및 샘플 경로 검색 차단(`X-Robots-Tag: noindex, nofollow`), 보안 헤더 3종(`nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`)
  - `LocalBusiness` · `FAQPage` `JSON-LD` 구조화 데이터, `robots.txt`, `sitemap.xml`, `llms.txt`

---

## 기술 스택

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend / Infra**: Firebase Hosting, Cloud Firestore, Firebase Authentication, Google Apps Script (알림 메일 릴레이)
- **Docs**: `PRD.md` (기획 설계서), `DESIGN.md` (디자인 기준서)

---

## 디렉터리 구조

```text
hansol-web-studio/
├── index.html          # 메인 브랜드 사이트 · 30초 견적기 · 주문 접수
├── checklist.html      # 5단계 고객 사전 기획 질문지
├── football-club.html  # 유소년 축구클럽 특화 안내 페이지
├── admin.html          # 관리자 전용 주문·문의·설정 대시보드
├── hansol-config.js    # 공용 Firebase 및 운영 설정 모듈 (공개용 마스킹 적용)
├── mini-shop/          # 소상공인 미니매장 특화 페이지
├── samples/            # 업종별 제작 샘플 페이지
├── assets/             # 브랜드 비주얼 및 포트폴리오 이미지
├── firebase.json       # Hosting 리다이렉트 및 보안 헤더 설정
├── PRD.md              # 기획 설계 문서
└── DESIGN.md           # 디자인 기준 문서
```

---

## 보안 안내

- 본 공개 저장소는 포트폴리오 열람용으로, 실제 운영 환경의 Firebase API 키 · 메일 릴레이 엔드포인트 · 관리자 이메일 · 사업자번호는 모두 마스킹 처리되어 있습니다.
