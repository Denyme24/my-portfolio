import { Github, Linkedin, Mail } from 'lucide-react';

import { Logo } from '@/components/logo';
import { Squiggle } from '@/components/sketch/doodles';
import { Sketch } from '@/components/sketch/sketch';
import { profile } from '@/content/profile';

export function SiteFooter() {
  return (
    <footer className="no-print rule-t mt-24">
      <Sketch shape="top" color="rgb(var(--fg) / 0.4)" />
      <div className="container-page flex flex-col gap-6 pb-10 pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2.5 font-hand text-base font-bold">
            <Logo className="h-6 w-6" />
            naman
          </p>
          <p className="mt-1 flex items-center gap-3 font-script text-xl text-muted">
            {profile.role}
            <Squiggle className="text-sun/70" />
          </p>
        </div>
        <ul className="flex items-center gap-1">
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="wobble flex h-9 w-9 items-center justify-center text-muted transition-colors hover:text-sun"
            >
              <Mail className="h-4 w-4" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={profile.links.github}
              aria-label="GitHub"
              className="wobble flex h-9 w-9 items-center justify-center text-muted transition-colors hover:text-sun"
            >
              <Github className="h-4 w-4" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={profile.links.linkedin}
              aria-label="LinkedIn"
              className="wobble flex h-9 w-9 items-center justify-center text-muted transition-colors hover:text-sun"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={profile.links.devto}
              className="flex h-9 items-center justify-center px-2 font-hand text-sm text-muted transition-colors hover:text-sun"
            >
              dev.to
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
