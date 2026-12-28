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

## 설계 설명

### 1. 라우팅 → 렌더링 흐름

`main.tsx`에서 `BrowserRouter`와 `NotificationProvider`가 앱을 감싸고, `App.tsx`의 `<Routes>`가 주소와 페이지를 연결합니다. 모든 페이지는 `Layout`(헤더/네비게이션)의 `<Outlet />` 자리에 렌더링되므로, 주소가 바뀌어도 헤더는 유지되고 본문만 교체됩니다.

| 경로 | 페이지 | 역할 | 사용하는 훅 |
|---|---|---|---|
| `/` | HomePage | 서비스 소개 | - |
| `/reviews` | ReviewListPage | 목록 + 원산지 필터 + 평균 별점 | `useReviews` |
| `/reviews/:id` | ReviewDetailPage | 상세 조회, 삭제 | `useReviewDetail`, `useReviewMutations` |
| `/reviews/new` | ReviewNewPage | 등록 | `useReviewMutations` |
| `/reviews/:id/edit` | ReviewEditPage | 수정 | `useReviewDetail`, `useReviewMutations` |
| `*` | NotFoundPage | 잘못된 주소 안내 | - |

**경로 변경이 화면 전환으로 이어지는 과정 (예: 목록에서 카드를 눌러 상세로 이동)**

```
카드(Link) 클릭
 → 브라우저 주소가 /reviews/3 으로 바뀜 (페이지 전체 새로고침 없음)
 → <Routes>가 /reviews/:id 와 일치하는 라우트를 찾음
 → <Layout>의 <Outlet /> 자리에 ReviewDetailPage가 렌더링됨
 → useParams()로 id("3")를 읽어 useReviewDetail("3") 호출
 → useEffect가 실행되어 Supabase에 요청, 응답 전까지 <Loading /> 표시
 → 응답이 오면 review state가 채워지고 상세 화면으로 다시 렌더링됨
```

어떤 라우트와도 맞지 않는 주소는 `path="*"` 라우트가 받아 `NotFoundPage`를 보여 줍니다. 이 페이지도 `Layout` 안에 있어서 헤더가 유지됩니다.

### 2. props와 state의 차이

| 구분 | props | state |
|---|---|---|
| 소유자 | 부모 컴포넌트 | 해당 컴포넌트(또는 그 컴포넌트가 쓰는 훅) |
| 변경 | 읽기 전용. 부모가 값을 바꿔야 함 | `setState`로 직접 변경 |
| 바뀌면 | 부모가 다시 렌더링되며 자식에게 새 값이 전달됨 | 그 컴포넌트가 다시 렌더링됨 |
| 이 프로젝트의 예 | `ReviewCard`의 `review`, `Button`의 `variant`/`disabled`, `Input`의 `value`/`error` | `ReviewForm`의 `values`/`errors`, `ReviewListPage`의 `origin`, 조회 훅의 `loading`/`error` |

**상태를 둔 위치와 이유**

| 상태 | 위치 | 이유 |
|---|---|---|
| 선택된 원산지(`origin`) | `ReviewListPage` | 필터 버튼(`OriginFilter`)과 목록 조회(`useReviews`)가 함께 필요로 하는 값이라 둘의 공통 부모에 둠 (상태 끌어올리기) |
| 폼 입력값/에러 | `ReviewForm` | 제출 전까지는 폼 내부에서만 쓰는 값 |
| 목록/상세 데이터, `loading`, `error` | 각 조회 훅 | 요청 로직과 결과 상태를 한 곳에 묶기 위해 |
| `submitting`, 저장 실패 | `useReviewMutations` | 등록/수정/삭제가 같은 규칙을 공유 |
| 알림 메시지 | `NotificationProvider` | 페이지 이동 후에도 유지되어야 하는 앱 전역 값 |

**데이터 흐름 방향**: 데이터는 `ReviewListPage → ReviewList → ReviewCard → RatingStars`처럼 props로 **위에서 아래로** 흐르고, 사용자 입력은 `OriginFilter`의 `onChange`, `ReviewForm`의 `onSubmit` 같은 **콜백으로 위로** 올라갑니다.

### 3. 훅의 책임

