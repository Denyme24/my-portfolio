export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  /** Logo in /public/logos. `tile` puts it on a white square, for marks drawn for light backgrounds. */
  logo?: { src: string; tile?: boolean };
  summary?: string;
  bullets: string[];
  stack?: string[];
  links?: { label: string; href: string }[];
  /** Feedback quoted word for word, with who gave it. */
  quote?: { text: string; by: string; role: string; href?: string };
};

export const experience: Experience[] = [
  {
    company: 'NeoSapien',
    role: 'Backend Engineer',
    period: 'Jun 2026 – Present',
    location: 'Bengaluru, India',
    logo: { src: '/logos/neosapien.png' },
    summary: 'Backend and infrastructure for an AI wearable product.',
    bullets: [
      'On the shared on-call rotation, handling infrastructure and backend escalations from triage through root cause and fix.',
      'Built LLM agents that triage production errors, support tickets and firing alerts: 228 issues investigated, an estimated 114 engineer-hours saved, and false fix proposals cut from 9 to 0 on a 44-issue benchmark by verifying every cited log line. They run as Kubernetes CronJobs with Loki and Prometheus tooling, and fixes go out as pull requests for human review.',
      'Audited 157 FastAPI routes on the API gateway and moved the 5 blocking handlers to async clients and bounded thread pools, cutting the worst-case event-loop stall in a test harness from 36 s to 0.03 s and making refresh fan-out 6.6× faster.',
      'Cut the size of audio sent to speech-processing services by about 50% to reduce data-transfer cost, by switching the pipeline to lossless FLAC: 99.9%+ diarization agreement and identical word timings against the original, with a kill switch and automatic WAV fallback.',
      'Reworked OAuth refresh-token rotation for the AI-assistant connector: atomic Redis rotation with a replay grace window, token-family revocation on reuse and RFC 6749 error handling. Zero token replays after rollout; storage stayed bounded under a 150k-login load test.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Kubernetes',
      'Helm',
      'Redis',
      'Prometheus',
      'Loki',
    ],
  },
  {
    company: 'LFX Mentorship · CNCF OpenEverest',
    role: 'Open Source Mentee',
    period: 'Jun 2026 – Aug 2026',
    location: 'North Carolina · Remote',
    logo: { src: '/logos/openeverest.png', tile: true },
    summary:
      'OpenEverest is an open source platform for running databases on Kubernetes.',
    bullets: [
      'Built the Plugin Developer Playground: a split-pane YAML editor with a live form preview, so plugin authors can test UI schemas without deploying a Provider CRD to a cluster.',
      "Kept the app's strict Content Security Policy intact. Prototyped a sandboxed-iframe editor with a typed postMessage protocol, then shipped in-tree CodeMirror 6 with nonce-based styles; the only policy change was allowing data: images.",
      'Implemented two-layer validation (YAML syntax, then Zod structure) with inline error markers mapped through the YAML syntax tree, and fixed a stale-selection bug in a hook shared with the production database form.',
    ],
    stack: ['React', 'TypeScript', 'Go', 'CodeMirror 6', 'Zod', 'Kubernetes'],
    links: [
      {
        label: 'Merged PR #2465',
        href: 'https://github.com/openeverest/openeverest/pull/2465',
      },
      { label: 'Case study', href: '/work/openeverest-plugin-playground' },
    ],
    quote: {
      text: 'Strong, steady progress. Took the playground from an early scaffold to a near-mergeable feature: live schema-driven form preview, in-tree YAML editor, layered validation, and test files. Worked independently and responded well to review. He helped us a lot in bringing ui-generator to the first reference point and we are already making plans on how to further develop this part of the product. Without his contribution we would have been blocked.',
      by: 'Iaroslavna Soloveva',
      role: 'mentor, end-of-term evaluation',
      href: 'https://www.linkedin.com/in/iaroslavna-soloveva-b7686b214/',
    },
  },
  {
    company: 'Klugsys',
    role: 'Software Developer',
    period: 'Nov 2025 – May 2026',
    location: 'Germany · Remote',
    logo: { src: '/logos/klugsys.png', tile: true },
    summary:
      'An AI QA assistant that reads software requirement specifications and produces test cases, traceability matrices and coverage reports.',
    bullets: [
      'Built the FastAPI backend: MongoDB for policies, Redis for session state (24-hour TTL, sliding-window memory) and ChromaDB embeddings, with multi-tenant access secured by Clerk JWT.',
      'Implemented a ReAct agent for policy Q&A using a user-scoped RAG tool. Policy uploads trigger rule extraction and vector indexing, enabling requirement-versus-policy analysis with traceability mapping.',
      'Designed a multi-agent pipeline (policy summariser, requirement analyser, test-case generator with coverage summaries), deployed as asynchronous services with Redis-backed state.',
    ],
    stack: ['Python', 'FastAPI', 'MongoDB', 'Redis', 'ChromaDB', 'LangChain'],
  },
  {
    company: 'Open Healthcare Network',
    role: 'Full Stack Developer',
    period: 'Jul 2025 – Nov 2025',
    location: 'India · Remote',
    logo: { src: '/logos/open-healthcare-network.png', tile: true },
    summary: 'CARE is an open source healthcare platform.',
    bullets: [
      'Ranked 1st of 40 interns on the contributor leaderboard, across all categories.',
      'Shipped features, mobile and localisation fixes to the care_fe frontend, reviewed by a distributed maintainer team.',
    ],
    stack: ['React', 'TypeScript'],
    links: [
      {
        label: 'Merged PRs',
        href: 'https://github.com/ohcnetwork/care_fe/pulls?q=is%3Apr+is%3Amerged+author%3ADenyme24',
      },
    ],
  },
];
