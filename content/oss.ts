/** Upstream projects whose merged pull requests are shown on the site. */
export type OssProject = {
  key: string;
  name: string;
  about: string;
  cncf: boolean;
  repos: string[];
  /** The pull request shown beside the project, as `owner/repo#number`. */
  featured: string;
};

export const ossProjects: OssProject[] = [
  {
    key: 'antrea',
    name: 'Antrea',
    about: 'Kubernetes networking (CNI) built on Open vSwitch',
    cncf: true,
    repos: ['antrea-io/antrea'],
    featured: 'antrea-io/antrea#7883',
  },
  {
    key: 'karmada',
    name: 'Karmada',
    about: 'Multi-cluster Kubernetes orchestration',
    cncf: true,
    repos: ['karmada-io/karmada'],
    featured: 'karmada-io/karmada#7365',
  },
  {
    key: 'cartography',
    name: 'Cartography',
    about: 'Infrastructure asset graph in Neo4j',
    cncf: true,
    repos: ['cartography-cncf/cartography'],
    featured: 'cartography-cncf/cartography#2473',
  },
  {
    key: 'openeverest',
    name: 'OpenEverest',
    about: 'Open source database platform on Kubernetes',
    cncf: true,
    repos: ['openeverest/openeverest', 'openeverest/openeverest.github.io'],
    featured: 'openeverest/openeverest#2465',
  },
  {
    key: 'kubeflow',
    name: 'Kubeflow',
    about: 'Machine learning toolkit for Kubernetes',
    cncf: true,
    repos: ['kubeflow/community-distribution'],
    featured: 'kubeflow/community-distribution#3326',
  },
  {
    key: 'care',
    name: 'CARE',
    about: 'Open Healthcare Network hospital platform (frontend)',
    cncf: false,
    repos: ['ohcnetwork/care_fe'],
    featured: 'ohcnetwork/care_fe#13194',
  },
];

export const ossRepos = ossProjects.flatMap((p) => p.repos);

export type OssHighlight = {
  project: string;
  title: string;
  href: string;
  ref: string;
  problem: string;
  fix: string;
  /** A feature is labelled "built" on the page; everything else is a fix. */
  kind?: 'feature';
};

