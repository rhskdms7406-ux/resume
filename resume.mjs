// 이력서 내용 (고나은_이력서.pdf 기준). 이 파일만 고치면 돼요.

export const profile = {
  name: '고나은',
  email: 'rhskdms1234@naver.com',
  tags: ['UX/UI', 'GUI', '디자인시스템', '서비스 구축 · 개선'],
  intro: '4년간 에이전시·인하우스 디자이너로 활동하며, 사용자 관점에서 문제를 해결하기 위해 능동적으로 업무를 진행합니다. UI 화면 설계 뿐만 아니라 사용자의 문제를 파악하여 사용성을 높이고, 문제가 발생하는 부분의 데이터를 직접 파악하여 유저 경험에 적합한 디자인 솔루션을 제공합니다.'
};

// 기술
export const tools = [
  {title: 'UXUI Tool', text: 'Figma (상) / Sketch (상) / Zeplin (상) / Protopie (상) / SQL (중)'},
  {title: 'Graphic Tool', text: 'Photoshop (상) / After effects (상) / Midjourney (상) / Blender (중) / Illustrator (상)'}
];

// 경력: 회사 > 프로젝트 > 항목. numbered: true면 ❶❷❸ 번호가 붙어요.
export const career = [
  {
    company: 'SK플래닛', period: '2022.01 ~ 현재', sub: 'Syrup UX팀 / UI 디자이너 / 정규직',
    projects: [
      {
        title: 'Syrup - 앱테크 서비스', period: '2024.01 ~ 현재', desc: '일일 방문율과 체류시간을 높여, 광고 매출 증대 목표 (리텐션 기여)', numbered: true,
        items: [
          {title: '1인 디자이너로 서비스 구축 및 개선, 운영 업무 진행 (24년~)', bullets: [
            'B2C 서비스 1인 UX/UI 핸들링, 프로덕트 내의 전체 서비스 디깅 및 관리',
            '프로토타이핑(Protopie/Figma) 적극 활용하여 기획/개발팀 설득',
            '모션(Blender/After effects)으로 긍정적인 유저 적립 경험 전달',
            '전년 대비 재방문율 12% 성장, 목표 대비 110% 초기 달성 기여'
          ]},
          {title: 'Syrup 디자인 시스템 제안 및 구축', bullets: [
            '무너지는 일관성과 업무 효율성의 문제 발견 후 디자인 시스템 도입 제안',
            'Foundation, Components, Templete을 정리한 디자인 시스템 구축',
            '확장성과 변수화를 고려한 디자인 토큰명 및 Variables 구축',
            '디자인 시스템 및 Storybook 도입 제안 → 개발 공수 78%(정성적 시간) 절감',
            '공통 가이드 작업 단축으로 UI 디자인 공수 20% 절감',
            '디자인 시스템을 활용한 프로모션, 이벤트 템플릿화로 콘텐츠 디자이너 공수 60% 절감'
          ]},
          {title: '그 외 성장을 위한 주도적인 활동', bullets: [
            '사내 인터널 제품 TF에 참여하여 ‘TechTopic’ 및 ‘ask’ 기술 공유 블로그/커뮤니티 구축',
            '기획 친화적인 빅데이터 플랫폼으로 문제가 되는 퍼널을 확인하고자 SQL 학습'
          ]}
        ]
      },
      {
        title: 'Syrup - 앱테크 서비스', period: '2022.01 ~ 2023.12', numbered: true,
        items: [
          {title: 'Syrup 공통 디자인 가이드 정리', bullets: [
            '브랜딩 개편에 맞게 Icon, 3D asset, 제너럴 가이드 등 고도화 및 추가 작업 진행',
            '4인 UI 디자이너로 각 화면마다 상이했던 spacing, grid 정리 및 배포'
          ]},
          {title: 'Syrup 홈페이지 디자인', bullets: [
            '개편 된 디자인에 맞게 소구하고자 하는 내용을 기획하고 담은 홈페이지 구축'
          ]}
        ]
      }
    ]
  },
  {
    company: 'SK플래닛', period: '2021.07 ~ 2021.12', sub: 'Syrup UX팀 / UI 디자이너 / 인턴',
    projects: [
      {
        title: 'OK Cashbag - 오늘 구독', period: '2021.07 ~ 2021.12', desc: 'springboot, vue',
        items: [
          {title: '그래픽 작업 및 UI 설계 및 핸드오프', bullets: [
            '프로모션, UI 그래픽 소스 제작',
            '신규 화면 UI 구축 및 인터랙션 핸드오프'
          ]}
        ]
      }
    ]
  },
  {
    company: '바이널씨', period: '2021.01 ~ 2021.06', sub: 'UID2팀 / UI 디자이너 / 정규직',
    projects: [
      {
        title: '미래에셋증권 m.ALL / 삼성증권 M.POP', period: '2021.01 ~ 2021.06',
        items: [
          {title: 'Icon 및 일러스트 그래픽 소스 제작 및 UI 시안 제작', bullets: [
            '미래에셋증권 m.All 전체 Icon 및 아이소매트릭의 Illust style 제안 및 반영',
            '삼성증권 M.POP UI 베리에이션 및 디자인 시안 테스트 진행'
          ]}
        ]
      }
    ]
  }
];

// 스킬
export const skills = [
  {title: '문제 해결', desc: '문제를 해결하기 위해 기획자와 데이터를 확인하고 직접 유저를 만납니다.', bullets: [
    '기획 친화적 빅데이터 플랫폼을 익히기 위해 직접 SQL 학습 후 재방문율, 체류율, 이탈율을 계산하는 쿼리 사용 및 전파',
    '일정이 빠듯한 프로젝트에서 빠른 사용성 검증을 위해 구성원 및 지인을 만나 라이트 UT 진행',
    'Prototype을 적극 활용하여 UI 설계 전 flow 검증 및 설득',
    'Syrup 유저 IDI를 통해 이탈 원인 분석 및 솔루션 도출',
    '사내 업무 문제 발견 및 리소스 효율화를 위해 디자인 시스템 및 콘텐츠 운영 템플릿 제작'
  ]},
  {title: 'UI 디자인', desc: '높은 사용성으로 자연스럽게 앤드골에 도달할 수 있도록 촘촘한 화면을 만듭니다.', bullets: [
    '한 화면에 필수적인 정보만 구성하여 유저가 쉽게 액션을 할 수 있도록 설계합니다.',
    '전 화면의 flow의 인터랙션을 세밀하게 조정하여 서비스의 완성도를 높입니다.',
    '시인성을 높이기위해 3D, 모션을 활용하여 필요한 부분을 강조합니다.'
  ]},
  {title: '커뮤니케이션', desc: '다양한 팀과 협업을 진행하고, 주도적으로 생산성을 높이기 위해 노력하고 있습니다.', bullets: [
    '기획 미팅부터 참여하여 프로젝트 방향성과 목표 지표에 대한 얼라인',
    '개발자와의 인터랙션 소통 향상을 위해 swipejs 툴을 제안·사용하여 업무 향상에 기여',
    'Figma 업데이트 및 디자인 트렌드 팀내 공유',
    'Blender 기본 세팅 및 미드저니 프롬포트 팀내 공유',
    '산재된 레거시 디자인 수정 및 가이드화하여 팀내 공유'
  ]}
];

export const certificates = [
  {title: 'GTQ 1급', sub: '한국생산성본부 / 2018.08'}
];

export const education = [
  {title: '홍익대학교 (세종)', period: '2018.03 ~ 2021.02', sub: '디지털미디어디자인학과 (3.57 / 4.5)'}
];
