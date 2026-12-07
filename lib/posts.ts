import type { Post } from '@/components/post-list';
import { externalPosts } from '@/content/writing';
import { getArticles } from '@/lib/devto';

/** dev.to posts and externally published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const articles = await getArticles();
  const posts: Post[] = [
    ...articles.map((article) => ({
      title: article.title,
      url: article.url,
      description: article.description,
      publishedAt: article.publishedAt,
      venue: 'dev.to',
      reactions: article.reactions,
      readingMinutes: article.readingMinutes,
    })),
    ...externalPosts.map((post) => ({ ...post })),
  ];
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
