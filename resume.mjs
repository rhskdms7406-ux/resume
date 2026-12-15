// 이력서 내용은 이 파일만 고치면 돼요. (npm run build 하면 dist/에 반영)
export const PORTFOLIO = 'https://naeun13.vercel.app';

export const profile = {
  name: '고나은',
  englishName: 'Naeun Ko',
  role: 'UI Designer',
  company: 'in SKplanet',
  next: 'Product\nDesigner',
  // 이력서 PDF에는 rhskdms@naver.com, 포트폴리오에는 rhskdms1234@naver.com 으로 되어 있어요.
  // 포트폴리오와 같은 주소를 사용했어요. 다르면 여기만 바꾸면 돼요.
  email: 'rhskdms1234@naver.com',
  phone: '010-7473-2585',
  careerStart: '2022-04', // 경력 기간은 빌드 시점 기준으로 자동 계산돼요
  intro: '안녕하세요, 5년차 UI 디자이너에요!',
  statement: '유저와 동료의 불편을 찾아 개선하는 일에 강해요',
  experienceAreas: ['그래픽/제품이미지', '인터랙션', '프로토타이핑', '문제 해결/제작', '모션', 'AI 활용', '운영 어드민', '운영 템플릿', '디자인시스템 관리']
};

export const career = [
  {
    company: '에스케이플래닛(SK플래닛)',
    start: '2022-04', end: null, // null = 재직중
    type: '정규직', title: 'UI Designer', grade: '사원',
    projects: [
      {
        id: 'attendance', name: '출석체크 개선', title: '출석을 방해하는 요소 제거하기',
        duration: '2025.06 – 2025.12', metric: '광고 매출 2배',
        summary: [
          'OK캐쉬백의 출석체크 서비스는 매일 하루에 한 번씩 출석하면 광고를 보고 포인트를 받을 수 있는 포인트 적립 서비스입니다.',
          '“광고가 너무 길어요”라는 유저의 목소리에서 시작해, 강제로 봐야했던 광고를 없애고 인입 목적에 맞게 출석 플로우를 개선하여 이탈율을 12%p 줄였어요.'
        ],
        findings: [
          '출석체크 담당 후 앱스토어 리뷰를 확인하다 출석체크와 관련된 부정적인 VOC가 급격히 늘어나 문제를 찾아보았어요.',
          '유저 3명 중 1명은 연속 출석 이틀을 넘기지 못했어요.',
          '이틀 안에 출석이 끊긴 유저의 38%는 광고 시청에서 이탈했어요.',
          '3일을 넘긴 후 끊기는 비율이 크게 줄어 초반 이틀을 넘기게 만드는 게 연속 출석의 핵심이었어요.',
          '출석을 완료하지 못하니 연속 기록도 끊겨, 광고 시청이 초반 연속 출석이 끊기는 핵심 병목이었어요.'
        ],
        results: [['38% → 24%', '광고 이탈율'], ['2배', '광고 매출 증가']],
        skills: ['제품 구조 설계', '플로우 설계', '유저리서치', '디자인 설계', '프로토타입', 'UT']
      },
      {
        id: 'personalized-shopping', name: '쇼핑 AI 개인화', title: '보고 지나치던 배너, 누르고 싶은 배너로 만들기',
        duration: '2026.06 – 2026.09', metric: '클릭률 3.2배'
      },
      {
        id: 'ai-image-workflow', name: '쇼핑 - 공동구매 구축과 개선', title: 'AI로 이미지 제작 시간 80% 단축하기',
        duration: '2026.04', metric: '제작 시간 −80%'
      },
      {
        id: 'membership', name: '멤버십/적립 개선', title: '맞춤 멤버십 추천으로 더 많이 적립받게',
        duration: '2026.04', metric: '월 적립률 +7%p'
      },
      {
        id: 'design-system', name: '실험 AI 워크플로우', title: 'Figma 없이 개선 시안 작업하기',
        duration: '2026.10 – 2026.11', metric: '1시간 → 10분'
      }
    ]
  }
];

export const education = [
  {school: '홍익대학교', status: '졸업', level: '대학교(4년제이상)', degree: '학사', major: '디지털미디어디자인전공'},
  {school: '청주대학교', status: '중퇴', level: '대학교(4년제이상)', major: '시각디자인학과'}
];

export const ai = [
  {text: 'AI로 이미지 제작 시간 80% 단축 경험', id: 'ai-image-workflow'},
  {text: '쇼핑 AI 개인화 배너 개선 프로젝트 참여', id: 'personalized-shopping'}
];

export const skills = ['UT', '문제 해결', '제작'];
