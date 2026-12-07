export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'code'; lang: string; code: string };

export type DiagramKey = 'mesh' | 'playground' | 'threat' | 'pipeline';

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  period: string;
  stack: string[];
  facts: { label: string; value: string }[];
  links: { label: string; href: string }[];
  diagram: DiagramKey;
  diagramCaption: string;
  sections: { heading: string; blocks: Block[] }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: '3rvision-platform',
    title: '3RVision Platform',
    kicker: 'Service mesh on Kubernetes',
    summary:
      'A three-service application on Kubernetes with Istio: canary releases by header and weight, strict mTLS, circuit breaking and full tracing, all provisioned with Terraform.',
    period: 'Nov – Dec 2025',
    stack: [
      'Kubernetes',
      'Istio',
      'Terraform',
      'Kind',
      'Prometheus',
      'Jaeger',
      'Grafana',
      'Go',
    ],
    facts: [
      { label: 'Services', value: '3, each stable + canary' },
      { label: 'Canary split', value: '90 / 10 by weight' },
      { label: 'mTLS', value: 'STRICT, per namespace' },
      { label: 'Tracing', value: '100% sampling' },
    ],
    links: [
      {
        label: 'Source',
        href: 'https://github.com/Denyme24/3RVision-Platform',
      },
      {
        label: 'Blog post',
        href: 'https://dev.to/denyme24/learning-istio-the-hard-way-a-real-service-mesh-lab-with-canary-mtls-and-tracing-m82',
      },
    ],
    diagram: 'mesh',
    diagramCaption:
      'Drag the weight, send the canary header, or turn mTLS off. The VirtualService on the right updates to match.',
    sections: [
      {
        heading: 'Problem',
        blocks: [
          {
            type: 'p',
            text: 'I wanted to understand what a service mesh does beyond the documentation, and the sample apps were too tidy to teach me much. So I took a real three-tier application (a Next.js frontend, a Go API and a Flask ML inference service) and put it behind Istio, with the goal that the setup should look like something that could ship.',
          },
          {
            type: 'p',
            text: 'The frontend calls the backend and the backend calls the ML service. That hop-by-hop traffic is exactly where routing, encryption and tracing start to matter.',
          },
        ],
      },
      {
        heading: 'Architecture',
        blocks: [
          {
            type: 'ul',
            items: [
              'Terraform provisions a Kind cluster with one control-plane node and two workers, with ports 80 and 443 mapped to the host.',
              'Each service runs in its own namespace (`frontend`, `backend`, `ml`) with Istio sidecar injection enabled, ConfigMaps and Secrets for configuration, and readiness and liveness probes.',
              'Every service has a `stable` and a `canary` Deployment. A DestinationRule turns the `version` label into two subsets; a VirtualService decides which subset gets each request.',
              'An Istio ingress Gateway is the only way in from outside the cluster.',
              'Prometheus scrapes the Envoy sidecars, Jaeger collects traces at 100% sampling, and Grafana dashboards sit on top of Prometheus.',
            ],
          },
        ],
      },
      {
        heading: 'Key decisions',
        blocks: [
          {
            type: 'p',
            text: '**Kind and Terraform instead of a cloud cluster.** No cloud account is needed to reproduce it, and the responsibilities stay separate: Terraform owns the cluster lifecycle, Kubernetes manifests own the application, Istio owns traffic and security.',
          },
          {
            type: 'p',
            text: '**Header first, then weight.** A request carrying `x-canary: true` always goes to the canary. Everything else is split 90/10. Internal testers can pin themselves to the new version, the weight can be raised without touching a Deployment, and rollback is a one-line change to the VirtualService.',
          },
          {
            type: 'code',
            lang: 'yaml',
            code: `http:
  - match:
      - headers:
          x-canary:
            exact: "true"
    route:
      - destination: { host: frontend-service, subset: canary }
        weight: 100
  - route:
      - destination: { host: frontend-service, subset: stable }
        weight: 90
      - destination: { host: frontend-service, subset: canary }
        weight: 10`,
          },
          {
            type: 'p',
            text: '**Strict mTLS per namespace.** A `PeerAuthentication` resource in each namespace sets the mode to `STRICT`, so pods only accept encrypted traffic from other sidecars in the mesh. Plain HTTP between pods is rejected, and Istio rotates the certificates.',
          },
          {
            type: 'p',
            text: '**Circuit breaking in the DestinationRule.** Connection pools are capped at 100 TCP connections and 50 pending HTTP requests, and outlier detection ejects a pod for 30 seconds after three consecutive errors. If a canary starts failing, the mesh isolates the bad pods before anyone has to roll back.',
          },
        ],
      },
      {
        heading: 'What I learned',
        blocks: [
          {
            type: 'ul',
            items: [
              'The mesh gives you zero-downtime releases and fine-grained traffic control with no application code changes. All of it lives in four resource types: Gateway, VirtualService, DestinationRule and PeerAuthentication.',
              'Routing is evaluated again at every hop. The same header and weight rules apply between frontend and backend, and between backend and ML, so one user journey can stay entirely on canary.',
              'Seeing a single request in Jaeger with timing for each hop was the most useful part of the whole setup. Tracing stops being optional once you have had it.',
            ],
          },
        ],
      },
      {
        heading: 'Result',
        blocks: [
          {
            type: 'p',
            text: 'The repository is a working reference with automated deployment scripts for the observability stack. The write-up, "Learning Istio the Hard Way", made me the top weekly #kubernetes author on Dev.to.',
          },
        ],
      },
    ],
  },
  {
    slug: 'openeverest-plugin-playground',
    title: 'OpenEverest Plugin Developer Playground',
    kicker: 'LFX Mentorship · CNCF',
    summary:
      'A YAML editor with live form preview and inline validation, built into OpenEverest without weakening its strict Content Security Policy. Merged upstream.',
    period: 'Jun – Aug 2026',
    stack: ['React', 'TypeScript', 'CodeMirror 6', 'Zod', 'Go', 'Kubernetes'],
    facts: [
      { label: 'Programme', value: 'LFX Mentorship, Term 2 2026' },
      { label: 'Status', value: 'Merged, PR #2465' },
      { label: 'CSP changes', value: 'One: img-src data:' },
      { label: 'Validation', value: 'YAML syntax + Zod structure' },
    ],
    links: [
      {
        label: 'Pull request',
        href: 'https://github.com/openeverest/openeverest/pull/2465',
      },
      {
        label: 'Issue',
        href: 'https://github.com/openeverest/openeverest/issues/2059',
      },
      {
        label: 'Blog post',
        href: 'https://dev.to/denyme24/building-a-live-ui-schema-playground-for-openeverest-lfx-mentorship-2026-58m6',
      },
    ],
    diagram: 'playground',
    diagramCaption:
      'The shipped design: the editor runs in the React tree, validation is derived from the text, and the preview is rendered by the same component production uses.',
    sections: [
      {
        heading: 'Problem',
        blocks: [
          {
            type: 'p',
            text: 'OpenEverest runs databases on Kubernetes. Each database engine is a plugin, registered in the cluster as a `Provider` custom resource, and that resource carries a UI schema: a YAML description of the "create database" form for that engine.',
          },
          {
            type: 'p',
            text: 'The only way to see what a schema rendered was to put it in a Provider object and deploy it to a running cluster. Every typo meant another deploy. The goal was to cut that loop down to typing and looking.',
          },
        ],
      },
      {
        heading: 'The constraint',
        blocks: [
          {
            type: 'p',
            text: "A prototype already existed, built on Monaco. It did not work in production because of OpenEverest's Content Security Policy: scripts only from the app's own origin, no `unsafe-eval`, no `unsafe-inline`, and styles only with a per-response nonce. Monaco loads from a CDN and needs `unsafe-eval`.",
          },
          {
            type: 'p',
            text: 'OpenEverest manages production databases and their credentials, so loosening the policy was not an option. Whatever editor I used had to work inside the policy as it stood.',
          },
        ],
      },
      {
        heading: 'Key decisions',
        blocks: [
          {
            type: 'p',
            text: '**Validation in two layers.** The `yaml` package parses the text and reports syntax errors with line and column. Then a Zod schema checks the structure the renderer depends on: topology, sections, components or nested groups, and a valid `uiType` on every field. `.passthrough()` keeps the check to that skeleton so authors can still use any field option.',
          },
          {
            type: 'p',
            text: '**Underlines in the right place.** Zod reports a path into the data; the YAML parser gives a syntax tree where every node knows its position. I walk the tree along the Zod path and stop at the deepest node that exists. A bad value gets underlined directly; a missing `uiType` has no line of its own, so the underline lands on the component key and the message lists the allowed types.',
          },
          {
            type: 'p',
            text: "**The renderer's own field types.** The first validator had the valid `uiType` values typed out by hand, which would drift the moment someone added a field type. It now reads them from the renderer's enum.",
          },
          {
            type: 'code',
            lang: 'ts',
            code: `// Leaf uiTypes, from the renderer's own enum so the validator can't drift.
export const FIELD_UI_TYPES = Object.values(FieldType);
const fieldUiType = z.nativeEnum(FieldType);`,
          },
          {
            type: 'p',
            text: '**Derive validation, do not store it.** Results were first kept in React state, re-run by an effect and again by the Format button: two code paths to keep in sync. They are now computed from the text with `useMemo`, so anything that changes the text is validated automatically.',
          },
        ],
      },
      {
        heading: 'What I threw away',
        blocks: [
          {
            type: 'p',
            text: 'The first version isolated the editor instead of fixing it: CodeMirror 6 inside a sandboxed iframe with an opaque origin, bundled into a single script by a Vite build step, talking to the page through a typed `postMessage` protocol with runtime type guards and a textarea fallback. I added a content-hash cache so the bundle only rebuilt when the editor code or the locked CodeMirror versions changed.',
          },
          {
            type: 'p',
            text: "It did not work under the production policy. So I deleted all of it (the srcdoc builder, the protocol, the bundling script, the cache, the extra build steps) and put CodeMirror directly in the React tree. That works because CodeMirror 6 never uses `eval`, and it has a setting for exactly the remaining problem: `EditorView.cspNonce` stamps the page's nonce on every style tag it injects.",
          },
          {
            type: 'p',
            text: 'The server needed one line. The lint package draws its underlines as inline SVG data URIs, so `img-src` gained `data:`. Still no `unsafe-eval`, no `unsafe-inline`, no CDN.',
          },
          {
            type: 'code',
            lang: 'go',
            code: `// The YAML editor draws its inline lint underlines as data: SVG
// background-images (@codemirror/lint), so allow data: images.
cspbuilder.ImgSrc: {CSPSelf, "data:"},`,
          },
        ],
      },
      {
        heading: 'A bug in shared code',
        blocks: [
          {
            type: 'p',
            text: 'While writing tests I found that renaming or removing the selected topology in a live-edited schema left the form pointing at one that no longer existed. The hook responsible is also used by the real database creation form, so the fix had to change nothing when the schema is fixed: it falls back to the first topology only when the selection has gone stale. I also fixed a crash in the renderer for fields with no `fieldParams`.',
          },
        ],
      },
      {
        heading: 'Result',
        blocks: [
          {
            type: 'p',
            text: 'The playground is merged and lives at `/plugin-developer` in OpenEverest: editor with lint gutter and theme support, live preview through the real renderer with a topology picker and stepper, live API data for fields such as storage classes, and a resizable split pane. Page logic is split into three tested hooks.',
          },
        ],
      },
    ],
  },
  {
    slug: 'adaptive-threat-modeler',
    title: 'Adaptive Threat Modeler',
    kicker: 'Static analysis + AI agents',
    summary:
      'A threat-modelling tool that analyses a repository, maps findings to CWE and OWASP categories, and opens GitHub issues and Slack alerts through an MCP agent.',
    period: 'Sep 2025',
    stack: ['Go', 'Fiber', 'Python', 'LangChain', 'MCP', 'React', 'TypeScript'],
    facts: [
      { label: 'Analysis', value: 'AST, pattern, taint' },
      { label: 'Taint tracking', value: 'Go, JavaScript, Python' },
      { label: 'Mappings', value: 'CWE and OWASP Top 10' },
      { label: 'Automation', value: 'GitHub issues, Slack' },
    ],
    links: [
      {
        label: 'Source',
        href: 'https://github.com/Denyme24/Adaptive-Threat-Modeler',
      },
    ],
    diagram: 'threat',
    diagramCaption:
      'The Go API owns analysis; the Python agent owns everything that talks to the outside world.',
    sections: [
      {
        heading: 'Problem',
        blocks: [
          {
            type: 'p',
            text: 'Threat models are usually written once, in a document, and are out of date by the next sprint. This project treats the threat model as something derived from the code: point it at a repository or a commit and it rebuilds the picture.',
          },
        ],
      },
      {
        heading: 'Architecture',
        blocks: [
          {
            type: 'ul',
            items: [
              'A Go backend (Fiber) exposes the REST API and runs the analysis engine: an AST parser, a rule engine, and a threat modeller that builds component and dataflow relationships.',
              'Analysis is asynchronous. A request returns an ID; status, logs and results are separate endpoints, so the UI can show progress on large repositories.',
              'A Python MCP agent built with LangChain handles AI-assisted review, creates GitHub issues for findings and posts Slack notifications.',
              'A React frontend renders the threat map and the findings with their CWE and OWASP mappings.',
            ],
          },
          {
            type: 'code',
            lang: 'http',
            code: `POST /api/v1/analyze/github     # analyse a repository
POST /api/v1/analyze/commit     # analyse a single commit
GET  /api/v1/analysis/{id}/status
GET  /api/v1/analysis/{id}`,
          },
        ],
      },
      {
        heading: 'Key decisions',
        blocks: [
          {
            type: 'p',
            text: '**Go for the engine, Python for the agent.** Parsing and rule evaluation are CPU-bound and benefit from Go; the LLM tooling is strongest in Python. Keeping them as two services with a narrow interface meant each could change without the other.',
          },
          {
            type: 'p',
            text: '**Deterministic analysis first, AI second.** Findings come from AST parsing, pattern rules and taint tracking. The model is used to explain and prioritise them and to suggest remediation, not to decide what is a vulnerability.',
          },
          {
            type: 'p',
            text: '**Infrastructure is code too.** The rule set covers Terraform, Dockerfiles and Kubernetes manifests alongside application languages, so a public S3 bucket shows up in the same report as a SQL injection.',
          },
        ],
      },
      {
        heading: 'Result',
        blocks: [
          {
            type: 'p',
            text: 'A working tool that takes a repository URL or an upload, reports findings such as SQL injection (CWE-89), path traversal (CWE-22) and hardcoded secrets (CWE-798), and can file them as issues automatically.',
          },
        ],
      },
    ],
  },
  {
    slug: 'brochure-generator-eks',
    title: 'AI Brochure Generator on EKS',
    kicker: 'CI/CD and observability on AWS',
    summary:
      'A Go service that generates bilingual property brochures, deployed to Amazon EKS by a GitHub Actions pipeline, with Prometheus, Grafana and Slack alerting.',
    period: 'Oct – Nov 2025',
    stack: [
      'Go',
      'Fiber',
      'Docker',
      'Amazon EKS',
      'Amazon ECR',
      'GitHub Actions',
      'Prometheus',
      'Grafana',
      'Alertmanager',
    ],
    facts: [
      { label: 'Deploy', value: 'Rolling update on EKS' },
      { label: 'Trigger', value: 'Push to backend/**' },
      { label: 'Monitoring', value: 'kube-prometheus-stack' },
      { label: 'Alerts', value: 'Alertmanager to Slack' },
    ],
    links: [
      {
        label: 'Source',
        href: 'https://github.com/Denyme24/AI-Powered-Brochure-Generator',
      },
      {
        label: 'Demo videos',
        href: 'https://drive.google.com/drive/folders/1xU1yfY0JPTt0ru6ibScIjkCbGYIMRylq',
      },
    ],
    diagram: 'pipeline',
    diagramCaption:
      'Delivery path on top, runtime path in the middle, monitoring underneath.',
    sections: [
      {
        heading: 'Problem',
        blocks: [
          {
            type: 'p',
            text: 'The application itself is simple: a form goes in, a professionally formatted PDF brochure comes out in English and Arabic, with the description written by an OpenAI model. The interesting part is everything around it: taking the service from a git push to a monitored deployment on a managed Kubernetes cluster.',
          },
        ],
      },
      {
        heading: 'Architecture',
        blocks: [
          {
            type: 'ul',
            items: [
              'Go backend on Fiber. Property data in MongoDB Atlas, descriptions from the OpenAI API, PDFs rendered with gofpdf and stored in S3.',
              'Multi-stage Docker build, image pushed to Amazon ECR.',
              'Deployment, Service and Secret manifests for Amazon EKS in `eu-north-1`.',
              'kube-prometheus-stack installed with Helm and custom values; Alertmanager routes to a Slack webhook.',
            ],
          },
        ],
      },
      {
        heading: 'Key decisions',
        blocks: [
          {
            type: 'p',
            text: '**Path-filtered pipeline.** The GitHub Actions workflow only runs when files under `backend/**` change. It builds the image, pushes it to ECR and updates the EKS Deployment, which rolls pods one at a time so the service stays up.',
          },
          {
            type: 'p',
            text: '**Operator-managed monitoring.** Using the Prometheus Operator stack instead of hand-written manifests means scrape targets and alert rules are Kubernetes resources that live next to the application.',
          },
          {
            type: 'p',
            text: '**Alerts go where people are.** Alertmanager posts to Slack, so a failing deployment is seen without anyone watching a dashboard.',
          },
        ],
      },
      {
        heading: 'Result',
        blocks: [
          {
            type: 'p',
            text: 'A push to the backend reaches production without manual steps, and the cluster reports its own health. The repository includes the manifests, the workflow and the monitoring values.',
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

/** Smaller projects shown as a grid, without a full page. */
export const moreProjects = [
  {
    title: 'DNS server in Go',
    summary:
      'An authoritative DNS server that answers UDP queries from in-memory records, with a REST API for managing them. The accompanying post is my most-reacted on Dev.to.',
    stack: ['Go', 'Fiber', 'UDP'],
    meta: '14 stars',
    links: [
      { label: 'Source', href: 'https://github.com/Denyme24/my-dns-server' },
      {
        label: 'Blog post',
        href: 'https://dev.to/denyme24/dns-explained-from-basics-to-building-my-own-dns-server-25o6',
      },
    ],
  },
  {
    title: 'CaseCanopy',
    summary:
      'Legal research assistant: retrieval over Supreme Court precedents, document generation for petitions and RTI requests, and an MCP integration.',
    stack: ['Go', 'FastAPI', 'RAG', 'MCP', 'Next.js'],
    meta: '4 stars',
    links: [
      { label: 'Source', href: 'https://github.com/Denyme24/CaseCanopy' },
      { label: 'Demo', href: 'https://www.youtube.com/watch?v=rX6vY_x8vrA' },
    ],
  },
  {
    title: 'MCP server from scratch',
    summary:
      'A Model Context Protocol server backed by MongoDB Atlas, built to explain how MCP clients and servers actually talk.',
    stack: ['JavaScript', 'MCP', 'MongoDB'],
    meta: 'Blog post',
    links: [
      { label: 'Source', href: 'https://github.com/Denyme24/my-mcp-server' },
      {
        label: 'Blog post',
        href: 'https://dev.to/denyme24/model-context-protocol-mcp-explained-built-from-scratch-4fpa',
      },
    ],
  },
] as const;