| 훅 | 책임 | 반환 |
|---|---|---|
| `useReviews(origin?)` | 목록 조회, 원산지 조건 반영 | `reviews`, `loading`, `error`, `refetch` |
| `useReviewDetail(id)` | 주소의 id 검증과 단건 조회 | `review`, `loading`, `error`, `refetch` |
| `useReviewMutations()` | 등록/수정/삭제 요청 | `create`, `update`, `remove`, `submitting`, `error` |
| `useNotification()` | 알림 Context 접근 | `notify` |

요청 로직을 훅으로 분리한 이유는 같은 조회 로직(`useReviewDetail`)을 상세와 수정 페이지가 **재사용**하고, 페이지는 "무엇을 보여줄지"에만 집중하게 하기 위해서입니다.

### 4. 컴포넌트 분할 기준

| 기준 | 적용 |
|---|---|
| 역할 | `pages/`는 데이터 연결과 이동, `components/`는 화면 표시 |
| 재사용 | `Loading`/`ErrorState`/`EmptyState`는 모든 화면 공유, `ReviewForm`은 등록/수정 공유, `RatingStars`는 카드·상세·폼에서 사용 |
| 단일 책임 | `ReviewList`는 반복, `ReviewCard`는 한 건 표시, `RatingStars`는 숫자를 별로 변환 |

### 5. 로딩/에러/빈 상태 규칙

| 상태 | 컴포넌트 | 기본 문구 | 재시도 |
|---|---|---|---|
| 로딩 | `Loading` | 불러오는 중... | - |
| 실패 | `ErrorState` | 요청에 실패했습니다. 다시 시도하세요. | "다시 시도" 버튼(`refetch`) |
| 빈 상태 | `EmptyState` | 표시할 데이터가 없습니다. (필터 중에는 "○○ 원산지의 리뷰가 없습니다.") | - |

| 페이지 | 사용하는 상태 컴포넌트 |
|---|---|
| ReviewListPage | `Loading`, `ErrorState`, `EmptyState` |
| ReviewDetailPage | `Loading`, `ErrorState` (존재하지 않는 id 포함) |
| ReviewEditPage | `Loading`, `ErrorState` |

모든 페이지가 **로딩 → 에러 → 빈 상태 → 데이터** 순서로 같은 분기를 사용합니다.

### 6. 폼 검증과 성공 후 흐름

| 필드 | 규칙 | 에러 메시지 |
|---|---|---|
| 커피명 | 공백 제외 1자 이상 | 커피명을 입력하세요. |
| 원산지 | 목록에서 선택 | 원산지를 선택하세요. |
| 별점 | 1~5 선택 | 별점을 선택하세요. |
| 후기 | 공백 제외 1자 이상 | 후기를 입력하세요. |

- 제출 시 전체 필드를 검증하고, 오류는 **각 입력창 아래**에 표시합니다. 오류가 있으면 요청을 보내지 않습니다.
- 해당 필드를 다시 입력하면 그 필드의 오류가 즉시 사라집니다.
- 제출 중에는 버튼이 비활성화되고 "저장 중..."으로 바뀌며, 서버 요청이 실패하면 폼 상단에 실패 메시지를 표시합니다.

| 동작 | 성공 후 |
|---|---|
| 등록 | 알림 표시 → 새 리뷰의 상세(`/reviews/:id`)로 이동 |
| 수정 | 알림 표시 → 해당 리뷰의 상세로 이동 |
| 삭제 | 확인창 → 알림 표시 → 목록(`/reviews`)으로 이동 (목록이 새로 마운트되며 재조회) |

### 7. 상태 변화가 렌더링으로 이어지는 지점

| 지점 | 상태 | 렌더링 변화 |
|---|---|---|
| 원산지 필터 클릭 | `origin` → `useReviews` 재조회 | 로딩 후 목록 교체 |
| 입력/별점 선택 | `values`, `errors` | 입력창 값, 별 모양, 오류 메시지 갱신/제거 |
| 제출 | `submitting`, 알림 `toast` | 버튼 비활성화와 문구 변경, 성공 시 알림 표시 |

### 8. `useEffect`가 실행되는 시점

