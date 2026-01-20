# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 설정

- 기본 응답 언어: 한국어
- 코드 주석: 한국어
- 커밋 메시지: 한국어
- 변수명/함수명: 영어 (camelCase, 컴포넌트는 PascalCase)

## 명령어

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버
npm run lint     # ESLint 실행
```

## 기술 스택

- **프레임워크**: Next.js 16 (App Router) + React 19
- **스타일링**: Tailwind CSS v4
- **UI 컴포넌트**: shadcn/ui (new-york style, `components/ui/`)
- **상태 관리**: Zustand (`stores/`)
- **폼**: React Hook Form + Zod (`lib/validations/`)
- **차트**: Recharts
- **테이블**: TanStack Table
- **테마**: next-themes (다크모드)
- **토스트**: Sonner

## 아키텍처

### 레이아웃 구조
`app/layout.tsx`에서 전역 레이아웃 정의:
- `Providers` → ThemeProvider + Toaster 래핑
- `Sidebar` (좌측) + `Header` (상단) + `main` (콘텐츠)
- 모바일에서 Sidebar는 Sheet로 변환

### 컴포넌트 구조
```
components/
├── ui/           # shadcn/ui 컴포넌트 (npx shadcn@latest add로 추가)
├── layout/       # Header, Sidebar, ThemeToggle
├── shared/       # 재사용 컴포넌트 (PageHeader, StatCard)
└── providers.tsx # 전역 프로바이더
```

### 상태 관리
- `stores/use-sidebar-store.ts`: Zustand로 사이드바 open/close 상태 관리
- `hooks/use-media-query.ts`: 반응형 미디어 쿼리 훅

### 네비게이션
- `constants/navigation.ts`에 메뉴 정의
- 새 페이지 추가 시 이 파일에 항목 추가 필요

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add [component-name]
```

설정은 `components.json`에 정의됨. 컴포넌트는 `components/ui/`에 생성됨.

## 폼 유효성 검사

Zod 스키마는 `lib/validations/`에 정의. 예시:
```typescript
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/lib/validations/auth"

const form = useForm({
  resolver: zodResolver(loginSchema),
})
```
