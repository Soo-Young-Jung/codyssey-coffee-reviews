# ☕ 커피 리뷰

마셔 본 커피를 원산지별로 기록하고 관리하는 React SPA입니다.
React 컴포넌트·상태·이벤트·비동기 렌더링 흐름을 학습하기 위해 만들었습니다.

- 배포 URL: https://codyssey-coffee-reviews.vercel.app/
- GitHub: https://github.com/Soo-Young-Jung/codyssey-coffee-reviews

## 기술 스택

- React 18 이상, TypeScript, Vite
- React Router (라우팅)
- Supabase (데이터베이스)
- Vercel (배포)

## 주요 기능

- 리뷰 목록 조회, 상세 조회
- 리뷰 등록, 수정, 삭제 (Supabase 원격 데이터 기준)
- 원산지별 필터
- 폼 입력 검증, 제출 중 상태, 요청 실패 안내
- 로딩 / 에러 / 빈 상태의 공통 컴포넌트 처리
- 등록/수정/삭제 성공 시 알림(Toast) 표시
- 목록의 리뷰 개수와 평균 별점 표시

## 라우트

| 경로 | 화면 |
|---|---|
| `/` | 홈 |
| `/reviews` | 리뷰 목록 + 원산지 필터 |
| `/reviews/:id` | 리뷰 상세 |
| `/reviews/new` | 리뷰 등록 |
| `/reviews/:id/edit` | 리뷰 수정 |
| `*` | Not Found |

## 폴더 구조

```
src/
├─ pages/        라우트 단위 화면
├─ components/   재사용 UI 컴포넌트 (Layout, Button, Input, Select, RatingStars,
│                ReviewCard, ReviewList, ReviewForm, ReviewStats, OriginFilter,
│                Toast, Loading, ErrorState, EmptyState)
├─ context/      NotificationContext, NotificationProvider (전역 알림)
├─ hooks/        useReviews, useReviewDetail, useReviewMutations, useNotification
├─ lib/          Supabase 클라이언트, 상수
├─ types/        타입 정의
├─ App.tsx       라우트 정의
└─ main.tsx
```

## 실행 방법

1. 저장소를 내려받고 패키지를 설치합니다.

```bash
git clone https://github.com/Soo-Young-Jung/codyssey-coffee-reviews.git
cd codyssey-coffee-reviews
npm install
```

2. Supabase 프로젝트를 만들고 `supabase/schema.sql`을 SQL Editor에서 실행합니다.

3. 환경변수 파일을 만들고 값을 채웁니다.

```bash
cp .env.example .env.local
```

4. 개발 서버를 실행합니다.

```bash
npm run dev
```

빌드와 미리보기는 `npm run build`, `npm run preview`로 실행합니다.

## 환경변수

| 변수 | 설명 |
|---|---|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon public 키 |

배포 시에는 Vercel의 Environment Variables에 같은 이름으로 등록해야 합니다.

## 설계 메모

- **상태 위치**: 입력값은 `ReviewForm`, 목록·상세 데이터와 로딩/에러 상태는 커스텀 훅, 필터 선택값은 `ReviewListPage`가 가집니다.
- **데이터 흐름**: 필터 클릭 → `origin` state 변경 → `useReviews`의 `useEffect` 의존성 변경 → 재조회 → 목록 렌더링.
- **폼 재사용**: `ReviewForm`을 등록/수정 화면이 `initialValues` 유무로 공유합니다.

## 보너스 과제

| 과제 | 적용 내용 |
|---|---|
| 전역 상태 | `NotificationContext`로 성공 알림을 앱 전체에서 사용. Provider를 라우터 바깥에 두어 페이지 이동 후에도 알림이 유지됨 |
| 성능 최적화 | `useMemo`(평균 별점 계산), `React.memo`(`ReviewCard`), `useCallback`/`useMemo`(Context `value` 고정) |
| 인증 | 적용하지 않음 |

## 참고

데이터베이스는 Supabase 무료 플랜이라, 시연이 끝난 뒤에는 프로젝트가 일시중지되어 데이터가 조회되지 않을 수 있습니다.