`useEffect`는 렌더링이 화면에 반영된 **뒤에** 실행됩니다. 컴포넌트가 처음 나타날 때(마운트) 한 번 실행되고, 이후에는 의존성(`useReviews`는 `[origin, reloadKey]`, `useReviewDetail`은 `[id, reloadKey]`)이 바뀔 때만 다시 실행됩니다. 다시 실행되기 전에 클린업(`ignore = true`)이 먼저 호출되어, 이전 요청의 늦은 응답이 화면을 덮어쓰지 않게 합니다. 등록/수정/삭제처럼 사용자의 행동으로 일어나는 작업은 `useEffect`가 아니라 이벤트 핸들러에서 실행합니다.

## Supabase 선택 이유와 연동 과정의 어려움

**선택 이유**
- 데이터가 커피명/원산지/별점/후기라는 **정해진 컬럼의 표 형태**라서 관계형(PostgreSQL) 테이블이 자연스럽다고 판단했습니다.
- 테이블과 정책을 `supabase/schema.sql` 파일로 남겨 **같은 DB를 재현**할 수 있습니다.
- 서버를 직접 만들지 않고 `supabase-js`의 `select`/`insert`/`update`/`delete`/`eq`로 CRUD와 필터를 구현할 수 있고 무료 플랜으로 충분합니다.

**연동하며 겪은 문제**

| 문제 | 원인 | 해결 |
|---|---|---|
| 환경변수가 코드에서 읽히지 않음 / 배포 후 데이터가 안 나옴 | Vite는 `VITE_` 접두사 변수만 노출하고, 빌드 시점에 값이 코드에 주입됨 | 변수명을 `VITE_...`로 지정, Vercel에 같은 이름으로 등록 후 **재배포** |
| `.env`가 GitHub에 올라갈 위험 | Vite 기본 `.gitignore`에는 `.env`가 없음 | `.env`, `.env.*`를 추가하고 `.env.example`만 커밋 |
| 데이터가 있는데 빈 배열이 반환됨 | RLS가 켜져 있는데 정책이 없으면 에러 없이 0건 반환 | 학습용 허용 정책 추가 |
| 수정/삭제가 실제로 안 됐는데 성공으로 처리됨 | 조건에 맞는 행이 0개여도 에러가 나지 않음 | `.select()`로 변경된 행을 돌려받아 비어 있으면 실패 처리 |
| 응답 데이터 타입이 맞지 않음 | 조회 결과가 앱의 `Review` 타입으로 추론되지 않음 | `as Review[]`로 타입 지정 |

## 보너스 과제

| 과제 | 적용 내용 |
|---|---|
| 전역 상태 | `NotificationContext`로 성공 알림을 앱 전체에서 사용. Provider를 `<Routes>` 바깥(최상위)에 두어 페이지 이동 후에도 알림이 유지됨 |
| 성능 최적화 | `useMemo`(평균 별점 계산), `React.memo`(`ReviewCard`), `useCallback`/`useMemo`(Context `value` 고정) |
| 인증 | 적용하지 않음 |

## 참고

데이터베이스는 Supabase 무료 플랜이라, 시연이 끝난 뒤에는 프로젝트가 일시중지되어 데이터가 조회되지 않을 수 있습니다.

## 배포 화면 (실행 증거)

배포 URL(https://codyssey-coffee-reviews.vercel.app/)에서 직접 실행한 CRUD 결과입니다.

| 단계 | 화면 |
|---|---|
| 목록 조회 | ![목록](docs/screenshots/01-list.png) |
| 상세 조회 | ![상세](docs/screenshots/02-detail.png) |
| 등록: 입력 검증 | ![등록 검증](docs/screenshots/03-create-validation.png) |
| 등록: 성공 | ![등록 성공](docs/screenshots/04-create-success.png) |
| 수정: 기존 값 불러오기 | ![수정 폼](docs/screenshots/05-update-form.png) |
| 수정: 성공 | ![수정 성공](docs/screenshots/06-update-success.png) |
| 삭제: 확인창 | ![삭제 확인](docs/screenshots/07-delete-confirm.png) |
| 삭제: 성공 | ![삭제 성공](docs/screenshots/08-delete-success.png) |
| 필터 조회 | ![필터 조회](docs/screenshots/09-filter.png) |
| 빈 목록 조회 | ![빈 목록 조회](docs/screenshots/10-states.png) |
| Vercel 화면 | ![vervel](docs/screenshots/11-vercel.png) |