import type { Metadata } from 'next';

import { PageHeader } from '@/components/page-header';
import { PostList } from '@/components/post-list';
import { getPosts } from '@/lib/posts';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Posts on Kubernetes, Istio, Content Security Policy, MCP and DNS, including one on the official OpenEverest blog.',
  alternates: { canonical: '/writing' },
};

export default async function WritingPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHeader
        label="writing"
        title="I write up what I *build*."
        intro="Long-form posts that explain the problem first and include the parts that did not work."
      />
      <div className="container-page py-12">
        <PostList posts={posts} />
      </div>
    </>
  );
}
