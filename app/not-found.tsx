import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="label">
        <span className="text-warn">404</span> / not found
      </p>
      <h1 className="mt-4 text-3xl font-bold sm:text-5xl">
        This route does not resolve.
      </h1>
      <p className="mt-4 max-w-md leading-7 text-muted">
        The page may have moved in the redesign. The work, open source and
        writing pages are all reachable from the home page.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">back to home</Link>
      </Button>
    </div>
  );
}
