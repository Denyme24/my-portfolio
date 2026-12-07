import { badgePostSlug, postSummaries } from '@/content/writing';
import { formatDate } from '@/lib/site';

export type Post = {
  title: string;
  url: string;
  description: string;
  publishedAt: string;
  venue: string;
  reactions?: number;
  readingMinutes?: number;
};

function summaryFor(post: Post) {
  return (
    postSummaries.find((entry) => post.url.includes(entry.match))?.summary ??
    post.description
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="space-y-10">
      {posts.map((post) => (
        <li key={post.url}>
          <a
            href={post.url}
            className="group grid gap-x-10 gap-y-1 md:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <p className="font-script text-[1.3rem] font-semibold leading-tight text-tone">
              {formatDate(post.publishedAt)}
              <span className="mt-1 block font-hand text-[0.8rem] font-normal text-muted">
                {post.venue}
              </span>
            </p>
            <div>
              <h3 className="text-lg font-bold leading-snug decoration-tone decoration-wavy decoration-1 underline-offset-[6px] group-hover:underline">
                {post.title}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                {summaryFor(post)}
              </p>
              <p className="mt-2.5 flex flex-wrap items-center gap-2 font-hand text-[0.8rem] text-muted">
                {post.readingMinutes ? (
                  <span>{post.readingMinutes} min read</span>
                ) : null}
                {post.reactions ? (
                  <span>· {post.reactions} reactions</span>
                ) : null}
                {post.url.includes(badgePostSlug) && (
                  <span className="chip !border-mint/60 !text-mint">
                    Kubernetes badge
                  </span>
                )}
              </p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
