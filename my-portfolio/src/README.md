# 🌱 JiSu Hong Portfolio

> 문제를 정의하고, 현장에서 검증하는 스마트팜 전공자의 포트폴리오 블로그

학교 대외활동·공모전, 2학년 전공 실험, 동아리/리더십 활동을 한곳에 정리한 개인 포트폴리오 웹사이트입니다. React(Vite)로 만들고 Supabase에 데이터를 저장하며 Vercel로 배포했습니다.

🔗 **배포 주소**: (여기에 Vercel 배포 URL 붙여넣기)

---

## 📌 소개

- **이름**: 홍지수 (JiSu Hong)
- **전공**: 제주대학교 스마트팜학부 식물자원환경전공
- **관심 분야**: 스마트팜 시스템, 지속 가능한 농업, 기후변화 대응, 문제 정의 기반 프로젝트 설계
- **연락처**: 20elli20@naver.com
- **Instagram**: https://instagram.com/sun_nyjisoo

---

## 🗂 콘텐츠 카테고리

| 카테고리 | 설명 |
|----------|------|
| **대외활동/공모전** | Co-PBL, 해커톤, 비교과 프로그램 등 |
| **전공 실험** | 스마트팜 딸기 재배, 생태 매핑 등 2학년 전공 실습 |
| **동아리/리더십** | 모여봐요 농부의 숲(기획부장), 멋쟁이사자처럼(운영지원팀), 혼디코딩(팀장) 등 |

---

## 🛠 기술 스택

- **Frontend**: React (Vite)
- **Database / Backend**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Language**: JavaScript

---

## 🚀 실행 방법 (로컬에서 직접 돌려보기)

### 1. 프로젝트 내려받기

```bash
git clone https://github.com/사용자명/저장소명.git
cd 저장소명
```

### 2. 패키지 설치

```bash
npm install
```

### 3. 환경 변수 설정

프로젝트 최상단(루트)에 `.env.local` 파일을 만들고 아래 내용을 채웁니다.
(값은 Supabase 대시보드 → Project Settings → API 에서 확인)

```
VITE_SUPABASE_URL=본인의_Supabase_Project_URL
VITE_SUPABASE_ANON_KEY=본인의_Supabase_Anon_Key
```

> ⚠️ `.env.local` 파일은 절대 GitHub에 올리지 마세요. (`.gitignore`에 포함되어 있습니다.)

### 4. 개발 서버 실행

```bash
npm run dev
```

터미널에 뜨는 주소(예: `http://localhost:5173`)로 접속하면 됩니다.

---

## 🗄 데이터베이스 구조 (Supabase `posts` 테이블)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | INT8 | 고유 번호 (PK) |
| title | TEXT | 활동/프로젝트 제목 (필수) |
| content | TEXT | 상세 내용 (필수) |
| category | TEXT | activity / experiment / club |
| role | TEXT | 맡은 역할 |
| period | TEXT | 활동 기간 |
| outcome | TEXT | 결과/수상 |
| tags | TEXT[] | 키워드 태그 배열 |
| thumbnail_url | TEXT | 대표 이미지 URL (선택) |
| created_at | TIMESTAMPTZ | 생성일시 |

---

## 📂 폴더 구조

```
my-blog/
├── public/
├── src/
│   ├── components/      # Header, FilterBar, PostCard 등
│   ├── supabaseClient.js  # Supabase 연결 설정
│   ├── App.jsx          # 메인 화면
│   └── main.jsx
├── .env.local           # 환경 변수 (GitHub 업로드 금지)
├── .env.example         # 필요한 환경 변수 안내용
├── .gitignore
└── package.json
```

---

## 📝 주요 활동 (Highlights)

- 🏆 2025 Co-PBL @ 경주 — 국립한국해양대학교 총장상 (1위)
- 🏆 2025 제주 런케이션 해커톤 — 제주대학교 총장상 (1위)
- 제주대 학습공동체 혼디코딩 — 팀장
- 비교과 DIY 팥엉금앙금 (지속 가능한 농업) — 사업비 설계 팀장
- 멋쟁이사자처럼 제주대 14기 — 운영지원팀
- 모여봐요 농부의 숲 — 기획부장

---

## ⚙️ 배포 (Vercel)

1. GitHub에 코드 push
2. Vercel에서 GitHub 계정으로 로그인 후 저장소 Import
3. 환경 변수(`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) 입력
4. Deploy 클릭

---

## 📄 라이선스

개인 포트폴리오용 프로젝트입니다.