/** Short write-ups of the pull requests worth reading, taken from their descriptions. */
export const ossHighlights: OssHighlight[] = [
  {
    project: 'Antrea',
    title:
      'IPFIX exporter reported huge traffic counters when a counter went backwards',
    ref: 'antrea-io/antrea#7883',
    href: 'https://github.com/antrea-io/antrea/pull/7883',
    problem:
      'The flow exporter computed packet and byte deltas with int64 arithmetic on uint64 counters. A negative delta wrapped to an enormous value when cast back, and counters above MaxInt64 overflowed the other way.',
    fix: 'Switched to overflow-safe uint64 comparison and subtraction, clamping to zero with a log line when a counter goes backwards. This matches what the gRPC exporter already did. Added a test that forces all four deltas negative. The fix was backported to two release branches.',
  },
  {
    project: 'Antrea',
    title: 'BGP Policy controller could panic after a watch reconnect',
    ref: 'antrea-io/antrea#7851',
    href: 'https://github.com/antrea-io/antrea/pull/7851',
    problem:
      'All five delete handlers did unchecked type assertions. When an informer reconnects it can deliver a DeletedFinalStateUnknown tombstone instead of the typed object, which crashed the handler.',
    fix: 'Each handler now unwraps the tombstone, using the pattern already established in the egress and node-route controllers. Also removed a duplicated cache-sync entry and added tests covering every handler.',
  },
  {
    project: 'Karmada',
    title: 'A misconfigured FieldOverrider silently cleared fields',
    ref: 'karmada-io/karmada#7365',
    href: 'https://github.com/karmada-io/karmada/pull/7365',
    problem:
      'An overrider with neither a JSON nor a YAML patch passed validation and wiped the target field at runtime. The log messages for the two patch types were also swapped, which made it harder to trace.',
    fix: 'Validation now requires exactly one of JSON or YAML, and the log messages are corrected. Test cases cover both changes.',
  },
  {
    project: 'Cartography',
    kind: 'feature',
    title: 'IPv6 addresses for EC2 instances and network interfaces',
    ref: 'cartography-cncf/cartography#2473',
    href: 'https://github.com/cartography-cncf/cartography/pull/2473',
    problem:
      'The EC2 sync stored no IPv6 addresses, for instances or for network interfaces.',
    fix: 'Added an EC2Ipv6Address node, a primary IPv6 field on instances and an IPV6_ADDRESS relationship from network interfaces. The node carries the Ip label, so AAAA DNS records link to it through the existing DNS_POINTS_TO relationship. Verified against a real AWS account with instances that have one, several and no IPv6 addresses.',
  },
  {
    project: 'OpenEverest',
    kind: 'feature',
    title: 'Plugin Developer Playground: test a UI schema without a cluster',
    ref: 'openeverest/openeverest#2465',
    href: 'https://github.com/openeverest/openeverest/pull/2465',
    problem:
      'Plugin authors had to deploy a Provider CRD to a cluster to see how their UI schema rendered.',
    fix: "A split-pane YAML editor with a live form preview and two-layer validation, built inside the app's strict Content Security Policy. About 2,000 lines across 32 files, from my LFX mentorship.",
  },
  {
    project: 'OpenEverest',
    kind: 'feature',
    title: 'Proxy configuration in the database wizard',
    ref: 'openeverest/openeverest#2108',
    href: 'https://github.com/openeverest/openeverest/pull/2108',
    problem:
      'The UI had no field for spec.proxy.config, the configuration of the proxy in front of each database.',
    fix: 'Added it to the Advanced Configuration step with a label per engine (Proxy for MySQL, PgBouncer for PostgreSQL, Router for MongoDB), hidden for MongoDB when sharding is off. It covers the wizard, the overview and the edit dialog, keeps any existing value on update, and ships with unit and end-to-end tests.',
  },
  {
    project: 'Cartography',
    title: 'One classifier for GCP API errors, replacing ad-hoc parsing',
    ref: 'cartography-cncf/cartography#2502',
    href: 'https://github.com/cartography-cncf/cartography/pull/2502',
    problem:
      'Each GCP module parsed HttpError bodies and headers its own way. Several call sites read the wrong fields, which raised KeyError or logged the wrong reason.',
    fix: 'Added classify_gcp_http_error, which maps any error to one of six categories and never raises, with table-driven tests over REST and gRPC-transcoded payloads. Migrated DNS, GKE and Vertex AI here, then Compute and project sync in a follow-up (#2530), with behaviour unchanged.',
  },
  {
    project: 'Antrea',
    title: 'Multi-cluster WireGuard updated every peer on every sync',
    ref: 'antrea-io/antrea#7951',
    href: 'https://github.com/antrea-io/antrea/pull/7951',
    problem:
      'When a ClusterInfoImport had not changed, syncWireGuard logged that it was skipping the peer and then updated the peer and route anyway.',
    fix: 'Added the missing continue, with tests for the unchanged case, a new import, a changed service CIDR and a changed public key.',
  },
  {
    project: 'Antrea',
    title: 'Bulk connection delete left stale metrics and queue entries',
    ref: 'antrea-io/antrea#7935',
    href: 'https://github.com/antrea-io/antrea/pull/7935',
    problem:
      'DeleteAllConnections cleared the connection map but not the conntrack metric or the expiry priority queue, so both kept reporting connections that no longer existed.',
    fix: 'Added a Clear method to the priority queue (heap and key index together) and reset the metric in the same path, with unit tests for both.',
  },
  {
    project: 'Cartography',
    title: 'Idle Neo4j connections dropped mid-sync on Aura and clusters',
    ref: 'cartography-cncf/cartography#2471',
    href: 'https://github.com/cartography-cncf/cartography/pull/2471',
    problem:
      'Long syncs reused connections the server had already closed, surfacing as SessionExpired and ConnectionResetError.',
    fix: "Exposed the Neo4j driver's liveness-check timeout as a CLI flag and config attribute, so idle connections are pinged before reuse. Default behaviour is unchanged.",
  },
];
