import snapshot from '@/content/snapshots/oss.json';
import { ossProjects, ossRepos } from '@/content/oss';
import { site } from '@/lib/site';

export type PullRequest = {
  repo: string;
  number: number;
  title: string;
  url: string;
  mergedAt: string;
  /** Automated cherry-pick of a fix onto a release branch. */
  backport: boolean;
};

export type OssData = {
  prs: PullRequest[];
  fetchedAt: string;
  /** False when the committed snapshot is being shown. */
  live: boolean;
};

type SearchItem = {
  number: number;
  title: string;
  html_url: string;
  repository_url: string;
  pull_request?: { merged_at: string | null };
};

const DAY = 60 * 60 * 24;

function toPullRequest(item: SearchItem): PullRequest {
  return {
    repo: item.repository_url.split('/').slice(-2).join('/'),
    number: item.number,
    title: item.title,
    url: item.html_url,
    mergedAt: item.pull_request?.merged_at ?? '',
    backport: /^automated cherry pick/i.test(item.title),
  };
}

/**
 * Merged pull requests in the allowlisted upstream repositories. Falls back to
 * the committed snapshot when GitHub is unreachable or rate limited, so a
 * build never fails and the table is never empty.
 */
export async function getOssData(): Promise<OssData> {
  const query = [
    `author:${site.githubUser}`,
    'type:pr',
    'is:merged',
    ...ossRepos.map((r) => `repo:${r}`),
  ].join(' ');

  try {
    const prs: PullRequest[] = [];
    for (let page = 1; page <= 3; page++) {
      const res = await fetch(
        `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=100&page=${page}`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
            ...(process.env.GITHUB_TOKEN
              ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
              : {}),
          },
          next: { revalidate: DAY },
        },
      );
      if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
      const body = (await res.json()) as {
        total_count: number;
        items: SearchItem[];
      };
      prs.push(...body.items.map(toPullRequest));
      if (prs.length >= body.total_count || body.items.length === 0) break;
    }
    if (prs.length === 0) throw new Error('GitHub returned no pull requests');
    prs.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
    return { prs, fetchedAt: new Date().toISOString(), live: true };
  } catch {
    return { ...(snapshot as Omit<OssData, 'live'>), live: false };
  }
}

export type ProjectSummary = {
  key: string;
  name: string;
  about: string;
  cncf: boolean;
  prs: PullRequest[];
  merged: number;
  backports: number;
  /** The pull request shown beside the project on the home page. */
  headline?: PullRequest;
};

export function summarise(prs: PullRequest[]): ProjectSummary[] {
  return ossProjects.map((project) => {
    const own = prs.filter((pr) => project.repos.includes(pr.repo));
    return {
      key: project.key,
      name: project.name,
      about: project.about,
      cncf: project.cncf,
      prs: own,
      merged: own.length,
      backports: own.filter((pr) => pr.backport).length,
      // The hand-picked pull request, or the newest original change if it
      // is missing from the data.
      headline:
        own.find((pr) => `${pr.repo}#${pr.number}` === project.featured) ??
        own.find((pr) => !pr.backport) ??
        own[0],
    };
  });
}
