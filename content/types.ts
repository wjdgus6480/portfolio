/** operating = 공개 배포는 아니지만 실제 업무에 매일 쓰는 상태 */
export type ProjectStatus = "live" | "pilot" | "in-progress" | "operating" | "archived";

export type ProjectKind = "web" | "ai";

/**
 * 홈 카드 도식형 그림. title(왼쪽 위)과 note(오른쪽 위)는 모든 카드가 같은 자리에 쓴다.
 * alt는 그림 전체를 설명하는 문장. 숫자는 근거가 있는 값만 쓰고, 가상 자료면 note에 밝힌다
 */
export type ProjectCover = { alt: string; title: string; note?: string } & (
  | { type: "steps"; steps: { icon: "person" | "rule" | "ai" | "approve"; label: string; sub: string }[] }
  | { type: "compare"; rows: { label: string; value: string; amount: number }[] }
  | { type: "bars"; values: number[] }
  | { type: "gates"; gates: { tone: "green" | "yellow" | "red"; label: string; sub: string }[] }
  | { type: "files"; from: string; files: string[] }
);

export type ProjectLinks = {
  github?: string;
  demo?: string;
  /** 프로그램이 실제로 운영하는 블로그 등 결과물 주소 */
  blog?: string;
};

/** 원본 비율을 그대로 보여 줄 결과 이미지. src는 public/ 기준 경로 */
export type OutputImage = { src: string; alt: string; caption: string; width: number; height: number };

/** 3C 분석. insight는 "그래서 이 빈틈을 노린다"는 차별점 한 줄. */
export type MarketAnalysis = {
  customer: string[];
  competitor: { name: string; limit: string }[];
  company: string[];
  insight: string;
};

/** 시스템 구조도의 구성 요소 하나. 누르면 역할 · 기술 · 고민한 점과 연결된 트러블슈팅이 펼쳐진다. */
export type SystemNode = {
  id: string;
  /** 구조도 아이콘: client 화면 · server 서버 · logic 핵심 로직 · db 저장소 · external 외부 API · job 예약 작업 · person 사람 · file 파일 */
  kind: "client" | "server" | "logic" | "db" | "external" | "job" | "person" | "file";
  label: string;
  /** 이름 아래 작은 글씨 (코드 위치 · 실행 환경 등) */
  sub?: string;
  role: string;
  tech: string[];
  /** 설계하면서 고민한 점 */
  concerns: string[];
};

/**
 * 시스템 구조도. 위에서 아래로 쌓이는 층(예: Frontend → Backend · API → Database)과
 * 층 사이의 연결(내려가는 요청 · 올라오는 응답)로 데이터가 나갔다 돌아오는 길을 보여 준다.
 * links[i]는 tiers[i]와 tiers[i + 1] 사이. 문구 앞에 ① ② 같은 순서 번호를 붙인다.
 * feed는 맨 아래 층으로 미리 데이터를 채워 넣는 흐름(예: 매일 수집 → DB).
 */
export type SystemDiagram = {
  nodes: SystemNode[];
  tiers: { label: string; sub?: string; nodes: string[] }[];
  /** protocol = 화살표 위 짧은 기술 표시 (예: "HTTPS · JSON", "SQL") */
  links: { down: string; up?: string; protocol?: string }[];
  feed?: { label: string; nodes: string[]; up: string; protocol?: string };
};

/** 실행 단계를 맡는 주체: person 사람 · rule 정해진 규칙의 프로그램 · ai AI 모델 · service 외부 서비스 */
export type RunLane = "person" | "rule" | "ai" | "service";

/** 일 하나가 실행되는 순서. 실제 코드의 순서와 조건만 쓰고, 어디까지 실행해 봤는지 state에 밝힌다. */
export type RunScenario = {
  id: string;
  label: string;
  summary: string;
  state: string;
  steps: {
    id: string;
    lane: RunLane;
    label: string;
    /** 실제로 맡는 도구나 사람 */
    by: string;
    /** 언제 시작하나 · 무엇을 하나 · 언제 멈추나 */
    starts: string;
    does: string;
    stops: string;
    /** 다음 단계로 넘기는 것 (12자 안팎). 마지막 단계는 끝나면 남는 것을 문장으로 쓴다 */
    gives: string;
  }[];
};

/** 트러블슈팅 한 건. node는 SystemDiagram의 구성 요소 id로, 구조도와 서로 연결된다. */
export type TroubleCase = {
  id: string;
  node: string;
  title: string;
  /** 무슨 일이 일어났나 */
  symptom: string;
  /** 원인을 어떻게 찾았고 무엇이었나 */
  cause: string;
  /** 어떻게 고쳤나 */
  fix: string;
  /** 다시 안 생기게 무엇을 남겼나 (근거가 있을 때만) */
  prevent?: string;
};

/**
 * 상세 페이지 섹션. 문자열 배열은 짧은 항목 목록으로 표시되며, 비어 있으면 화면에서 숨겨진다.
 * 한 항목은 한두 줄 이내로 쓴다.
 */
