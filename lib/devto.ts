import snapshot from '@/content/snapshots/devto.json';
import { site } from '@/lib/site';

export type Article = {
  title: string;
  url: string;
  description: string;
  publishedAt: string;
  reactions: number;
  readingMinutes: number;
  tags: string[];
};

type DevtoArticle = {
  title: string;
  url: string;
  description: string;
  published_at: string;
  positive_reactions_count: number;
  reading_time_minutes: number;
  tag_list: string[];
};

/** dev.to posts, with the committed snapshot as a fallback. */
export async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch(
      `https://dev.to/api/articles?username=${site.devtoUser}&per_page=30`,
      { next: { revalidate: 60 * 60 * 24 } },
    );
    if (!res.ok) throw new Error(`dev.to responded ${res.status}`);
    const items = (await res.json()) as DevtoArticle[];
    if (items.length === 0) throw new Error('dev.to returned no articles');
    return items.map((a) => ({
      title: a.title.replace(/\.$/, ''),
      url: a.url,
      description: a.description,
      publishedAt: a.published_at,
      reactions: a.positive_reactions_count,
      readingMinutes: a.reading_time_minutes,
      tags: a.tag_list,
    }));
  } catch {
    return snapshot as Article[];
  }
}
