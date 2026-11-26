const projects = [
  {
    "h3": [
      "글로벌 교육 플랫폼 구축",
      "Global Learning Platform"
    ],
    "meta": "DECISIONARY · PM / PO · 2025—2026",
    "p": [
      "100여 개국을 위한 플랫폼의 출시 범위와 로드맵을 정하고 운영 전환을 설계했습니다.",
      "Defined launch scope and roadmap, and planned the operational transition for a platform serving around 100 countries."
    ]
  },
  {
    "h3": [
      "금융 앱 사용자 경험과 성장",
      "Financial App Growth"
    ],
    "meta": "COINTRAVIT · CPO / PO · 2023—2024",
    "p": [
      "이용 퍼널을 분석해 개선을 이끌었으며, MAU 42% 증가와 리텐션 28%p 상승을 기록했습니다.",
      "Identified funnel drop-offs and guided improvements; MAU increased 42% and retention rose 28 percentage points."
    ]
  },
  {
    "h3": [
      "콘텐츠·IP 신사업 기획",
      "Content & IP Ventures"
    ],
    "meta": "ENSOLUS · PM / PO · 2020—2021",
    "p": [
      "시장성과 수익성, 실행 난이도를 기준으로 15개 사업모델을 검토하고 5개 사업을 출시했습니다.",
      "Evaluated 15 content and IP business models and launched five with the team."
    ]
  },
  {
    "h3": [
      "금융 영업지원 플랫폼",
      "Financial Sales Support"
    ],
    "meta": "NCL PEOPLES · PM · 2017—2018",
    "p": [
      "금융 고객의 요구와 일정, 산출물을 관리하며 서비스 개선과 제품 운영을 이끌었습니다.",
      "Coordinated client requirements, schedules and deliverables for financial sales support services."
    ]
  },
  {
    "h3": [
      "차봇 모빌리티 앱 리뉴얼",
      "Mobility App Relaunch"
    ],
    "p": [
      "인터뷰 15회와 사용성 테스트 8회를 통해 출시 기능을 36개에서 15개로 좁혔습니다. 11명 팀과 66일 만에 출시했고 충돌률은 4.2%에서 0.8%로 낮아졌습니다.",
      "Through 15 interviews and eight usability tests, narrowed launch scope from 36 features to 15. Shipped with an 11-person team in 66 days; crashes fell from 4.2% to 0.8%."
    ],
    "meta": "차봇 모빌리티 · PM 셀장 · 프리랜서"
  },
  {
    "h3": [
      "번역 관리 시스템 첫 출시",
      "Translation Management System"
    ],
    "p": [
      "접수부터 배정·검수·전달까지 번역 업무를 살펴 첫 출시 범위를 정했습니다. 도입 후 프로젝트 관리 시간이 40% 줄었습니다.",
      "Defined the first release around translation intake, assignment, review, and delivery. Project management time fell 40% after adoption."
    ],
    "meta": "베링랩 · Product Manager · 프리랜서"
  },
  {
    "h3": [
      "보험 가입 흐름과 제휴 개선",
      "Insurance Signup & Partnerships"
    ],
    "p": [
      "가입 흐름 개선으로 전환율을 12%에서 28%로 높이고 평균 가입 시간을 8분에서 3분으로 줄였습니다. 하나카드 API 제휴의 사용자 흐름을 설계했습니다.",
      "Improved the signup flow, raising conversion from 12% to 28% and reducing average completion time from eight to three minutes. Designed the Hana Card API partnership user flow."
    ],
    "meta": "유라이프파이낸셜 · PM · 계약직"
  },
  {
    "h3": [
      "걷기·기부 앱 성장",
      "Walking & Donation App Growth"
    ],
    "p": [
      "행동 이벤트 25개 이상과 8단계 퍼널을 정의하고 A/B 테스트 8종을 실행했습니다. 리텐션이 18%에서 32%로, 기부 전환율은 52% 증가했습니다.",
      "Defined 25+ behavioral events and an eight-step funnel, then ran eight A/B tests. Retention rose from 18% to 32%, and donation conversion increased 52%."
    ],
    "meta": "빅워크 · Product Owner · 계약직"
  },
  {
    "h3": [
      "번역·웹툰 제작 도구 개선",
      "Translation & Webtoon Tools"
    ],
    "p": [
      "번역가 인터뷰와 작업 관찰로 번역 SaaS 토투스의 기능 정책을 설계하고, 웹툰 제작 도구 파노플레이를 개선해 제작 시간을 30% 줄였습니다.",
      "Used translator interviews and observation to define features for Totus, and improved the Panoplay webtoon tool, reducing production time by 30%."
    ],
    "meta": "보이스루 · Product Manager · 프리랜서"
  },
  {
    "h3": [
      "면세 이커머스 제품 출시",
      "Duty-Free Commerce Planning"
    ],
    "p": [
      "여러 면세점의 상품을 통합하는 서비스에서 상품·주문·결제·운영을 연결하는 기능 정책과 출시 범위를 정의했습니다.",
      "Defined product policies and launch scope across catalog, ordering, payments, and operations for a multi-store duty-free service."
    ],
    "meta": "린시 한국지점 · PM/PO · 프리랜서"
  },
  {
    "h3": [
      "네이티브 광고 플랫폼",
      "Native Advertising Platform"
    ],
    "p": [
      "광고 플랫폼 MobiX의 제품 기획과 운영정책을 수립하고 매체·광고주 제휴 요구를 제품 개선과제로 연결했습니다.",
      "Planned the MobiX advertising platform and its operating policies, translating publisher and advertiser needs into product improvements."
    ],
    "meta": "모비데이즈 · PM/PO · 계약직"
  },
  {
    "h3": [
      "모바일 콘텐츠 서비스 운영",
      "Mobile Content Operations"
    ],
    "p": [
      "통신사 스타화보 서비스와 모바일 페이지, 안드로이드 앱을 기획·운영하며 콘텐츠 제작부터 배포까지 관리했습니다.",
      "Planned and operated carrier content services, mobile pages, and Android apps, managing the path from content production to distribution."
    ],
    "meta": "하이모비 · PM/PO · 계약직"
  }
];