export type ProjectDetail = {
  /** 헤더 아래 숫자 띠. 예: { value: "105", label: "자동 테스트" } */
  metrics?: { value: string; label: string }[];
  /** 첫 화면 요약: 문제 · 내 역할 · 결과 · 한계 */
  brief?: { label: string; value: string }[];
  /** 직접 한 일과 AI가 한 일을 나눠 적는다 */
  ownership?: { label: string; value: string }[];
  /** 시연 영상. 소리가 없으면 caption에 밝힌다 */
  video?: { src: string; poster: string; label: string; caption: string };
  /** AI 활용 방식 (3~4개). 헤더·metrics 바로 다음, 첫 화면 안에 표시된다. decisions와 겹치면 요약만 쓴다. */
  aiUsage?: { title: string; desc: string }[];
  /** 모델 선정 실험 결과 표. 근거 문서가 있는 실험만 쓴다. */
  modelEval?: { rows: { model: string; result: string; adopted?: boolean; reason: string }[]; note?: string };
  /** 고쳐 온 과정을 순서대로. 측정 기록이 있는 것만 쓴다 */
  improvements?: { title: string; problem: string; change: string; result: string }[];
  /** 다른 환경(회사 내부망 등)에서 필요한 것과 비교. todo에는 아직 해보지 않은 것을 숨기지 않고 적는다 */
  readiness?: { need: string; done: string; todo: string }[];
  /** 타깃·목표. 예: { label: "타깃", value: "..." } */
  target?: { label: string; value: string }[];
  market?: MarketAnalysis;
  beforeAfter?: { before: string[]; after: string[] };
  /** 사용 흐름 단계 */
  flow?: string[];
  /** 실제 화면 캡처. src는 public/ 기준 경로, 세로형 모바일 화면 기준 */
  screens?: { src: string; alt: string; caption: string }[];
  /** PC 화면 캡처(관리자 화면 등). 가로형이라 screens와 따로 둔다. */
  wideScreens?: OutputImage[];
  /** 처리 파이프라인 단계 (화살표로 이어서 표시) */
  architecture?: string[];
  /** 일 하나가 실행되는 순서를 단계별로 보여 주는 흐름도 */
  runFlows?: RunScenario[];
  /** 누를 수 있는 시스템 구조도. troubleshooting과 node id로 연결된다. */
  system?: SystemDiagram;
  /** 문제 → 원인 → 해결 → 재발 방지. 근거(커밋 · 문서)가 있는 사례만 쓴다. */
  troubleshooting?: TroubleCase[];
  /** 기술 결정과 이유 */
  decisions?: { decision: string; why: string }[];
  /** 테스트·품질: 숫자 + 짧은 설명. 확인되지 않은 숫자는 metrics에서 뺀다. */
  testing?: { metrics?: { value: string; label: string }[]; items: string[] };
  /** 참고 자료: 무엇을 어디에 어떻게 썼는지와 이용 조건 */
  references?: { name: string; use: string; license?: string; href?: string }[];
  /** 한계와 다음 단계 */
  limits?: string[];
  /** 추후 계획. 한 단계는 짧은 제목 + 한 줄 설명 */
  roadmap?: { title: string; desc: string }[];
  /** 생성형 AI 결과물: AI가 쓴 명세(코드)와 그것으로 만든 이미지, 그 밖의 결과 이미지 */
  aiOutput?: {
    spec: string;
    specCaption: string;
    result: OutputImage;
    more?: OutputImage[];
  };
  /** 분석·측정 구성: 도구(또는 화면)와 무엇을 재는지 */
  analytics?: { decision: string; why: string }[];
  /** AARRR 퍼널. 운영 실적이 아니라 설계·가설이면 note에 그렇게 밝힌다. */
  funnel?: { stages: { stage: string; tactic: string; metric: string }[]; note?: string };
  overview?: string[];
  problem?: string[];
  background?: string[];
  solution?: string[];
  approach?: string[];
  implementation?: string[];
  challenges?: string[];
  results?: string[];
  learnings?: string[];
};

