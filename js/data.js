// =====================================================================
// 포트폴리오 내용은 전부 이 파일에서 고칩니다.
// HTML을 건드리지 않고 아래 값만 바꾸면 화면이 바뀌어요.
// =====================================================================

const PROFILE = {
  name: "장혁수",
  role: "Python 백엔드 개발자",
  tagline: "공공 데이터를 쓸모 있는 서비스로 만드는\nPython 백엔드 개발자입니다.",
  about: [
    "4년 넘게 콜센터에서 AS 상담을 하며 사용자의 불편을 듣고, 원인을 찾고, 해결 방법을 안내하는 일을 했습니다. 그 경험 덕분에 기능을 만들 때 \"이걸 쓰는 사람이 어디서 막힐까\"를 먼저 생각합니다.",
    "한양사이버대학교에서 소프트웨어를 공부했고, 지금은 AI 헬스케어 부트캠프에서 FastAPI·MySQL·Redis로 백엔드를 만들고 있습니다.",
    "숫자로 확인하는 습관을 좋아합니다. 데이터를 적재하면 몇 건이 몇 초 걸렸는지, 인덱스를 넣으면 얼마나 빨라졌는지 README에 기록합니다.",
  ],
  email: "sapienc2@naver.com",
  github: "https://github.com/jrohan93",
};

const SKILLS = [
  { group: "Backend", items: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "Tortoise ORM", "pytest", "JWT 인증"] },
  { group: "Database", items: ["MySQL", "Redis"] },
  { group: "Frontend · Android", items: ["HTML", "CSS", "JavaScript", "Jinja2", "Kotlin", "Jetpack Compose"] },
  { group: "DevOps · 도구", items: ["Git · GitHub", "GitHub Actions", "Docker Compose", "Nginx", "AWS EC2", "uv", "Claude Code"] },
];

// featured: true 인 프로젝트는 맨 위에 크게 보여줍니다.
// status: "완료" | "진행 중"
const PROJECTS = [
  {
    featured: true,
    title: "가공식품 영양 비교 검색 서비스",
    period: "2026.11 ~",
    type: "개인 프로젝트",
    status: "진행 중",
    summary:
      "\"덜 짠 간장, 당 적은 고추장 찾기\". 공공데이터포털의 가공식품 영양성분 32만 건을 적재하고, 같은 종류끼리 비교해 더 건강한 대체 제품을 추천하는 웹 서비스입니다.",
    highlights: [
      "<b>32.9만 건 → 32.5만 건 적재 22.7초</b>: 중복 4,600건을 합치고, 식품코드 기준 upsert와 단일 트랜잭션으로 다시 실행해도 결과가 같게 만들었습니다.",
      "<b>한글 검색 성능 개선</b>: 복합 인덱스 → MySQL FULLTEXT(ngram) → Redis 캐시 순서로 단계별 적용하고 속도를 측정했습니다.",
      "<b>안전한 로그인</b>: bcrypt 해시, 15분 JWT와 순환되는 리프레시 토큰, 재사용 감지 시 전체 로그아웃을 구현했습니다.",
      "<b>무차별 대입 방어</b>: 로그인 실패 5회면 15분 잠금(Redis MULTI/EXEC). Redis 장애 시에는 서킷 브레이커로 바로 503을 반환합니다.",
      "<b>정보 없음(NULL) 처리</b>: 0과 구분해 표시하고, 비교 정렬에서는 맨 뒤로 보내도록 설계했습니다.",
    ],
    tech: ["Python", "FastAPI", "MySQL", "Redis", "SQLAlchemy", "Alembic", "Jinja2", "pytest", "Docker Compose"],
    repo: "https://github.com/jrohan93/project_self",
  },
  {
    title: "틈튼(TMTN) - 생활습관 개선 앱",
    period: "2026.08 ~ 2026.09",
    type: "팀 프로젝트 (5명)",
    status: "완료",
    summary:
      "하루 한 장의 카드로 작은 건강 행동을 고르고 완료하는 Android 앱. 팀에서 가장 많은 커밋(55개)을 맡아 카드·챌린지 API, Android 클라이언트, 튼튼지수·XAI 모델 연동, EC2 배포를 담당했습니다.",
    tech: ["Kotlin", "Jetpack Compose", "FastAPI", "MySQL", "Redis", "SHAP", "Docker", "AWS EC2"],
    repo: "https://github.com/jrohan93/TMTN-health-care",
  },
  {
    title: "알고리즘 스터디",
    period: "2026.07 ~",
    type: "학습",
    status: "진행 중",
    summary: "백준과 프로그래머스 문제 풀이를 BaekjoonHub로 자동 커밋해 꾸준히 기록합니다.",
    tech: ["Python"],
    repo: "https://github.com/jrohan93/algorithm-study",
  },
];

const TIMELINE = [
  { period: "2026.04 ~ 현재", title: "AI 헬스케어 부트캠프", desc: "FastAPI 백엔드, SQL, 헬스케어 데이터", kind: "교육" },
  { period: "2023.02 ~ 2025.07", title: "한양사이버대학교 소프트웨어응용학과", desc: "졸업", kind: "학력" },
  { period: "2021.04 ~ 2025.09", title: "콜센터 AS 상담", desc: "제품 AS 접수와 문제 해결 안내", kind: "경력" },
  { period: "2017.07 ~ 2020.02", title: "헬프데스크", desc: "사용자 PC·업무 지원", kind: "경력" },
  { period: "2012.02 ~ 2017.07", title: "한국폴리텍1대학 정수캠퍼스", desc: "모바일통신과 졸업", kind: "학력" },
];
