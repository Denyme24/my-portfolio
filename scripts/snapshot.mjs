// Refreshes the committed fallback data in content/snapshots/.
// Run with: npm run snapshot
import { writeFile } from 'node:fs/promises';

const REPOS = [
  'antrea-io/antrea',
  'karmada-io/karmada',
  'cartography-cncf/cartography',
  'openeverest/openeverest',
  'openeverest/openeverest.github.io',
  'kubeflow/community-distribution',
  'ohcnetwork/care_fe',
];

const query = [
  'author:Denyme24',
  'type:pr',
  'is:merged',
  ...REPOS.map((r) => `repo:${r}`),
].join(' ');

const headers = {
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

const prs = [];
for (let page = 1; page <= 3; page++) {
  const res = await fetch(
    `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=100&page=${page}`,
    { headers },
  );
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  const body = await res.json();
  for (const item of body.items) {
    prs.push({
      repo: item.repository_url.split('/').slice(-2).join('/'),
      number: item.number,
      title: item.title,
      url: item.html_url,
      mergedAt: item.pull_request?.merged_at ?? '',
      backport: /^automated cherry pick/i.test(item.title),
    });
  }
  if (prs.length >= body.total_count || body.items.length === 0) break;
}
prs.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
await writeFile(
  'content/snapshots/oss.json',
  JSON.stringify({ prs, fetchedAt: new Date().toISOString() }, null, 2) + '\n',
);

const devto = await fetch(
  'https://dev.to/api/articles?username=denyme24&per_page=30',
);
if (!devto.ok) throw new Error(`dev.to responded ${devto.status}`);
const articles = (await devto.json()).map((a) => ({
  title: a.title.replace(/\.$/, ''),
  url: a.url,
  description: a.description,
  publishedAt: a.published_at,
  reactions: a.positive_reactions_count,
  readingMinutes: a.reading_time_minutes,
  tags: a.tag_list,
}));
await writeFile(
  'content/snapshots/devto.json',
  JSON.stringify(articles, null, 2) + '\n',
);

console.log(`Saved ${prs.length} pull requests and ${articles.length} posts.`);
