# 링크나무

내 모든 링크를 한 페이지에 모아 하나의 URL로 공유하는 Link in Bio 서비스.

## 명령어
- `npm run dev`: 개발 서버 실행 (http://localhost:3000)
- `npm run build`: 프로덕션 빌드 (커밋 전 반드시 통과해야 함)
- `npm run lint`: ESLint 검사
- `npx tsc --noEmit`: 타입 검사
- 테스트 명령어: (테스트 도구를 도입하면 여기에 추가)

## 기술 스택
- Next.js 16 (App Router), TypeScript
- Tailwind CSS
- MongoDB Atlas (링크별 클릭 수 저장)
- Vercel 배포

## 폴더 역할
- `src/app/`: 라우트와 페이지, API 라우트 (`src/app/api/`)
- `src/components/`: 재사용 UI 컴포넌트 (프로필, 링크 카드 등)
- `src/lib/`: DB 연결, 링크 데이터, 클릭 수 로직

## 아키텍처 원칙
- 기본은 서버 컴포넌트, 클릭 처리처럼 상호작용이 필요한 곳만 `"use client"`
- DB 접근은 `src/lib/`와 API 라우트에서만 하고, 컴포넌트에서 직접 호출하지 않음
- 클릭 수 기록은 서버(API 라우트)에서만 증가시킴

## 코드 규칙
- 모든 파일은 TypeScript로 작성, `any` 사용 금지
- 컴포넌트 파일은 `src/components/`에 두고 파일명은 PascalCase
- 스타일은 Tailwind 유틸리티 클래스만 사용 (별도 CSS 파일 추가 금지)
- 모바일 우선: 기본 클래스는 모바일 기준으로 쓰고, `sm:`/`md:`로 넓은 화면을 확장
- 터치 대상(링크 카드, 버튼)은 높이 44px 이상

## 수정 금지 / 제약
- `.env.local`은 읽거나 수정하지 않고 절대 커밋하지 않음 (`MONGODB_URI` 등 비밀 값 포함)
- `package-lock.json`은 직접 편집하지 않음 (`npm install`로만 갱신)
- `.next/`, `node_modules/`는 건드리지 않음
- 승인 없이 의존성을 추가하거나 삭제하지 않음
