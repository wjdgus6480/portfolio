import type { Profile } from "./types";

export const profile: Profile = {
  name: "윤정현",
  role: "AI Backend Engineer",
  hero: {
    eyebrow: "AI BACKEND ENGINEER",
    title: "문제를 발견하고,\n직접 구현합니다.",
    description: "AI를 실제로 동작하는 서비스로 만드는 백엔드 개발자, 윤정현입니다.",
    // proof(근거 숫자 띠)는 Hero에서 AI를 과하게 강조하지 않도록 빼 두었다. 필요하면 다시 넣는다.
    // 근거: 수상 = projects.ts 다누비 AI / 15일·79% = 집플랜 저장소 origin/main
    // (커밋 191개 중 Co-Authored-By: Claude 151개, 2026-10-15 ~ 10-29) / 4종 = Genloom docs/MODEL_BAKEOFF.md
    // proof: [
    //   { value: "공모전 수상", label: "다누비 AI · 부산관광공사 AI데이터활용 공모전" },
    //   { value: "15일", label: "집플랜 1인 개발 · 커밋 79%가 Claude Code 공동 작성" },
    //   { value: "LLM 4종", label: "Genloom · 같은 과제로 비교 채점해 1종 채택" },
    // ],
    roles: {
      title: "어떤 역량을 찾고 계신가요?",
      description: "관심 있는 직무를 선택하면 해당 직무에 맞는 역량과 프로젝트를 보여드립니다.",
      // 프로젝트 기여 내용은 실제 구현 범위만 쓴다. 검증되지 않은 성과 수치는 넣지 않는다.
      items: [
        {
          id: "backend",
          label: "Backend",
          intro: "서버와 데이터베이스를 설계하고 안정적인 API와 비즈니스 로직을 구현합니다.",
          // 근거(집플랜): 마이그레이션 35개 · 공공 API 수집 → MySQL 매일 갱신 · scrypt/HMAC/Turnstile/권한 · 판정 엔진 TDD
          competencies: [
            { name: "Database Design" },
            { name: "Data Pipeline" },
            { name: "Authentication & Security" },
            { name: "Test-Driven Development" },
          ],
          // Python · Spring Boot = 사용자 요청으로 추가 (2026-11-29)
          tech: ["TypeScript", "Node.js", "Next.js", "Python", "Spring Boot", "MySQL", "TiDB Cloud", "Rust", "PostgreSQL", "REST API", "Vitest"],
          projects: [
            { slug: "jipplan", contributions: ["Backend 개발", "데이터베이스 설계", "API 및 서버 로직 구현"] },
            {
              // 근거: projects.ts 냥집사 — 본인 커밋 범위 (팀 프로젝트)
              slug: "nyangjipsa",
              contributions: ["이메일 · 카카오 · 구글 회원 인증", "공공데이터 5개 업종 수집과 주변 검색", "관리자 성장 분석 API와 캐시"],
            },
            {
              // 근거: projects.ts dividend-manager system · troubleshooting
              slug: "dividend-manager",
              contributions: ["KB증권 · 키움증권 API 연동", "SQLite 데이터 구조와 중복 확인", "실제 배당과 예상 배당 분리"],
            },
            {
              slug: "gas-automation",
              contributions: ["YouTube · NVIDIA REST API 연동", "응답 데이터 파싱 · 검증 후 시트 저장", "동시 실행 잠금 · 실행 결과 기록"],
            },
          ],
        },
        {
          id: "frontend",
          label: "Frontend",
          intro: "사용자가 바로 이해하고 쓸 수 있는 화면과 인터랙션을 설계하고 구현합니다.",
          // 근거: React·Next.js·TypeScript·Tailwind CSS·카카오맵 = 집플랜 / Vanilla JS·SVG·4개 언어·해시 라우팅 = 다누비 AI
          competencies: [
            { name: "Mobile Web UI" },
            { name: "Map UI" },
            { name: "Internationalization" },
            { name: "Client-side Routing" },
          ],
          tech: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "SVG", "Kakao Maps API"],
          projects: [
            {
              slug: "jipplan",
              contributions: ["Next.js · React로 화면 구현", "카카오맵 기반 지도 · 매물 마커 UI", "정책 판정 결과와 근거 표시 화면"],
            },
            {
              slug: "danubi-ai",
              contributions: ["Vanilla JS로 모바일 웹 화면 구현", "질문 4개로 코스를 추천받는 선택 흐름", "SVG 관광지도 · 한·영·일·중 4개 언어 화면"],
            },
          ],
        },
        {
          id: "fde",
          label: "FDE",
          intro: "현장의 문제를 파악하고 다양한 기술을 조합해 실제 작동하는 솔루션으로 구현합니다.",
          competencies: [
            { name: "Problem Discovery" },
            { name: "Requirements Analysis" },
            { name: "Technical Implementation" },
            { name: "API Integration" },
            { name: "Rapid Prototyping" },
            { name: "Service Deployment" },
            { name: "Public Data Integration" },
          ],
          // 근거: 공공데이터 10종 이상 수집(집플랜) · 공공데이터포털 CSV(다누비 AI) · 네이버 API(Genloom) · 배포(Vercel · Netlify)
          tech: ["공공데이터 API", "Naver Search API", "Kakao API", "Vercel", "Netlify"],
          projects: [
            { slug: "jipplan", contributions: ["요구사항 분석", "서비스 설계", "구현 및 배포"] },
            { slug: "danubi-ai", contributions: ["문제 정의", "AI 활용 기반 개발", "서비스 구현 및 배포"] },
            { slug: "genloom", contributions: ["네이버 API 연동", "검색량 데이터 추적"] },
            {
              slug: "gas-automation",
              contributions: ["외부 API · AI · Google Workspace 연결", "수집부터 리포트 메일 전달까지 흐름 설계", "실패 원인 확인 후 수정 · 재배포"],
            },
          ],
        },
        {
          id: "ax",
          label: "AX",
          intro: "반복 업무와 비효율적인 프로세스를 분석하고 기술을 활용해 개선하는 업무 자동화를 지향합니다.",
          // 근거(projects.ts): GAS = 수집 → AI 분석 → 슬라이드 · PDF · PPTX → 메일, AI 답 형식 검사 후에만 문서화 /
          // Genloom = 키워드 → 발행 9단계, 글 · 이미지 · 검토 모델 분리, GREEN · YELLOW · RED 판정, 발행은 사람
          competencies: [
            { name: "Workflow Automation" },
            { name: "LLM Integration" },
            { name: "AI Output Validation" },
            { name: "Report Generation" },
            { name: "Human-in-the-loop Design" },
          ],
          // projects.ts의 AX 업무 운영 시스템 · 로컬 LLM · GAS · Genloom tech에 있는 것만
          tech: [
            "Google Apps Script",
            "Python",
            "n8n",
            "Qwen (로컬 LLM)",
            "RAG (bge-m3)",
            "NVIDIA API (LLM)",
            "Claude API",
            "YouTube Data API",
            "네이버 검색 · 데이터랩 API",
            "Google Sheets",
            "Google Slides",
          ],
          projects: [
            {
              // 근거: projects.ts ax-operations runFlows · system
              slug: "ax-operations",
              contributions: ["할 일 접수부터 제작 · 검사 · 승인 · 발행 · 보고까지 업무 재설계", "사람 · 규칙 · AI가 맡을 일을 나누고 승인 지점 설계", "실패 · 중복 · 메모리 부족에서 멈추는 조건 구현"],
            },
            {
              // 근거: projects.ts local-llm improvements · modelEval · troubleshooting
              slug: "local-llm",
              contributions: ["12GB GPU에서 35B 모델 실행 환경 구성과 설정 비교", "문서 검색과 출처 표시", "실제 오류를 자동 시험으로 남겨 재발 방지"],
            },
            {
              slug: "gas-automation",
              contributions: ["AI 분석 결과로 슬라이드 · PDF · PPTX 리포트 자동 생성", "리포트를 첨부해 메일로 자동 전달", "AI 답을 형식 검사한 뒤에만 문서화"],
            },
            {
              // 근거: projects.ts Genloom highlights · decisions (자동화는 발행 묶음까지, 발행은 사람)
              slug: "genloom",
              contributions: [
                "키워드 측정부터 글 · 이미지 · 검수까지 블로그 작업 흐름 자동화",
                "단계별 GREEN · YELLOW · RED 판정, RED면 자동으로 멈춤",
                "자동화는 발행 직전까지, 발행은 사람이 결정",
              ],
            },
          ],
        },
        {
          id: "healthcare",
          label: "Healthcare",
          intro: "물리치료 현장에서 쌓은 해부학 지식을, 누구나 찾아보고 다시 쓸 수 있는 데이터와 서비스로 만듭니다.",
          // 근거: korean-anatomy-atlas README · REVIEW.md (v0.2.0, 2026-12-25)
          competencies: [
            { name: "Clinical Domain Knowledge" },
            { name: "Medical Data Structuring" },
            { name: "Terminology Management" },
            { name: "Source Verification" },
          ],
          tech: ["Python", "JavaScript", "3D (GLB)", "JSON · CSV", "GitHub Pages"],
          projects: [
            {
              slug: "anatomy-atlas",
              contributions: ["자료 기준 · 용어 규칙 설계", "AI 도구를 활용해 3D 지도와 데이터 제작", "내용 검수 후 GitHub 공개"],
            },
          ],
        },
      ],
    },
    // 근거: TypeScript·MySQL·Next.js·React = 집플랜 / JavaScript·Node.js = 다누비 AI /
    // Python = Genloom 외 / Supabase = 이 포트폴리오 관리자 페이지 / Git = skills.ts /
    // Tailwind CSS = 집플랜 · 이 포트폴리오 / SQLite = 복리인생 · 바탕화면 정리 · ThreadsGrowthSignal / Vercel = 집플랜
    commonStack: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Next.js",
      "React",
      "Tailwind CSS",
      "MySQL",
      "SQLite",
      "Supabase",
      "Python",
      "Vercel",
      "Git / GitHub",
    ],
  },
  approach: {
    title: "AI와 일하는 방식",
    paragraphs: [
      "AI를 많이 쓰는 것보다 어디에 쓸지를 먼저 정합니다. 관광 코스의 막차 시간처럼 틀리면 현장에서 바로 피해가 나는 판단은 규칙 엔진에 맡기고, 글·코드·차트 명세처럼 초안을 빠르게 만드는 일은 LLM과 AI 코딩 에이전트에 맡깁니다.",
      "AI가 만든 결과는 그 AI가 스스로 검증하지 않습니다. 사실은 근거 자료와 기계적으로 대조하고, 근거 없는 수치가 나오면 작업을 멈춥니다. 발행처럼 되돌리기 어려운 마지막 결정은 사람이 합니다.",
    ],
    principles: [
      {
        title: "맞는 도구를 고릅니다",
        desc: "틀리면 안 되는 판단은 규칙 엔진에, 생성은 LLM에 맡깁니다. 다누비 AI는 LLM 없이 12단계 판단 엔진으로 만들었습니다.",
      },
      {
        title: "근거 없는 답은 내보내지 않습니다",
        desc: "자료에 없는 값은 지어내지 않고 '자료 부족' · '추가 확인'으로 표시합니다.",
      },
      {
        title: "만든 AI가 스스로 검증하지 않습니다",
        desc: "글 · 이미지 · 검토 모델을 나누고, 사실 대조는 규칙 검사가 맡습니다. 실험에서 검토 AI가 지어낸 문장을 놓치는 것을 확인했습니다.",
      },
      {
        title: "되돌리기 어려운 결정은 사람이 합니다",
        desc: "블로그 글은 사람이 직접 발행하고, 영상은 사람이 확인한 것만 정한 시각에 공개합니다. 확인하지 않은 결과물은 나가지 않습니다.",
      },
    ],
    // 단계 설명은 design-theme SKILL.md §17의 개발 방식 정의를 따른다.
    journey: [
      { label: "Problem", description: "문제를 발견합니다" },
      { label: "Discovery", description: "문제를 조사합니다" },
      { label: "Learning", description: "필요한 기술을 배웁니다" },
      { label: "Building", description: "직접 만듭니다" },
      { label: "Result", description: "결과를 확인합니다" },
    ],
  },
  about: {
    title: "물리치료학에서 소프트웨어로",
    lead: "환자를 평가하고 치료하던 방식 그대로, 문제를 평가하고 코드로 해결합니다.",
    paragraphs: [
      "물리치료사로서 사람의 상태를 관찰하고 문제를 정의하는 법을 배웠고, 지금은 그 방식을 데이터와 소프트웨어로 확장하고 있습니다.",
    ],
    // 직무 · 업무는 사용자 확인 (2026-11-29): 재활의학과 의원 물리치료사, 도수치료 전담.
    // 기간 · 병원 이름은 쓰지 않는다.
    before: {
      label: "Clinic",
      role: "물리치료사",
      detail: "재활의학과 의원 · 도수치료 전담",
      skills: ["도수치료", "운동치료", "근골격계 재활", "평가 · 재평가"],
    },
    after: {
      label: "Code",
      role: "AI 백엔드 개발자",
      detail: "LLM 연동 · 서버 · 데이터",
      skills: ["문제 정의", "데이터 검증", "규칙 엔진", "테스트"],
    },
    // 단계 짝은 작성자가 준 대응표 그대로 (포트폴리오 개선 프롬프트 v3 §19). 개발 쪽 문장은 projects.ts의 확인된 사례에서.
    thinking: [
      {
        clinic: { step: "상태 관찰", desc: "어디가, 언제, 어떤 동작에서 아픈지 묻고 움직임을 봅니다" },
        code: { step: "사용자 문제 정의", desc: "관광객의 진짜 질문 '지금 들어가면 다 보고 나올 수 있나'를 문제로 정했습니다" },
      },
      {
        clinic: { step: "기능 평가", desc: "가동범위 · 근력 · 특수검사로 상태를 확인합니다" },
        code: { step: "데이터 검증", desc: "공공데이터를 하나씩 검증해 실측값이 아닌 자료는 뺐습니다" },
      },
      {
        clinic: { step: "치료 목표 설정", desc: "환자마다 해도 되는 것과 하면 안 되는 것을 정하고 운동을 처방합니다" },
        code: { step: "비즈니스 규칙 정의", desc: "정책 자격 기준을 규칙으로 만들고, 확인 못 하는 조건은 '추가 확인'으로 나눴습니다" },
      },
      {
        clinic: { step: "재평가", desc: "치료 뒤 다시 측정해 효과를 확인하고 계획을 고칩니다" },
        code: { step: "테스트와 결과 검증", desc: "판정 엔진은 테스트를 먼저 쓰고, 동시 요청은 실제 DB로 다시 검사했습니다" },
      },
    ],
    insights: [
      {
        title: "아픈 곳과 원인은 다를 수 있습니다",
        clinic: "아픈 부위만 치료하지 않고, 통증을 만든 원인을 찾아갑니다.",
        code: "API에서 난 500 오류의 원인을 DB 잠금 기록에서 찾아 고쳤습니다.",
      },
      {
        title: "안 되는 것부터 거릅니다",
        clinic: "운동을 처방하기 전에 해서는 안 되는 동작부터 확인합니다.",
        code: "휴관 · 운휴처럼 갈 수 없는 곳을 먼저 거른 뒤에만 점수를 매겼습니다.",
      },
      {
        title: "이해해야 따라옵니다",
        clinic: "환자가 이유를 이해해야 운동을 꾸준히 따라 합니다.",
        code: "판정 결과마다 통과한 조건과 근거를 함께 보여 줍니다.",
      },
    ],
  },
  contact: {
    title: "Let's build something useful.",
    description: "프로젝트 협업이나 채용 관련 문의는 아래 채널로 연락해 주세요.",
    // 연락 채널은 이메일만 표시한다. 값이 없는 링크는 화면에 표시되지 않는다.
    links: {
      email: "wjdgus6480@naver.com",
    },
  },
};
