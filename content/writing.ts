/** Posts published somewhere other than dev.to. */
export const externalPosts = [
  {
    title: 'Sharding MongoDB on OpenEverest',
    url: 'https://openeverest.io/blog/mongodb-sharding-on-openeverest/',
    venue: 'Official OpenEverest blog',
    publishedAt: '2026-05-26T00:00:00Z',
    description:
      'How to run a sharded MongoDB cluster on Kubernetes with OpenEverest, written for the project blog.',
  },
] as const;

/** dev.to post that earned the Kubernetes badge. */
export const badgePostSlug =
  'learning-istio-the-hard-way-a-real-service-mesh-lab-with-canary-mtls-and-tracing';

/**
 * One-line summaries for dev.to posts, matched on a fragment of the URL.
 * The descriptions dev.to generates are just the first words of the post.
 */
export const postSummaries: { match: string; summary: string }[] = [
  {
    match: 'building-a-live-ui-schema-playground',
    summary:
      'What I built during LFX Mentorship: a YAML editor with live form preview under a strict CSP, including the iframe version I threw away.',
  },
  {
    match: 'learning-istio-the-hard-way',
    summary:
      'A real three-service app on Kubernetes with canary routing, strict mTLS, circuit breaking and tracing, explained hop by hop.',
  },
  {
    match: 'model-context-protocol-mcp',
    summary:
      'What MCP is, how clients and servers talk, and a server built from scratch against MongoDB Atlas.',
  },
  {
    match: 'we-came-we-coded',
    summary:
      "How our team built the sustainability platform that won FantomCode'25.",
  },
  {
    match: 'dns-explained',
    summary:
      'DNS from first principles, then an authoritative DNS server in Go that answers UDP queries.',
  },
];
