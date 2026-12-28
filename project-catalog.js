window.portfolioProjects = [
  {
    id: 'milana',
    title: 'MILANA Suite',
    category: 'software',
    status: { ko: '실무 · 계약 개발 · 2026.09–현재', en: 'Professional · contract · Sep 2026–present' },
    featureStatus: { ko: '실무 · 계약 개발', en: 'Professional · contract' },
    featureSummary: { ko: '제조 ERP 6개 업무 영역, 예측 플랫폼, 경영진 앱.', en: 'Manufacturing ERP, forecasting platform and executive app.' },
    summary: {
      ko: '의류 제조 ERP 6개 업무 영역을 담당하고 예측 플랫폼과 경영진용 모바일 앱을 구현했습니다.',
      en: 'Own six manufacturing ERP domains and build the forecasting platform and executive mobile app.'
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'NestJS', 'RabbitMQ', 'Expo'],
    metric: { value: '712', ko: 'ERP 회귀 테스트 통과', en: 'ERP regression cases passed' },
    flow: {
      caption: { ko: '제조 ERP · 구조 개요', en: 'Manufacturing ERP · simplified architecture' },
      nodes: ['API', { ko: '도메인 서비스', en: 'Domain service' }, 'PostgreSQL'],
      note: { ko: '기존 API 계약 유지 · 안전한 트랜잭션', en: 'Preserved API contracts · safe transactions' }
    },
    detail: {
      problem: {
        ko: '제조 업무가 하나의 ERP에 복잡하게 얽혀 있어 재고 및 청구의 동시성 문제와 기존 API 계약을 함께 다뤄야 했습니다.',
        en: 'A coupled manufacturing ERP needed safer inventory and billing operations while preserving existing API contracts.'
      },
      approach: {
        ko: '도메인별 서비스 경계를 분리하고 입고 재시도와 동시 청구를 안전하게 처리했습니다. 예측 플랫폼의 초기 수집 서비스와 검토 흐름, 모바일 앱을 구현했습니다.',
        en: 'Separated domain services, hardened receipt retries and concurrent billing, and implemented the initial collection service, review workflows and executive app.'
      },
      result: {
        ko: '기존 API 및 데이터베이스 계약을 유지하면서 ERP 회귀 테스트 712건을 통과했습니다. 경영진용 앱의 17개 화면을 구현했습니다.',
        en: 'Preserved API and database contracts through 712 passing ERP regression cases and implemented 17 executive-app screens.'
      },
      limit: {
        ko: '예측 플랫폼의 성과는 구현 및 검증 단계 기준입니다. 실제 비즈니스 예측 성능은 공개하지 않습니다.',
        en: 'Forecast platform evidence covers implementation and validation. Business forecasting outcomes are unpublished.'
      }
    }
  },
  {
    id: 'posboss',
    title: 'PosBoss',
    category: 'systems',
    status: { ko: '매장 도입 · 제품 개발 · 2025.12–현재', en: 'Restaurant deployment · product owner · Dec 2025–present' },
    featureStatus: { ko: '매장 도입 · 제품 개발', en: 'Restaurant deployment · product owner' },
    featureSummary: { ko: '기존 매장 PC와 LAN 프린터를 위한 오프라인 우선 POS.', en: 'Offline-first restaurant POS using existing PCs and LAN printers.' },
    summary: {
      ko: '인터넷 연결이 불안정해도 기존 매장 PC와 LAN 프린터로 주문을 처리하는 로컬 퍼스트 POS입니다.',
      en: 'Local-first restaurant POS that processes orders using existing PCs and LAN printers during internet outages.'
    },
    stack: ['NestJS', 'Bun', 'SQLite', 'Drizzle', 'React', 'NSIS', 'ESC/POS'],
    metric: { value: '6,000+', ko: '초기 버전 누적 주문 (자체 집계)', en: 'V1 orders (self-reported)' },
    image: { src: 'assets/pos-hero.jpg', alt: { ko: 'PosBoss 매장 POS 제품 화면', en: 'PosBoss restaurant POS interface' }, kind: 'landscape' },
    detail: {
      problem: {
        ko: '기존 PC와 프린터를 사용하는 식당에 인터넷 장애 중에도 주문을 처리할 수 있는 시스템이 필요했습니다.',
        en: 'A restaurant needed to keep taking orders through internet outages with its existing PC and printer.'
      },
      approach: {
        ko: '매장에 NestJS 로컬 서버와 SQLite를 배치하고 직원·관리자·고객용 PWA를 연결했습니다. Windows 설치 파일과 LAN 프린터 오류 처리, 클라우드 라이선스 관제를 구축했습니다.',
        en: 'Connected staff, admin and customer PWAs to a local NestJS server with SQLite. Built a Windows installer, LAN printer error handling and cloud licensing management.'
      },
      result: {
        ko: '초기 QR 주문 POS를 실제 식당에 도입했고 초기 몇 달간 6,000건 이상의 주문을 처리했습니다(자체 보고). 후속 PosBoss의 Windows 설치 파일은 46MB입니다.',
        en: 'The original QR POS was deployed in a restaurant and handled over 6,000 orders in its first months (self-reported). The rebuilt PosBoss has a 46 MB Windows installer.'
      },
      limit: {
        ko: '누적 주문 수는 초기 버전 기준입니다. 후속 버전의 별도 운영 수치는 공개하지 않습니다.',
        en: 'The order count belongs to V1. Separate operating metrics for the rebuilt product are unpublished.'
      }
    }
  },
  {
    id: 'pasarhalal',
    title: 'PasarHalal Korea',
    category: 'software',
    status: { ko: '유료 고객 · 납품 · 2026.01–07', en: 'Paid client · delivered Jan–Jul 2026' },
    summary: {
      ko: '한국의 할랄 식료품 매장들이 독립적인 재고와 가격을 유지하면서 하나의 마켓을 운영하는 다중 입점 플랫폼입니다.',
      en: 'Multi-vendor halal grocery marketplace where Korean stores share a storefront while controlling their own stock and prices.'
    },
    stack: ['NestJS', 'Next.js', 'MongoDB', 'Mongoose', 'PWA', 'TypeScript'],
    metric: { value: '41/41', ko: 'PWA 테스트 통과', en: 'PWA tests passed' },
    image: { src: 'assets/pasar-mobile.jpg', alt: { ko: 'PasarHalal 모바일 쇼핑 화면', en: 'PasarHalal mobile storefront' }, kind: 'portrait' },
    detail: {
      problem: {
        ko: '여러 소규모 할랄 매장의 상품을 한 곳에서 구매하면서 입점 매장별 가격과 재고를 독립적으로 관리해야 했습니다.',
        en: 'Customers needed one marketplace while independent vendors retained control of their own prices and inventory.'
      },
      approach: {
        ko: 'NestJS API, Next.js 대시보드, 모바일 PWA의 구현을 담당했습니다. 객체 단위 주문 접근 제한, 다국어 상품 콘텐츠와 인덱스 기반 조회를 구현했습니다.',
        en: 'Owned implementation of the NestJS API, Next.js dashboard and mobile PWA, with object-level order access control, multilingual content and indexed queries.'
      },
      result: {
        ko: '첫 유료 고객의 실제 서비스로 출시했습니다. PWA 테스트 41건을 모두 통과했고 출시 후 권한 관련 문제를 찾아 수정했습니다.',
        en: 'Launched for the first paying freelance client. Passed all 41 PWA tests and corrected authorization issues discovered after launch.'
      }
    }
  },
  {
    id: 'medaccess',
    title: 'MedAccess AI',
    category: 'ai',
    status: { ko: '연구 프로토타입 · 5인 팀 리드', en: 'Research prototype · team of five' },
    featureSummary: { ko: '음성 질의, 임상 문서 검색, 로컬 이미지 추론.', en: 'Voice queries, clinical document retrieval and local image inference.' },
    summary: {
      ko: '음성 질의와 임상 문서 검색, 로컬 이미지 판독을 연결한 임상 의사결정 지원 연구 프로토타입입니다.',
      en: 'Clinical decision-support research prototype combining voice queries, clinical document retrieval and local image inference.'
    },
    stack: ['Python', 'FastAPI', 'React', 'Express', 'BM25', 'ONNX', 'OpenRouter'],
    metric: { value: '96.6%', ko: '피부 병변 1,511장 오프라인 top-3', en: 'Offline top-3 accuracy on 1,511 skin images' },
    image: { src: 'assets/med-hero.jpg', alt: { ko: 'MedAccess AI 연구용 데모 화면', en: 'MedAccess AI research demo interface' }, kind: 'landscape' },
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/MedAccess-AI' }],
    detail: {
      problem: {
        ko: '의료 참고 자료 접근성이 낮은 환경에서 보건 인력이 근거와 함께 정보를 확인할 수 있어야 했습니다.',
        en: 'Health workers in underserved settings need easier access to reference material with supporting evidence.'
      },
      approach: {
        ko: '31개 임상 문서에 대한 BM25 검색을 직접 구현하고 음성 질의와 연결했습니다. FastAPI 로컬 추론으로 이미지를 처리하며 가능한 감별 결과와 근거를 표시했습니다.',
        en: 'Implemented BM25 retrieval over 31 clinical documents, connected voice queries, and used a local FastAPI inference sidecar to show candidate findings and references.'
      },
      result: {
        ko: 'ISIC 홀드아웃 피부 병변 이미지 1,511장에서 top-1 74.2%, top-3 96.6%를 측정했습니다. 5인 팀을 이끌었습니다.',
        en: 'Measured 74.2% top-1 and 96.6% top-3 on 1,511 held-out ISIC skin lesion images. Led the five-person team.'
      },
      limit: {
        ko: '데이터셋 기반 오프라인 평가이며 임상 사용이나 실제 진단 성능을 검증한 결과는 아닙니다.',
        en: 'Evidence is an offline dataset evaluation. Clinical use and real-world diagnostic performance remain unvalidated.'
      }
    }
  },
  {
    id: 'fishlinic',
    title: 'Fishlinic',
    category: 'systems',
    status: { ko: 'IoT 캡스톤 · 4인 팀 리드', en: 'IoT capstone · team of four' },
    featureSummary: { ko: '수질 모니터링과 승인 기반 장비 제어.', en: 'Aquarium monitoring and approval-gated device control.' },
    summary: {
      ko: '스마트 수족관의 센서 데이터와 모바일 앱을 연결하고 실제 조작 전 사람의 승인을 받는 AI 에이전트를 구현했습니다.',
      en: 'Smart aquarium prototype with sensor data, a mobile app and an AI agent that requires approval before actuator writes.'
    },
    stack: ['NestJS', 'Expo', 'FastAPI', 'Arduino', 'WebSocket', 'Ollama'],
    metric: { value: '9', ko: '에이전트 도구 (읽기 6 · 쓰기 3)', en: 'Agent tools (6 read, 3 write)' },
    image: { src: 'assets/fish-mobile.jpg', alt: { ko: 'Fishlinic 수족관 모니터링 모바일 화면', en: 'Fishlinic aquarium monitoring mobile app' }, kind: 'portrait' },
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/capstone_aquarium_sejong' }],
    detail: {
      problem: {
        ko: '수질 변화는 사람이 계속 화면을 보지 않아도 감지해야 하며, AI가 승인 없이 장비를 제어하면 안 됩니다.',
        en: 'Water-quality drift needs proactive monitoring, with safeguards against unapproved equipment control.'
      },
      approach: {
        ko: 'NestJS 백엔드와 Expo 앱, 시리얼 센서 연결, FastAPI 예측기를 설계했습니다. 에이전트 도구 9개와 승인 기반 제어 흐름을 만들었습니다.',
        en: 'Designed the NestJS backend, Expo app, serial sensor integration and FastAPI predictor, with nine agent tools and approval-gated control.'
      },
      result: {
        ko: '4인 캡스톤 팀에서 백엔드·모바일·에이전트 개발을 주도하고 프로토타입의 통합 흐름을 검증했습니다.',
        en: 'Led backend, mobile and agent development in a four-person capstone team and demonstrated the prototype integration flow.'
      },
      limit: {
        ko: '캡스톤 프로토타입 검증과 시뮬레이션을 포함한 결과입니다. 장기 상용 운영과 모델 성능은 검증하지 않았습니다.',
        en: 'Evidence includes capstone prototype checks and simulation. Long-term commercial operation and model performance remain unvalidated.'
      }
    }
  },
  {
    id: 'sunnystep',
    title: 'Sunnystep Support Agent',
    category: 'ai',
    status: { ko: 'AI 에이전트 실증 프로토타입', en: 'Agent proof of concept' },
    summary: {
      ko: '신발 쇼핑몰 지원 업무를 모사한 주문 조회·교환·취소 에이전트입니다. 권한, 정책, 개인정보, 응답 근거를 검증합니다.',
      en: 'Customer-support agent for simulated footwear orders, exchanges and cancellations, with authorization, policy, privacy and grounding checks.'
    },
    stack: ['TypeScript', 'AI SDK 5', 'OpenRouter', 'Zod', 'Vitest'],
    metric: { value: '80/80', ko: '유닛 테스트 통과', en: 'Unit tests passed' },
    flow: {
      caption: { ko: '고객 지원 에이전트 · 처리 흐름', en: 'Support agent · simplified workflow' },
      nodes: [{ ko: '지원 요청', en: 'Ticket' }, { ko: '정책·도구 검증', en: 'Guarded tools' }, { ko: '답변·인계', en: 'Reply / handoff' }],
      note: { ko: '모의 주문 데이터 · 권한 및 정책 검사', en: 'Fixture orders · authorization and policy checks' }
    },
    links: [
      { label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/sunnystep-support-agent' },
      { label: { ko: '검증 기록', en: 'Test evidence' }, url: 'https://github.com/Ismoiljon1101/sunnystep-support-agent/blob/main/TODO.md' },
      { label: { ko: 'CI 테스트', en: 'CI test run' }, url: 'https://github.com/Ismoiljon1101/sunnystep-support-agent/actions/runs/31092101194' }
    ],
    detail: {
      problem: {
        ko: '고객 지원 에이전트는 사용자의 요청을 해결하면서 주문 소유권과 교환 정책, 민감정보를 보호해야 합니다.',
        en: 'A support agent must resolve customer requests while protecting order ownership, policy boundaries and sensitive data.'
      },
      approach: {
        ko: '8개 조회 도구와 6개 변경 도구를 구현했습니다. 입력·도구 호출·응답·기록을 검증하고 위험하거나 복잡한 요청은 상담원에게 인계하도록 설계했습니다.',
        en: 'Implemented eight read and six write tools with input, tool-call, output and audit checks, plus escalation for risky or complex cases.'
      },
      result: {
        ko: '25개 테스트 티켓을 구성하고 유닛 테스트 80건을 통과했습니다. 실제 모델을 사용한 안전성 및 동작 테스트는 각각 4/4건 통과했습니다.',
        en: 'Prepared 25 fixture tickets and recorded 80 passing unit tests. Live-model safety and action suites each passed 4/4 checks.'
      },
      limit: {
        ko: '실제 쇼핑몰 운영 시스템을 연동하지 않은 모의 데이터 프로젝트입니다. 전체 모델 평가는 아직 완료되지 않았습니다.',
        en: 'This uses fixture data. Merchant-system integration and the complete model evaluation are pending.'
      }
    }
  },
  {
    id: 'tabletap',
    title: 'TableTap AI',
    category: 'software',
    status: { ko: '멀티플랫폼 프로토타입', en: 'Multi-platform prototype' },
    summary: { ko: '음식점 주문·메뉴·테이블 관리를 위한 실시간 API, 웹 PWA 및 모바일 앱을 구현했습니다.', en: 'Real-time API, web PWA and mobile app for restaurant orders, menus and table management.' },
    stack: ['NestJS', 'MongoDB', 'Socket.IO', 'React', 'Expo'],
    links: [
      { label: { ko: '백엔드', en: 'Backend' }, url: 'https://github.com/Ismoiljon1101/TableTap-AI-BE' },
      { label: { ko: '웹 PWA', en: 'Web PWA' }, url: 'https://github.com/Ismoiljon1101/Table_tab_PWA' },
      { label: { ko: '모바일', en: 'Mobile' }, url: 'https://github.com/Ismoiljon1101/TableTap-AI-mobile' }
    ],
    detail: {
      approach: { ko: '메뉴 옵션, 주문 번호, 주문 생성 및 실시간 상태를 NestJS API와 웹·모바일 클라이언트로 구현했습니다.', en: 'Implemented menu modifiers, order numbering, order creation and real-time status across a NestJS API and web/mobile clients.' },
      limit: { ko: '프린터 출력은 소프트웨어 시뮬레이션입니다. 실제 프린터 연동과 운영은 검증하지 않았습니다.', en: 'Printer output is simulated. Physical printer integration and production operation remain unverified.' }
    }
  },
  {
    id: 'allergy',
    title: 'Allergy AI Companion',
    category: 'ai',
    status: { ko: '팀 연구 프로토타입', en: 'Team research prototype' },
    summary: { ko: '증상 대화 에이전트에 꽃가루·대기질 정보와 결정적 위험 규칙을 연결한 알레르기 정보 앱입니다.', en: 'Allergy information PWA combining symptom conversation, pollen and air-quality data, and deterministic risk rules.' },
    stack: ['FastAPI', 'LangGraph', 'React', 'SSE'],
    detail: {
      problem: { ko: '환경 정보와 대화형 증상 입력을 일관성 있게 처리해야 합니다.', en: 'Environmental information and conversational symptom input need consistent handling.' },
      approach: { ko: 'LLM은 대화와 정보 추출을 맡기고 위험 판단은 결정적 규칙으로 분리했습니다.', en: 'Separated LLM conversation and extraction from deterministic risk rules.' },
      result: { ko: '증상 대화, 검색, 푸시 알림, 개인정보 동의 흐름을 프로토타입으로 구현했습니다.', en: 'Implemented prototype symptom conversations, search, notifications and privacy consent flows.' },
      limit: { ko: '의료 진단 및 실제 환자 대상 안전성은 검증하지 않았습니다.', en: 'Diagnosis and real-patient safety remain unvalidated.' }
    }
  },
  {
    id: 'masjid-translation',
    title: 'Masjid Live Translation',
    category: 'ai',
    status: { ko: '실시간 번역 프로젝트', en: 'Realtime translation project' },
    summary: { ko: '아랍어 음성을 인식·번역하고 다국어 자막을 WebSocket으로 화면에 전송하는 시스템입니다.', en: 'Arabic speech recognition and translation system streaming multilingual subtitles over WebSocket.' },
    stack: ['NestJS', 'Bun', 'Deepgram', 'Microsoft Translator', 'WebSocket']
  },
  {
    id: 'journal',
    title: 'Journal',
    category: 'ai',
    status: { ko: '개인 도구 · OCR', en: 'Personal OCR tool' },
    summary: { ko: '손글씨 일기를 두 OCR 엔진으로 판독하고 불일치 부분을 확인해 Markdown으로 저장하는 도구입니다.', en: 'Handwritten diary OCR tool comparing two engines, flagging disagreements for review and saving Markdown.' },
    stack: ['TypeScript', 'NestJS', 'Surya OCR', 'Raspberry Pi']
  },
  {
    id: 'pizza',
    title: 'PizzaHouse',
    category: 'software',
    status: { ko: '풀스택 커머스 프로젝트', en: 'Full-stack commerce project' },
    summary: { ko: '상품 탐색과 장바구니 UI, REST API, MongoDB를 구현한 주문형 커머스 앱입니다.', en: 'Ordering commerce app with catalog and basket UI, REST API and MongoDB.' },
    stack: ['Express', 'MongoDB', 'React', 'Redux Toolkit', 'Docker'],
    links: [
      { label: { ko: '백엔드', en: 'Backend' }, url: 'https://github.com/Ismoiljon1101/pizza-back-end' },
      { label: { ko: '프론트엔드', en: 'Frontend' }, url: 'https://github.com/Ismoiljon1101/pizza-front-end' }
    ]
  },
  {
    id: 'bookstore',
    title: 'Book Store',
    category: 'software',
    status: { ko: '풀스택 커머스 프로젝트', en: 'Full-stack commerce project' },
    summary: { ko: '도서 검색·구매 인터페이스와 인증·세션·파일 업로드 기능의 백엔드를 구현했습니다.', en: 'Book browsing and purchasing interface with authentication, session handling and file-upload backend.' },
    stack: ['React', 'TypeScript', 'Redux', 'Express', 'MongoDB'],
    links: [
      { label: { ko: '백엔드', en: 'Backend' }, url: 'https://github.com/Ismoiljon1101/book-store-back-end' },
      { label: { ko: '프론트엔드', en: 'Frontend' }, url: 'https://github.com/Ismoiljon1101/Book-store-react' }
    ]
  },
  {
    id: 'meditech',
    title: 'Meditech',
    category: 'software',
    status: { ko: '웹 프론트엔드 프로젝트', en: 'Web frontend project' },
    summary: { ko: '의료기기 검색과 필터를 제공하는 다국어 마켓플레이스 프론트엔드입니다.', en: 'Multilingual medical-equipment marketplace frontend with search and filtering.' },
    stack: ['Next.js', 'React', 'Apollo GraphQL', 'MUI', 'i18next'],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/meditech-next' }]
  },
  {
    id: 'memo-ai',
    title: 'Memo AI',
    category: 'software',
    status: { ko: 'HackSeoul · 제품 소개 웹사이트', en: 'HackSeoul · product landing page' },
    summary: { ko: '제품 소개용 반응형 랜딩 페이지와 컨테이너 상태 확인 구성을 구현했습니다.', en: 'Responsive product landing page with container health-check configuration.' },
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Motion', 'Docker'],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/memo-ai_landing-page' }, { label: { ko: '해커톤 프로젝트', en: 'Hackathon project' }, url: 'https://github.com/Ismoiljon1101/Angel_hack-hackseoul' }]
  },
  {
    id: 'url-checker',
    title: 'Async URL Checker',
    category: 'systems',
    status: { ko: '개발 도구 · 비동기 처리', en: 'Developer tool · async processing' },
    summary: { ko: 'URL 일괄 상태 검사에 동시 요청, 진행률 조회 및 작업 취소 기능을 제공하는 도구입니다.', en: 'Batch URL status checker with concurrent requests, progress polling and cancellation.' },
    stack: ['NestJS', 'React', 'Zustand', 'Docker'],
    metric: { value: '34', ko: '문서화된 백엔드 테스트', en: 'Documented backend tests' },
    flow: {
      caption: { ko: '비동기 URL 검사 · 처리 흐름', en: 'Async URL checker · request flow' },
      nodes: [{ ko: 'URL 목록', en: 'URL batch' }, { ko: '동시 요청 5개', en: '5 workers' }, { ko: '결과', en: 'Results' }],
      note: { ko: '진행률 조회 · 취소 · 조건부 GET', en: 'Progress polling · cancellation · conditional GET' }
    },
    links: [
      { label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/async-url-checker' },
      { label: { ko: 'CI 검증', en: 'CI run' }, url: 'https://github.com/Ismoiljon1101/async-url-checker/actions/runs/32262415886' },
      { label: { ko: 'Docker 이미지 배포', en: 'Docker image publishing' }, url: 'https://github.com/Ismoiljon1101/async-url-checker/actions/runs/32262416562' }
    ],
    detail: {
      problem: { ko: '많은 URL을 검사하면서 동시 요청 수를 제한하고 작업 진행 상태와 취소를 정확히 처리해야 했습니다.', en: 'A batch of URL checks needs a bounded concurrency level, consistent progress reporting and cancellation.' },
      approach: { ko: 'NestJS 작업 서비스에 최대 5개 동시 HEAD 요청, 메모리 저장소 한도, 상태 전환, ETag 및 조건부 GET을 구현하고 React UI를 연결했습니다.', en: 'Implemented a maximum of five concurrent HEAD requests, memory bounds, job state transitions, ETags and conditional GET in NestJS, with a React interface.' },
      result: { ko: '백엔드 테스트 34건을 문서화했으며 GitHub Actions 테스트 및 Docker 이미지 발행이 성공했습니다.', en: 'Documented 34 backend tests and verified successful GitHub Actions CI and Docker image publishing.' },
      limit: { ko: 'HTTP 요청을 모사한 서비스 단위 테스트입니다. 대규모 운영 부하 결과는 공개하지 않습니다.', en: 'Service tests mock HTTP requests. Large-scale production load results are unpublished.' }
    }
  },
  {
    id: 'home-vps',
    title: 'Home VPS & Deployment',
    category: 'systems',
    status: { ko: '개인 인프라 · 배포 자동화', en: 'Personal infrastructure · deployment automation' },
    summary: { ko: '공인 IP 없이 Cloudflare Tunnel과 Nginx를 이용해 개인 서버의 앱 배포 및 접근을 자동화합니다.', en: 'Automates application deployment and access on a personal server without a public IP using Cloudflare Tunnel and Nginx.' },
    stack: ['Linux', 'Cloudflare Tunnel', 'Nginx', 'PM2', 'Shell'],
    flow: {
      caption: { ko: '홈 서버 · 배포 구조', en: 'Home server · deployment architecture' },
      nodes: ['Cloudflare Tunnel', 'Nginx', 'PM2 / apps'],
      note: { ko: '개인 서버 · 공인 IP 없이 접근', en: 'Personal server · access without a public IP' }
    },
    links: [{ label: { ko: '배포 자동화 저장소', en: 'Deployment automation repository' }, url: 'https://github.com/Ismoiljon1101/home_VPS_auto_deploy' }]
  },
  {
    id: 'siteguard',
    title: 'SiteGuard',
    category: 'systems',
    status: { ko: '초기 IoT 소프트웨어 프로토타입', en: 'Early IoT software prototype' },
    summary: { ko: '스마트 안전모를 위한 Java·SQLite 사고 관제 시뮬레이터입니다. 센서와 SOS 이벤트를 모사합니다.', en: 'Java and SQLite incident-monitoring simulator for a smart helmet, including simulated sensor and SOS events.' },
    stack: ['Java 21', 'Swing', 'SQLite', 'ESP32 (planned)'],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/siteguard' }, { label: { ko: '빌드 및 테스트 CI', en: 'Build and test CI' }, url: 'https://github.com/Ismoiljon1101/siteguard/actions/runs/44233651196' }],
    detail: {
      problem: { ko: '현장 장비에서 사고 관련 정보를 수집하고 관제 화면에 표시하고자 했습니다.', en: 'Explored gathering incident information from field equipment for desktop monitoring.' },
      approach: { ko: 'Java Swing 대시보드, SQLite 저장소, 모의 센서 입력 및 SOS 사고 상태 관리를 구현했습니다.', en: 'Implemented Java Swing dashboard, SQLite storage, simulated sensor input and SOS incident state management.' },
      result: { ko: '데스크톱 프로토타입과 빌드·테스트 CI 성공 기록을 공개했습니다.', en: 'Published the desktop prototype and its successful build/test CI run.' },
      limit: { ko: '하드웨어와 산업 현장 운영은 아직 검증하지 않았습니다.', en: 'Hardware and industrial field operation remain unvalidated.' }
    }
  },
  {
    id: 'landas',
    title: 'LANDAS Login UI',
    category: 'software',
    status: { ko: '프론트엔드 구현 프로젝트', en: 'Frontend implementation project' },
    summary: { ko: 'Atomic Design과 기능 단위 구조를 활용해 반응형 로그인·대시보드 UI를 구현했습니다.', en: 'Responsive login and dashboard UI using atomic design and feature-based structure.' },
    stack: ['React', 'TypeScript', 'Vite', 'Zustand', 'Tailwind CSS'],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/superCode' }]
  },
  {
    id: 'nestar',
    title: 'Nestar',
    category: 'software',
    status: { ko: '부동산 UI 프로토타입', en: 'Real-estate UI prototype' },
    summary: { ko: '부동산 매물, 중개인, 커뮤니티 화면을 구현한 Next.js 프론트엔드 프로토타입입니다.', en: 'Next.js frontend prototype with property listing, agent and community screens.' },
    stack: ['Next.js', 'React', 'Apollo GraphQL', 'MUI', 'Sass'],
    links: [{ label: { ko: '개발 브랜치', en: 'Development branch' }, url: 'https://github.com/Ismoiljon1101/nestart-demo/tree/develop' }],
    detail: { limit: { ko: '일부 화면은 데모 데이터와 미완성 모바일 레이아웃을 사용합니다.', en: 'Some screens use demo data and unfinished mobile layouts.' } }
  },
  {
    id: 'wdc-sensors',
    title: 'WDC Sensors',
    category: 'systems',
    status: { ko: '초기 센서 대시보드 UI', en: 'Early sensor dashboard UI' },
    summary: { ko: '센서 데이터 조회 및 시각화를 탐색한 HTML·Angular 대시보드 프로토타입입니다.', en: 'HTML and Angular dashboard prototype exploring sensor-data views and visualization.' },
    stack: ['Angular', 'TypeScript', 'HTML', 'CSS'],
    links: [{ label: { ko: 'Angular 브랜치', en: 'Angular branch' }, url: 'https://github.com/Ismoiljon1101/WDC_Sensors/tree/main-angular' }, { label: { ko: 'HTML 프로토타입', en: 'HTML prototype' }, url: 'https://github.com/Ismoiljon1101/WDC_Sensors/tree/main' }],
    detail: { limit: { ko: '초기 UI와 차트 자리표시자를 포함하며 하드웨어 연동은 검증하지 않았습니다.', en: 'Early UI with chart placeholders; physical sensor integration remains unverified.' } }
  },
  {
    id: 'announcement-maker',
    title: 'MIT18 Announcement Maker',
    category: 'software',
    status: { ko: '초기 웹 유틸리티 · 보관됨', en: 'Early web utility · archived' },
    summary: { ko: '회의 날짜와 참가자 정보를 입력해 공지문을 만드는 작은 웹 도구입니다.', en: 'Small browser utility for generating meeting announcements from dates and participant information.' },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: { ko: '보관된 저장소', en: 'Archived repository' }, url: 'https://github.com/Ismoiljon1101/MIT18-announcement-maker' }]
  }
];
