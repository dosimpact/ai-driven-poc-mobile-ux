# React Mobile Bootstrap

React + TypeScript + Vite 시작점 프로젝트입니다.
현재 `1.init` 계획 기반으로 다음 스택이 기본 설정되어 있습니다.

- Tailwind CSS + shadcn/ui + Radix UI
- React Query + Zustand + Axios
- 라이트 테마 전용

## Setup

```bash
cd react-mobile
pnpm install
pnpm lint
pnpm build
pnpm preview --host 127.0.0.1 --port 4173
```

## Light-only theme policy

- 다크 테마 토글/전환 로직은 두지 않습니다.
- `src/index.css` 에서는 라이트 테마 토큰(`:root`)만 정의하며 `.dark` 블록을 사용하지 않습니다.
- 런타임 부트스트랩에서 `document.documentElement.classList.remove('dark')`로 라이트만 유지합니다.

## Stack usage guide

### Tailwind/shadcn

- `tailwind.config.ts`와 `postcss.config.js`를 통해 Tailwind 엔진을 구성합니다.
- 공통 UI는 `src/components/ui` 에 두고, `cn()` 유틸은 `src/lib/utils.ts`에서 제공합니다.

### React Query

- `src/lib/query-client.ts` 에 QueryClient를 정의하고,
- `src/main.tsx`에서 `QueryClientProvider`로 앱 전체를 감쌉니다.

### Zustand

- `src/store/app-store.ts`에 최소 상태 예시(`count`, `note`)가 있습니다.
- `App.tsx`에서 selector 패턴으로 상태를 읽고 갱신합니다.

### Axios

- `src/lib/http.ts`에서 API 클라이언트를 생성하고 응답 인터셉터를 등록합니다.
- `App.tsx` 예시 쿼리는 이 클라이언트로 `/todos/1`을 호출합니다.
