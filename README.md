# 고나은 이력서

포트폴리오(https://naeun13.vercel.app)와 같은 디자인의 웹 이력서예요.
포트폴리오 레포의 `style.css`를 `portfolio.css`로 그대로 가져와서 헤더·히어로(the better 커버 아트)·About 레이아웃·푸터가 똑같이 보여요. 이력서에만 필요한 부분은 `resume.css`에 따로 있어요.

## 내용 수정
- `resume.mjs`: 이력서 내용 전부 (경력, 프로젝트, 학력, AI 활용 경험, 스킬, 이메일)
- `resume.css`: 이력서 전용 스타일, 인쇄(PDF 저장) 스타일
- `build.mjs`: 페이지 구조
- 경력 기간(예: 4년 9개월)은 빌드할 때 자동으로 계산돼요. Vercel은 배포할 때마다 다시 계산해요.

## 실행
Node.js 20 이상, 설치할 라이브러리 없음.
```
npm run build   # dist/ 생성
npm test        # 빌드 + 깨진 경로 점검
npm run dev     # http://127.0.0.1:4173
```

## Vercel 배포
1. Vercel → Add New → Project → 이 레포(`resume`) Import
2. 설정은 `vercel.json`에 들어 있어서 그대로 Deploy 누르면 돼요
   - Framework: Other · Build: `npm run build` · Output: `dist` · 환경 변수 없음
3. 원하는 주소가 있으면 Settings → Domains에서 바꿔요 (예: `naeun13-resume.vercel.app`)

CLI로 할 때: `npx vercel` → `npx vercel --prod`

## PDF 저장
상단의 **PDF 저장** 버튼(또는 브라우저 인쇄)을 누르면 밝은 배경의 A4 2페이지 이력서로 저장돼요.

## 폰트
Pretendard v1.3.9, SIL Open Font License 1.1 (`assets/Pretendard-LICENSE.txt`)