export type Project = {
  /** URL에 사용된다: /projects/[slug] */
  slug: string;
  title: string;
  /** true면 Home의 Featured 카드 영역에 표시된다. */
  featured: boolean;
  /** Home 묶음: web = 웹 서비스, ai = AI 활용 프로그램 */
  kind?: ProjectKind;
  /** true면 Home·상세 페이지 어디에도 나오지 않는다 (개발 중·폐기 예정 보관용) */
  hidden?: boolean;
  /** true면 Home 프로젝트 목록에는 넣지 않고, 직무 탭과 상세 페이지에서만 보여 준다 */
  roleOnly?: boolean;
  /** 홈 타일 이름 아래 작은 글씨로 표시되는 분류. 6~8자 이내. 예: "관광 코스 AI" */
  category?: string;
  /** 카드와 상세 헤더에 표시되는 한 줄 소개. 카드 한두 줄에 들어가도록 짧게 쓴다. */
  summary?: string;
  /** 이 프로젝트에서 AI가 맡은 역할 한 줄. 카드와 상세 헤더에 표시된다. */
  aiRole?: string;
  /** 한 줄 요약. 긴 설명은 detail.problem / detail.solution에 작성한다. */
  problem?: string;
  solution?: string;
  tech?: string[];
  status?: ProjectStatus;
  /** 예: "2025.03 – 2025.06" */
  period?: string;
  /** src는 public/ 기준 경로. 예: "/projects/link.png" */
  image?: { src: string; alt: string };
  /** 홈 카드 위쪽 그림을 캡처 대신 도식 · 숫자 · 차트로 그린다. 있으면 preview보다 먼저 쓴다 */
  cover?: ProjectCover;
  /** 홈 카드 미리보기만을 위한 실제 화면 캡처 (뒤 · 앞 두 장, 휴대폰 비율 세로형). 상세 화면 캡처나 AI 결과물이 없을 때 쓴다 */
  preview?: { src: string; alt: string; width: number; height: number }[];
  /** 상세 헤더에서 넘겨 보는 화면 사진 (16:9). 있으면 image 대신 표시된다. */
  gallery?: { src: string; alt: string; caption: string }[];
  /**
   * 카드와 상세 헤더에 표시되는 브랜드 로고. src는 public/ 기준 경로. 예: "/projects/link-logo.svg"
   * 없으면 제목 첫 글자로 만든 모노그램을 표시한다.
   */
  logo?: { src: string; alt: string };
  /** 로고가 없을 때 제목 첫 글자 대신 쓰는 짧은 글자 마크. 2~3자. 예: "해부학" */
  mark?: string;
  links?: ProjectLinks;
  /** 데모 주소 QR 이미지. src는 public/ 기준 경로. 반드시 links.demo와 같은 주소를 가리켜야 한다. */
  qr?: { src: string; alt: string };
  /** 주요 기능 */
  highlights?: string[];
  detail?: ProjectDetail;
};

export type JourneyStep = {
  label: string;
  description?: string;
};

export type ContactLinks = {
  github?: string;
  email?: string;
  linkedin?: string;
};

/**
 * Hero 직무 선택의 한 직무. 데이터만 담고, 화면은 RoleExplorer가 그린다.
 * 비어 있는 배열은 화면에서 숨겨진다. projects가 비면 "준비 중" 안내가 나온다.
 */
export type HeroRole = {
  id: string;
  label: string;
  intro: string;
  /** 핵심 역량. learned = 학습한 개념(실제 적용 경험과 구분해 표시) */
  competencies?: { name: string; learned?: boolean }[];
  /** 이 직무와 관련된 기술 */
  tech?: string[];
  /** 배열 순서가 화면 순서. slug는 content/projects.ts의 slug와 같아야 상세 페이지로 연결된다. */
  projects: { slug: string; contributions: string[] }[];
};

/** 소개의 '사고방식 지도' 한 줄: 임상의 단계 ↔ 개발의 단계 */
export type ThinkingLink = {
  clinic: { step: string; desc: string };
  code: { step: string; desc: string };
};

/** 소개의 '임상에서 가져온 것' 카드 하나 */
export type ClinicInsight = {
  title: string;
  clinic: string;
  code: string;
};

export type Profile = {
  name: string;
  role: string;
  hero: {
    eyebrow: string;
    /** 줄바꿈 문자 위치가 화면에 그대로 반영된다. */
    title: string;
    /** 줄바꿈 문자는 태블릿 이상에서만 반영된다. */
    description: string;
    /** Hero 아래 근거 숫자 띠. 검증된 숫자만 쓴다. */
    proof?: { value: string; label: string }[];
    /** 직무 선택 영역. 첫 번째 직무가 기본 선택값이다. */
    roles?: {
      title: string;
      description: string;
      items: HeroRole[];
    };
    /** 직무 선택과 무관하게 항상 보이는 공통 기술. 실제 사용이 확인된 것만 쓴다. */
    commonStack?: string[];
  };
  approach: {
    title: string;
    paragraphs: string[];
    /** 번호 목록으로 표시되는 원칙 */
    principles?: { title: string; desc: string }[];
    journey: JourneyStep[];
  };
  about: {
    title: string;
    /** 제목 아래 핵심 메시지 한 문장 */
    lead?: string;
    paragraphs: string[];
    /** 전후 카드: 물리치료사 → 개발자. 확인된 직무 · 업무만 쓴다 (기간 · 병원 이름은 쓰지 않는다). */
    before: { label: string; role: string; detail: string; skills: string[] };
    after: { label: string; role: string; detail: string; skills: string[] };
    /** 사고방식 지도. 배열 순서가 화면 순서다. */
    thinking: ThinkingLink[];
    /** 임상에서 가져온 습관 → 개발 사례 */
    insights: ClinicInsight[];
  };
  contact: {
    title: string;
    description?: string;
    links: ContactLinks;
  };
};

export type SkillCategory = {
  name: string;
  items: string[];
};
