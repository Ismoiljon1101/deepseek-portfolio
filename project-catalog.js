window.portfolioProjects = [
  {
    id: 'milana',
    title: 'Milana Premium ERP',
    category: 'software',
    status: { ko: '실무 · 계약 개발 · 2026.09–현재', en: 'Professional · contract · Sep 2026–present' },
    featureStatus: { ko: '엔터프라이즈 제조 · 풀스택 AI 엔지니어', en: 'Enterprise manufacturing · full-stack AI engineer' },
    featureSummary: { ko: '자재 구매부터 재고, 생산 계획, 원가, 출하 및 재무까지 연결하는 제조 운영 시스템과 경영진 앱.', en: 'Manufacturing operations across purchasing, inventory, production planning, costing, dispatch and finance, with an executive mobile app.' },
    summary: {
      ko: '3개 생산 공장과 1,500명의 직원이 있는 의류 제조 기업의 ERP 업무 영역을 담당하고, 경영진용 모바일 앱 및 수요 예측 플랫폼을 구현합니다(회사 공개 규모 기준).',
      en: 'I work on manufacturing ERP domains, an executive mobile app and a forecasting platform for a garment manufacturer reporting 1,500 employees across three production plants.'
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'NestJS', 'RabbitMQ', 'Expo'],
    metric: { value: '1,500', ko: '직원 · 생산 공장 3곳 (회사 공개 규모)', en: 'Employees · 3 production plants (company-reported scale)' },
    links: [{ label: { ko: 'Milana Premium 회사 소개', en: 'Milana Premium company profile' }, url: 'https://milanapremium.uz/' }],
    flow: {
      caption: { ko: '제조 ERP · 구조 개요', en: 'Manufacturing ERP · simplified architecture' },
      nodes: [{ ko: '구매·입고', en: 'Purchasing & receipts' }, { ko: '재고·생산 계획', en: 'Inventory & planning' }, { ko: '출하·재무', en: 'Dispatch & finance' }],
      note: { ko: '업무 흐름 개요 · 트랜잭션, 잠금, 재고 정합성', en: 'Workflow overview · transactions, locking and inventory integrity' }
    },
    gallery: [
      { src: { ko: 'assets/projects/milana-order-to-dispatch-ko.webp', en: 'assets/projects/milana-order-to-dispatch-en.webp' }, kind: 'diagram', caption: { ko: '수주부터 출하까지 · 파란색은 담당 영역', en: 'Order to dispatch · blue indicates my work areas' }, alt: { ko: '제조 ERP 전체 업무 흐름', en: 'Manufacturing workflow from order to dispatch' } },
      { src: { ko: 'assets/projects/milana-technical-architecture-ko.webp', en: 'assets/projects/milana-technical-architecture-en.webp' }, kind: 'diagram', caption: { ko: '거래 처리와 재고 원장 아키텍처', en: 'Transaction processing and inventory ledger architecture' }, alt: { ko: 'Next.js, FastAPI, SQLAlchemy 및 PostgreSQL 구조', en: 'Next.js, FastAPI, SQLAlchemy and PostgreSQL architecture' } },
      { src: { ko: 'assets/projects/milana-stock-planning-query-comparison-ko.webp', en: 'assets/projects/milana-stock-planning-query-comparison-en.webp' }, kind: 'diagram', caption: { ko: '재고 계획 조회 개선 · 테스트 데이터', en: 'Reservation-planning query improvement · test data' }, alt: { ko: '재고 계획 SQL 조회 수 비교', en: 'Stock-planning SQL query comparison' } },
      { src: { ko: 'assets/projects/milana-forecast-pilot-pipeline-ko.webp', en: 'assets/projects/milana-forecast-pilot-pipeline-en.webp' }, kind: 'diagram', caption: { ko: '수요 예측 파일럿 · 운영 쓰기 비활성화', en: 'Forecasting pilot · production write path disabled' }, alt: { ko: '수집, 분석, 예측, 추천 및 승인 흐름', en: 'Collect, analyze, forecast, recommend and approve workflow' } }
    ],
    detail: {
      problem: {
        ko: 'Milana Premium은 3개 생산 공장을 운영하며 하루 18,000개 완제품을 생산한다고 공개했습니다. 구매·입고, BOM, 재고, 생산 계획, 원가·재무 업무가 서로 연결된 ERP에서 중복 입고, 재고 예약 및 동시 청구를 안전하게 처리해야 했습니다.',
        en: 'Milana Premium reports three manufacturing plants and 18,000 finished garments per day. Its ERP connects purchasing, receipts, BOM, inventory, production planning, costing and finance, where retries and concurrent operations must preserve inventory and billing integrity.'
      },
      approach: {
        ko: 'FastAPI·SQLAlchemy·PostgreSQL 서비스에서 도메인 경계를 분리하고, 입고 멱등성·행 잠금·잠금 후 재조회로 정합성을 보호했습니다. 자재 예약을 배치 처리해 반복 조회를 줄였으며 Expo 경영진 앱과 RabbitMQ 기반 수요 예측 파일럿의 수집·검토·승인 흐름을 개발했습니다.',
        en: 'Separated domain services in FastAPI/SQLAlchemy/PostgreSQL, using idempotent receipt handling, row locks and reads after locking. Batched material reservation planning to reduce repeated queries, and built an Expo executive app plus collection, review and approval flows for a RabbitMQ-based forecasting pilot.'
      },
      result: {
        ko: '기존 API 및 데이터베이스 계약을 유지하고 대규모 테스트 데이터의 재고 예약 계획 SQL 조회를 280회에서 12회로 줄였습니다. 경영진이 운영 정보를 모바일에서 확인할 수 있는 앱을 구현했습니다.',
        en: 'Preserved API and database contracts while reducing reservation-planning SQL statements from 280 to 12 on a large test dataset. Implemented the executive mobile application for operations visibility.'
      },
      limit: {
        ko: '직원 수와 일일 생산량은 회사 공개 정보이며 ERP 사용자 수 또는 처리량을 의미하지 않습니다. 계획 조회 개선은 테스트 데이터 기준이고 예측 파일럿의 운영 쓰기 기능은 비활성화되어 있습니다.',
        en: 'Headcount and garment output are corporate figures reported by Milana, not measured ERP users or system throughput. Query improvements use test data and the forecasting pilot has production writes disabled.'
      }
    }
  },
  {
    id: 'posboss',
    title: 'PosBoss',
    category: 'systems',
    status: { ko: '매장 도입 · 제품 개발 · 2025.12–현재', en: 'Restaurant deployment · product owner · Dec 2025–present' },
    featureStatus: { ko: '매장 운영 시스템 · 제품 설계 및 개발', en: 'Restaurant operations platform · product owner' },
    featureSummary: { ko: '고객·직원·관리자 앱부터 매장 로컬 서버, 주방 프린터, 클라우드 노드 관리 및 단계적 소프트웨어 배포까지 연결한 식당 운영 플랫폼.', en: 'A restaurant operating platform spanning three role-specific apps, an on-premises server, kitchen printers and a cloud control plane for node management and staged software releases.' },
    summary: {
      ko: '고객 QR 주문, 직원용 주문 및 테이블 관리, 식당 관리자 앱, LAN 프린터 및 중앙 클라우드 관제를 연결한 로컬 퍼스트 레스토랑 운영 플랫폼입니다. 클라우드 관제는 식당 노드 등록, 라이선스 수명주기, 상태 모니터링 및 단계적 업데이트를 지원합니다.',
      en: 'A local-first restaurant operating platform with separate guest, waiter and restaurant-admin apps, LAN printers and Mission Control, a cloud console for node registration, licensing, health monitoring and staged software updates.'
    },
    stack: ['NestJS', 'Bun', 'SQLite', 'Drizzle', 'React', 'Socket.IO', 'MongoDB', 'NSIS', 'ESC/POS', 'KSNET'],
    metric: { value: '6,000+', ko: '초기 도입 누적 주문 (자체 집계)', en: 'Orders in initial deployment (self-reported)' },
    image: { src: 'assets/projects/posboss-live-admin-menu.webp', alt: { ko: 'Big Brothers Burger에서 운영 중인 PosBoss 메뉴 관리 화면', en: 'Live PosBoss menu-management interface at Big Brothers Burger' }, kind: 'landscape', caption: { ko: 'Big Brothers Burger 운영 화면 · 이중 언어 메뉴 및 상품 검색', en: 'Live restaurant admin · bilingual menu catalog and item search' } },
    gallery: [
      { src: 'assets/projects/posboss-live-guest-category.webp', kind: 'portrait', caption: { ko: '운영 중인 고객 메뉴 · 카테고리 선택 및 실시간 상품 목록', en: 'Live guest menu · category filtering and current catalog' }, alt: { ko: 'PosBoss 고객 메뉴의 패스트푸드 카테고리', en: 'PosBoss guest Fast Food category' } },
      { src: 'assets/projects/posboss-live-waiter-category.webp', kind: 'portrait', caption: { ko: '운영 중인 직원 앱 · 카테고리 선택 및 주문 입력 제어', en: 'Live waiter app · category filtering and order-entry controls' }, alt: { ko: 'PosBoss 직원용 메뉴 카테고리 화면', en: 'PosBoss waiter category and order-entry interface' } },
      { src: 'assets/projects/posboss-live-guest-detail.webp', kind: 'portrait', caption: { ko: '운영 중인 상품 상세 · 추가 옵션과 수량 선택', en: 'Live product detail · add-ons and quantity selection' }, alt: { ko: '버거 상품 상세와 추가 옵션 선택 인터페이스', en: 'Burger product detail and add-on selection interface' } },
      { src: 'assets/projects/posboss-live-waiter-menu.webp', kind: 'portrait', caption: { ko: '운영 중인 직원 앱 · 한국어 메뉴, 검색 및 상품 관리 제어', en: 'Live waiter app · Korean menu, search and item controls' }, alt: { ko: '직원용 PosBoss 전체 상품 목록', en: 'PosBoss waiter full menu catalog' } },
      { src: 'assets/projects/posboss-live-mission-updates-redacted.webp', kind: 'landscape', caption: { ko: 'Mission Control · 카나리아 검증 및 단계적 릴리스 관리 (운영 값 가림 처리)', en: 'Mission Control · canary verification and staged release management (operational values redacted)' }, alt: { ko: '카나리아 및 안정 채널을 제공하는 PosBoss 업데이트 화면', en: 'PosBoss release control with canary and stable update channels' } },
      { src: 'assets/projects/posboss-live-mission-overview-redacted.webp', kind: 'landscape', caption: { ko: 'Mission Control · 노드 등록, 상태 및 갱신 모니터링 (운영 값 가림 처리)', en: 'Mission Control · node registration, health and renewal monitoring (operational values redacted)' }, alt: { ko: 'PosBoss 클라우드 노드 상태 관제 화면', en: 'PosBoss cloud node monitoring dashboard' } },
      { src: 'assets/projects/posboss-live-guest-catalog.webp', kind: 'portrait', caption: { ko: '운영 중인 고객 메뉴 · 인기 상품 및 품절 상태 표시', en: 'Live guest menu · popular items and availability' }, alt: { ko: 'PosBoss 고객 상품 목록 및 품절 표시', en: 'PosBoss customer catalog with availability state' } },
      { src: 'assets/projects/posboss-staff-floor.webp', kind: 'portrait', caption: { ko: '직원용 매장 테이블 배치 및 주문 진입 화면 · 기존 공개 데모', en: 'Staff floor plan and order entry · previously published demo' }, alt: { ko: 'PosBoss 직원용 테이블 배치 화면', en: 'PosBoss staff floor-plan interface' } },
      { src: 'assets/projects/posboss-live-admin-categories.webp', kind: 'landscape', caption: { ko: '운영 중인 관리자 화면 · 다국어 메뉴 그룹 관리', en: 'Live restaurant admin · bilingual category management' }, alt: { ko: 'PosBoss 다국어 메뉴 카테고리 관리 화면', en: 'PosBoss bilingual category administration' } },
      { src: 'assets/projects/posboss-owner-redacted.webp', kind: 'landscape', caption: { ko: '기존 공개 관리자 주문 관리 화면 · 운영 값 가림 처리', en: 'Previously published order management · operational values redacted' }, alt: { ko: '관리자 주문 관리 화면 · 운영 데이터 가림 처리', en: 'PosBoss order management, operational values redacted' } }
    ],
    links: [{ label: { ko: 'Big Brothers Burger 운영 중인 고객 메뉴', en: 'Open the live Big Brothers Burger guest menu' }, url: 'https://bigbrothers.uz/menu/' }],
    detail: {
      problem: {
        ko: '기존 PC와 프린터를 사용하는 식당에 인터넷 장애 중에도 주문을 처리할 수 있는 시스템이 필요했습니다.',
        en: 'A restaurant needed to keep taking orders through internet outages with its existing PC and printer.'
      },
      approach: {
        ko: 'Bun·NestJS 로컬 서버와 SQLite를 매장에 배치해 직원·관리자·고객 PWA를 연결했습니다. Socket.IO 실시간 상태 동기화, ESC/POS 프린터 검색과 오류 처리, Windows TCP 연결 시간 제한, 설치 파일 및 MongoDB 기반 클라우드 라이선스 관리를 구축했습니다. 중앙 관제는 노드 수명주기, 하트비트, 카나리아와 안정 채널의 버전 및 배포 상태를 추적합니다. 기존 공개 기록에는 KSNET 카드 승인 연동도 포함됩니다.',
        en: 'Deployed a Bun/NestJS and SQLite server on the restaurant network, connecting waiter, manager and guest PWAs. Built real-time Socket.IO updates, ESC/POS printer discovery and error handling, Windows TCP connection deadlines, a Windows installer and a MongoDB-backed cloud licensing service. Mission Control tracks node lifecycle and heartbeats, with canary and stable release channels and per-node update status. Published engineering evidence also documents KSNET card-approval integration.'
      },
      result: {
        ko: '초기 QR 주문 POS는 실제 식당에서 초기 몇 달간 6,000건 이상의 주문을 처리했습니다(자체 집계). Big Brothers Burger에서 현재 고객 메뉴, 직원용 카테고리 필터 및 테이블 화면, 관리자 메뉴 및 카테고리 관리, 중앙 관제의 노드 목록 및 릴리스 추적 화면을 확인했습니다. 후속 PosBoss는 기존 매장 PC와 LAN 프린터를 활용하는 배포 모델을 제공합니다.',
        en: 'The initial QR POS deployment handled more than 6,000 orders in its first months (self-reported). Verified the live Big Brothers Burger guest catalog and product options, authenticated waiter floor and menu filtering, restaurant-admin catalog management, and the central control plane’s node registry and release-tracking interface. The rebuilt PosBoss supports deployment on existing store PCs and LAN printers.'
      },
      limit: {
        ko: '누적 주문 수는 초기 도입 자체 집계입니다. 운영 화면은 읽기 전용으로 확인했으며 클라우드 관제의 운영 값은 가렸습니다. 기존 직원 테이블 배치 및 관리자 주문 화면은 기존 공개 기록입니다. 주문·결제 및 업데이트 배포는 검증 범위에 포함되지 않았습니다.',
        en: 'The order count is self-reported from the initial deployment. Live app and control-plane screens were captured during read-only verification, with operational values redacted where needed. Historical floor and order-management screenshots are labeled. Order, payment and release-rollout execution were outside this check.'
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
    featureStatus: { ko: '유료 고객 · 멀티벤더 커머스', en: 'Paid client · multi-vendor commerce' },
    featureSummary: { ko: '독립 입점 매장의 재고, 가격, 주문 권한을 연결하는 다국어 식료품 마켓플레이스.', en: 'A multilingual grocery marketplace connecting independent vendors, product inventory, pricing and order permissions.' },
    highlight: { ko: '매장별 권한과 재고를 분리한 멀티테넌시', en: 'Vendor-isolated inventory, prices and access control' },
    image: { src: 'assets/pasar-mobile.jpg', alt: { ko: 'PasarHalal 모바일 쇼핑 화면', en: 'PasarHalal mobile storefront' }, kind: 'portrait', caption: { ko: '기존 제품 공개 화면 · 쇼핑 및 입점 매장', en: 'Previously published shopper catalog and partner stores' } },
    gallery: [
      { src: { ko: 'assets/projects/pasar-authorization-ko.webp', en: 'assets/projects/pasar-authorization-en.webp' }, kind: 'diagram', caption: { ko: '매장 간 주문 데이터 접근을 분리하는 권한 검증 흐름', en: 'Authorization flow protecting order data across vendors' }, alt: { ko: '로그인, 역할, 주문 소유권 검증 흐름', en: 'Signed-in status, role and order-ownership checks' } }
    ],
    detail: {
      problem: {
        ko: '여러 소규모 할랄 매장의 상품을 한 곳에서 구매하면서 입점 매장별 가격과 재고를 독립적으로 관리해야 했습니다.',
        en: 'Customers needed one marketplace while independent vendors retained control of their own prices and inventory.'
      },
      approach: {
        ko: 'NestJS API, Next.js 입점 매장 대시보드와 고객용 모바일 PWA를 구현했습니다. 입점 매장별 상품 재고와 가격을 분리하고, 주문 조회에 역할 및 주문 소유권 검증을 적용했습니다. 다국어 상품 콘텐츠와 서버 측 인덱스 기반 검색·필터링을 구현했습니다.',
        en: 'Owned the NestJS API, Next.js vendor dashboard and shopper PWA. Kept product stock and pricing scoped to each vendor, enforced role and order ownership checks, and built multilingual product content with server-side indexed search and filtering.'
      },
      result: {
        ko: '유료 고객에게 실제 서비스로 납품했습니다. 출시 후 발견된 객체 단위 권한 문제를 수정하여 매장 간 주문 접근을 보호했습니다.',
        en: 'Delivered the marketplace for a paying client and hardened cross-store order authorization after identifying and fixing object-level access issues post-launch.'
      },
      limit: { ko: '공개 쇼핑몰 터널은 현재 접속이 되지 않아 새 운영 검증은 완료되지 않았습니다.', en: 'The public storefront tunnel is currently unavailable; fresh live operation was not verified.' }
    }
  },
  {
    id: 'medaccess',
    title: 'MedAccess AI',
    category: 'ai',
    status: { ko: '연구 프로토타입 · 5인 팀 리드', en: 'Research prototype · team of five' },
    featureSummary: { ko: '음성 질의, 임상 문서 검색, 로컬 이미지 추론.', en: 'Voice queries, clinical document retrieval and local image inference.' },
    featureStatus: { ko: '멀티모달 AI 연구 · 5인 팀 리드', en: 'Multimodal AI research · team lead' },
    highlight: { ko: '음성·임상 문서·로컬 영상 추론 통합', en: 'Voice, evidence retrieval and local image inference' },
    summary: {
      ko: '음성 질의와 임상 문서 검색, 로컬 이미지 판독을 연결한 임상 의사결정 지원 연구 프로토타입입니다.',
      en: 'Clinical decision-support research prototype combining voice queries, clinical document retrieval and local image inference.'
    },
    stack: ['Python', 'FastAPI', 'React', 'Express', 'BM25', 'ONNX', 'OpenRouter'],
    image: { src: 'assets/projects/medaccess-report-upload.webp', alt: { ko: 'MedAccess AI 임상 포털 · 합성 테스트 이미지', en: 'MedAccess AI clinician portal with synthetic test image' }, kind: 'landscape', caption: { ko: '임상 포털 이미지 업로드 · 합성 테스트 데이터', en: 'Clinician report upload · synthetic demo data' } },
    gallery: [
      { src: 'assets/projects/medaccess-welcome.webp', kind: 'portrait', caption: { ko: '환자용 모바일 시작 화면 · 로컬 데모', en: 'Patient mobile onboarding · local demo' }, alt: { ko: 'MedAccess 모바일 앱 시작', en: 'MedAccess mobile app onboarding' } },
      { src: 'assets/projects/medaccess-voice.webp', kind: 'portrait', caption: { ko: '음성 녹음 인터페이스 · 합성 마이크 입력', en: 'Voice recording interface · synthetic microphone input' }, alt: { ko: '음성 녹음 중인 모바일 화면', en: 'Mobile voice recording state' } },
      { src: 'assets/projects/medaccess-image-guide.webp', kind: 'portrait', caption: { ko: '의료 이미지 입력 유형 및 촬영 안내', en: 'Image-input type selection and capture guidance' }, alt: { ko: '이미지 업로드 안내', en: 'Medical image upload guidance' } },
      { src: 'assets/projects/medaccess-triage-intake.webp', kind: 'portrait', caption: { ko: '응급 여부 입력 화면 · 모의 테스트 문장', en: 'Emergency intake screen · synthetic test input' }, alt: { ko: '응급 여부 입력 화면', en: 'Emergency intake form' } },
      { src: 'assets/projects/medaccess-clinic.webp', kind: 'landscape', caption: { ko: '의료진용 포털 · 환자 데이터 없음', en: 'Clinician workspace · no patient records' }, alt: { ko: '의료진용 대시보드', en: 'Clinician portal dashboard' } },
      { src: 'assets/projects/medaccess-clinic-triage.webp', kind: 'landscape', caption: { ko: '의료진용 응급 분류 입력 · 모의 생체 데이터', en: 'Clinician triage intake · synthetic vitals' }, alt: { ko: '의료진용 분류 입력 폼', en: 'Clinician triage input form' } }
    ],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/MedAccess-AI' }],
    detail: {
      problem: {
        ko: '의료 참고 자료 접근성이 낮은 환경에서 보건 인력이 근거와 함께 정보를 확인할 수 있어야 했습니다.',
        en: 'Health workers in underserved settings need easier access to reference material with supporting evidence.'
      },
      approach: {
        ko: '환자·의료진 React PWA를 하나의 Express·Zod API로 연결하고, BM25 기반 31개 임상 문서의 근거를 SSE로 LLM 생성 전에 전달했습니다. Python 영상 추론 서비스에는 이미지 바이트를 전달하고 모델 응답에는 구조화된 텍스트 결과만 전달하도록 경계를 분리했습니다. 음성·채팅 세션 연속성, 예약 시간대 검증, 외부 제공자 오류 처리와 의뢰 기록 통합을 개발했습니다.',
        en: 'Connected two React PWAs through an Express/Zod API. Streamed BM25 citations from 31 clinical documents via SSE before LLM tokens. Isolated image bytes in a Python inference sidecar and passed structured text findings to the language model. Implemented voice-to-chat session continuity, slot-aware booking validation, provider failure handling and clinic referral integration.'
      },
      result: {
        ko: '5인 팀을 이끌어 환자 모바일 앱과 의료진 포털을 연결했습니다. 로컬 실행에서 임상 문서 검색 및 합성 영상의 추론 API 실행을 검증했습니다. ISIC 홀드아웃 피부 병변 이미지 1,511장에 대해 top-1 74.2%, top-3 96.6%의 오프라인 평가 결과를 기록했습니다.',
        en: 'Led a five-person team connecting the patient mobile experience with a clinician portal. A local run verified clinical-document retrieval and image inference API execution on a synthetic pattern. The offline held-out evaluation recorded 74.2% top-1 and 96.6% top-3 on 1,511 ISIC skin lesion images.'
      },
      limit: {
        ko: '데이터셋 기반 오프라인 평가입니다. 로컬 캡처는 합성 데이터의 입력 및 검색 흐름을 검증했으며 외부 모델 제공자 및 임상 사용은 해당 세션에서 검증하지 않았습니다.',
        en: 'Evidence is an offline dataset evaluation. The local capture verified input and retrieval workflows with synthetic data; external model providers and clinical use were not validated in that session.'
      }
    }
  },
  {
    id: 'fishlinic',
    title: 'Fishlinic',
    category: 'systems',
    status: { ko: 'IoT 캡스톤 · 4인 팀 리드', en: 'IoT capstone · team of four' },
    featureSummary: { ko: '센서 데이터, 실시간 모바일 모니터링, 예측 서비스와 사람 승인 기반 장비 제어를 연결하는 IoT 시스템.', en: 'An IoT system connecting sensor data, real-time mobile monitoring, a prediction service and human-approved device control.' },
    highlight: { ko: '센서 → 실시간 API → 모바일 → 승인 기반 제어', en: 'Sensor data → real-time API → mobile → guarded control' },
    summary: {
      ko: '스마트 수족관의 센서 데이터와 모바일 앱을 연결하고 실제 조작 전 사람의 승인을 받는 AI 에이전트를 구현했습니다.',
      en: 'Smart aquarium prototype with sensor data, a mobile app and an AI agent that requires approval before actuator writes.'
    },
    stack: ['NestJS', 'Expo', 'FastAPI', 'Arduino', 'WebSocket', 'Ollama'],
    image: { src: 'assets/projects/fishlinic-dashboard.webp', alt: { ko: 'Fishlinic 수족관 모니터링 · 시뮬레이션 데이터', en: 'Fishlinic monitoring app with simulated sensor readings' }, kind: 'portrait', caption: { ko: '수질 대시보드 · 시뮬레이션 센서 데이터', en: 'Water-quality dashboard · simulated sensor data' } },
    gallery: [
      { src: 'assets/projects/fishlinic-history.webp', kind: 'portrait', caption: { ko: '센서 데이터 이력 및 실시간 수질 값 · 시뮬레이션', en: 'Sensor history and water-quality readings · simulation' }, alt: { ko: '센서 이력 화면', en: 'Sensor history timeline' } },
      { src: 'assets/projects/fishlinic-controls.webp', kind: 'portrait', caption: { ko: '장비 제어와 예약 설정 화면 · 장비 연결 없음', en: 'Device control and scheduling interface · hardware disconnected' }, alt: { ko: '수족관 장비 제어 및 예약', en: 'Aquarium controls and scheduling' } },
      { src: 'assets/projects/fishlinic-approval.webp', kind: 'portrait', caption: { ko: '사람 승인 UI · 시뮬레이션 데이터와 로컬 모델 모사 입력', en: 'Human approval gate · simulated sensors and local model fixture' }, alt: { ko: 'AI 제안에 대한 취소 및 승인 화면', en: 'AI-proposed action with cancel and confirm controls' } },
      { src: 'assets/projects/fishlinic-settings.webp', kind: 'portrait', caption: { ko: '사용자 승인 모드 및 모니터링 설정', en: 'Operator approval mode and monitoring settings' }, alt: { ko: 'AI 에이전트 승인 모드 설정', en: 'AI agent approval-mode settings' } },
      { src: 'assets/projects/fishlinic-alerts.webp', kind: 'portrait', caption: { ko: '시뮬레이션 수질 경보', en: 'Simulated water-quality alert' }, alt: { ko: '수질 경고 알림', en: 'Water-quality warning' } },
      { src: 'assets/projects/fishlinic-devices.webp', kind: 'portrait', caption: { ko: '장비 상태 및 모니터링 화면 · 시뮬레이션', en: 'Device status and monitoring view · simulation' }, alt: { ko: '수족관 장비 상태 대시보드', en: 'Aquarium device status dashboard' } }
    ],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/capstone_aquarium_sejong' }],
    detail: {
      problem: {
        ko: '수질 변화는 사람이 계속 화면을 보지 않아도 감지해야 하며, AI가 승인 없이 장비를 제어하면 안 됩니다.',
        en: 'Water-quality drift needs proactive monitoring, with safeguards against unapproved equipment control.'
      },
      approach: {
        ko: 'Arduino·시리얼 센서 데이터와 NestJS API 및 WebSocket을 연결하고 Expo 앱과 FastAPI 예측 서비스를 설계했습니다. 모니터링 조회와 장비 제어를 분리하여 에이전트의 실제 장비 변경은 사람의 승인을 거치도록 설계했습니다.',
        en: 'Connected Arduino/serial sensor data with a NestJS API and WebSocket updates, and designed an Expo app and FastAPI predictor. Separated observation from actuator writes, requiring human confirmation before the AI agent can change equipment.'
      },
      result: {
        ko: '4인 캡스톤 팀에서 백엔드·모바일·에이전트 개발을 주도하고 프로토타입의 통합 흐름을 검증했습니다.',
        en: 'Led backend, mobile and agent development in a four-person capstone team and demonstrated the prototype integration flow.'
      },
      limit: {
        ko: '캡처는 NestJS와 SQLite에서 시뮬레이션 센서 데이터를 구동한 로컬 앱입니다. 결정적 모델 모사 입력으로 승인 대기 흐름을 시연했으며 실제 장비를 조작하지 않았습니다. 실제 장비, 카메라, 외부 예측 모델은 연결하지 않았습니다.',
        en: 'The captured app ran locally on NestJS and SQLite with simulated sensor readings. A deterministic model fixture demonstrated the pending-action approval gate without actuating equipment. Physical hardware, cameras and external prediction models were disconnected.'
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
    highlight: { ko: '정책 검증, 주문 권한, 상담원 인계', en: 'Policy validation, order authorization and human handoff' },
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
        ko: '주문 조회와 변경 작업을 구분하고 입력, 도구 호출, 응답, 감사 기록을 검증했습니다. 권한이 없거나 위험한 요청은 상담원에게 인계하도록 설계했습니다.',
        en: 'Separated order lookup from mutations, validating inputs, tool calls, response content and audit records. Escalated unauthorized, risky or complex cases to human agents.'
      },
      result: {
        ko: '모의 주문 데이터를 기반으로 지원 요청의 정책 준수와 도구 호출 흐름을 검증했습니다.',
        en: 'Demonstrated policy-bound support workflows and guarded tool calls using fixture orders.'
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
    showInIndex: false,
    title: 'Journal',
    category: 'ai',
    status: { ko: '개인 도구 · OCR', en: 'Personal OCR tool' },
    summary: { ko: '손글씨 일기를 두 OCR 엔진으로 판독하고 불일치 부분을 확인해 Markdown으로 저장하는 도구입니다.', en: 'Handwritten diary OCR tool comparing two engines, flagging disagreements for review and saving Markdown.' },
    stack: ['TypeScript', 'NestJS', 'Surya OCR', 'Raspberry Pi']
  },
  {
    id: 'pizza',
    showInIndex: false,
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
    showInIndex: false,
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
    status: { ko: '의료기기 멀티링구얼 마켓플레이스 · 프론트엔드', en: 'Multilingual medical-equipment marketplace · frontend development' },
    summary: { ko: '지역, 장비 유형, 상태, 수량 등 다양한 필터로 전문 의료 장비를 탐색하는 다국어 마켓플레이스 프론트엔드입니다.', en: 'A multilingual marketplace frontend for discovering specialist medical equipment by region, equipment type, condition and quantity.' },
    featureSummary: { ko: 'Next.js와 Apollo GraphQL로 구현한 의료 장비 검색, 목록, 지역별 탐색 및 다국어 화면.', en: 'Medical-equipment discovery, regional filters and localized catalog interfaces built with Next.js and Apollo GraphQL.' },
    highlight: { ko: 'GraphQL 기반 복합 검색·필터링 및 다국어 UI', en: 'GraphQL catalog filtering and multilingual interface' },
    stack: ['Next.js', 'React', 'Apollo GraphQL', 'MUI', 'i18next'],
    image: { src: 'assets/projects/meditech-catalog.webp', alt: { ko: 'Meditech 장비 카탈로그 · 과거 공개 데모', en: 'Meditech equipment catalog from historical recorded demo' }, kind: 'landscape', caption: { ko: '장비 카탈로그·복합 필터 · 2025년 공개 데모', en: 'Equipment catalog and structured filters · 2025 recorded demo' } },
    gallery: [
      { src: 'assets/projects/meditech-discovery.webp', kind: 'landscape', caption: { ko: '장비 검색 진입 화면 · 2025년 공개 데모', en: 'Equipment discovery entry screen · 2025 recorded demo' }, alt: { ko: 'Meditech 의료 장비 검색 화면', en: 'Meditech equipment discovery screen' } },
      { src: 'assets/projects/meditech-location.webp', kind: 'landscape', caption: { ko: '지역 선택 및 인기 장비 탐색 · 2025년 공개 데모', en: 'Regional selection and trending equipment · 2025 recorded demo' }, alt: { ko: '한국 지역별 의료 장비 탐색', en: 'Medical equipment browsing by Korean region' } }
    ],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/meditech-next' }],
    detail: {
      problem: { ko: '의료 장비를 지역, 유형, 상태와 옵션에 따라 효율적으로 탐색할 수 있는 인터페이스가 필요했습니다.', en: 'Equipment discovery needed a structured catalog with filtering by region, type, condition and options.' },
      approach: { ko: 'Next.js와 Apollo GraphQL의 카탈로그 조회, 검색·정렬·페이지 처리 상태, 장비 상세 조회와 관련 상품, i18next 기반 다국어 화면을 구현했습니다.', en: 'Implemented Next.js/Apollo GraphQL catalog queries, search, sorting and pagination state, equipment detail and related-item queries, and i18next localization.' },
      result: { ko: '공개 데모 영상에서 장비 탐색, 지역 선택, 복합 필터 및 목록 화면을 확인할 수 있습니다.', en: 'The published historical demo shows equipment discovery, location selection, structured filters and catalog results.' },
      limit: { ko: '이미지는 2025년 공개 데모 영상에서 추출한 기록입니다. 현재 서비스에 연결한 실행 검증은 완료되지 않았습니다.', en: 'Images are from the 2025 published demo recording. Current live availability has not been verified.' }
    }
  },
  {
    id: 'memo-ai',
    showInIndex: false,
    title: 'Memo AI',
    category: 'software',
    status: { ko: 'HackSeoul · 제품 소개 웹사이트', en: 'HackSeoul · product landing page' },
    summary: { ko: '제품 소개용 반응형 랜딩 페이지와 컨테이너 상태 확인 구성을 구현했습니다.', en: 'Responsive product landing page with container health-check configuration.' },
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Motion', 'Docker'],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/memo-ai_landing-page' }, { label: { ko: '해커톤 프로젝트', en: 'Hackathon project' }, url: 'https://github.com/Ismoiljon1101/Angel_hack-hackseoul' }]
  },
  {
    id: 'url-checker',
    showInIndex: false,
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
    showInIndex: false,
    title: 'LANDAS Login UI',
    category: 'software',
    status: { ko: '프론트엔드 구현 프로젝트', en: 'Frontend implementation project' },
    summary: { ko: 'Atomic Design과 기능 단위 구조를 활용해 반응형 로그인·대시보드 UI를 구현했습니다.', en: 'Responsive login and dashboard UI using atomic design and feature-based structure.' },
    stack: ['React', 'TypeScript', 'Vite', 'Zustand', 'Tailwind CSS'],
    links: [{ label: { ko: '공개 저장소', en: 'Public repository' }, url: 'https://github.com/Ismoiljon1101/superCode' }]
  },
  {
    id: 'nestar',
    showInIndex: false,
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
    showInIndex: false,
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
    showInIndex: false,
    title: 'MIT18 Announcement Maker',
    category: 'software',
    status: { ko: '초기 웹 유틸리티 · 보관됨', en: 'Early web utility · archived' },
    summary: { ko: '회의 날짜와 참가자 정보를 입력해 공지문을 만드는 작은 웹 도구입니다.', en: 'Small browser utility for generating meeting announcements from dates and participant information.' },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: { ko: '보관된 저장소', en: 'Archived repository' }, url: 'https://github.com/Ismoiljon1101/MIT18-announcement-maker' }]
  }
];
