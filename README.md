# ✨ Dr.Elephant의 Todo List

React + TypeScript + Vite로 만든 현대적인 Todo 애플리케이션입니다.

## 🚀 기능

- ✅ 할 일 추가, 수정, 삭제
- 🎯 우선순위 설정 (낮음, 보통, 높음)
- 📅 마감일 설정
- 🏷️ 태그 기능
- 📝 상세 설명 추가
- 💾 MongoDB 클라우드 저장
- 🎨 현대적이고 반응형 UI

## 📦 설치

```bash
npm install
```

## ⚙️ 환경 설정

1. `.env.example` 파일을 참고하여 `.env` 파일을 생성합니다:

```bash
# .env 파일
VITE_API_URL=https://vibe-todo-backend4885-3529b51d0ffe.herokuapp.com
```

### 환경별 설정

**프로덕션 (Heroku 백엔드):**
```env
VITE_API_URL=https://vibe-todo-backend4885-3529b51d0ffe.herokuapp.com
```

**로컬 개발:**
```env
VITE_API_URL=http://localhost:5000
```

## 🎯 실행

### 개발 서버 시작
```bash
npm run dev
```
브라우저에서 `http://localhost:5173` 접속

### 프로덕션 빌드
```bash
npm run build
```

### 프로덕션 미리보기
```bash
npm run preview
```

### 코드 린트
```bash
npm run lint
```

## 🏗️ 프로젝트 구조

```
src/
├── components/          # React 컴포넌트
│   ├── TodoForm.tsx    # 할 일 입력 폼
│   ├── TodoForm.css    
│   ├── TodoItem.tsx    # 할 일 항목
│   └── TodoItem.css    
├── services/           # API 서비스
│   └── api.ts          # 백엔드 API 통신
├── types/              # TypeScript 타입 정의
│   └── todo.ts         
├── App.tsx             # 메인 애플리케이션
├── App.css             
├── main.tsx            # 진입점
└── index.css           # 전역 스타일
```

## 🔧 기술 스택

- **React 19** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite** - 빌드 도구
- **MongoDB Atlas** - 클라우드 데이터베이스
- **Heroku** - 백엔드 배포

## 📝 API 엔드포인트

백엔드 API: `https://vibe-todo-backend4885-3529b51d0ffe.herokuapp.com`

- `GET /todos` - 모든 할 일 조회
- `GET /todos/:id` - 특정 할 일 조회
- `POST /todos` - 할 일 생성
- `DELETE /todos/:id` - 할 일 삭제

## 🎨 주요 기능

### 할 일 추가
- 간단 모드: 제목만 입력
- 상세 모드: 설명, 우선순위, 마감일, 태그 입력

### 할 일 수정
- 인라인 편집으로 빠른 수정
- 제목과 설명 수정 가능

### 할 일 삭제
- 삭제 전 확인 메시지
- 즉시 UI 반영

## 🌐 백엔드

백엔드 레포지토리는 별도로 관리됩니다.
- 백엔드 URL: `https://vibe-todo-backend4885-3529b51d0ffe.herokuapp.com`
- 로컬 개발시: `http://localhost:5000`

## 📄 라이선스

MIT License
