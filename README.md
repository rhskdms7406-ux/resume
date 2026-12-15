# 고나은 이력서

주소: https://rhskdms7406-ux.github.io/resume/

`이력서_the_better_261215.pdf`의 내용과 레이아웃을 그대로 옮기고, 색과 글자만 포트폴리오(https://naeun13.vercel.app)에 맞췄어요.
- 색: 배경 #0f0f0f, 글자 #f4f1f4, 보조 글자 #a1a1a6, 라벨 60% 흰색, 구분선 #302b31, 강조(재직 중, 링크) #e4a2e8
- 글자: Pretendard, 자간 -0.025em, 본문 17px / 줄간격 1.95 등 포트폴리오 값
- 그래픽 요소(히어로 아트, 썸네일, 애니메이션)는 넣지 않았어요

## 내용 수정
- `resume.mjs`: 이력서 내용 전부 (소개, 업무 경험, 프로젝트, 포트폴리오, 전문 분야, 학력, 자격증)
- `resume.css`: 색, 글자, 레이아웃, 모바일, 인쇄(PDF 저장)
- `build.mjs`: 페이지 구조
- `assets/profile.jpg`: 프로필 사진

## 실행
Node.js 20 이상, 설치할 라이브러리 없음.
```
npm run build   # dist/ 생성
npm test        # 빌드 + 깨진 경로 점검
npm run dev     # http://127.0.0.1:4173
```
GitHub Pages와 같은 경로로 점검: `BASE_PATH=/resume/ npm test`

## 배포: GitHub Pages
main에 푸시하면 `.github/workflows/pages.yml`이 빌드·점검 후 자동 배포해요. (Settings → Pages → Source: GitHub Actions)
Vercel로 옮길 때는 `vercel.json` 설정 그대로 Import하면 돼요.

## PDF 저장
브라우저 인쇄(⌘P / Ctrl+P)로 저장하면 흰 배경 A4로 나와요.

## 폰트
Pretendard v1.3.9, SIL Open Font License 1.1 (`assets/Pretendard-LICENSE.txt`)
