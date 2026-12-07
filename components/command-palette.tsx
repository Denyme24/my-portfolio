'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';

import { profile } from '@/content/profile';
import { caseStudies } from '@/content/projects';

const pages = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Open source contributions', href: '/open-source' },
  { label: 'Writing', href: '/writing' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

const itemClass =
  'wobble flex cursor-pointer items-center justify-between border-[1.5px] border-transparent px-3 py-2 font-hand text-[0.95rem] text-fg data-[selected=true]:border-sun data-[selected=true]:text-sun';
const groupClass =
  '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-script [&_[cmdk-group-heading]]:text-xl [&_[cmdk-group-heading]]:text-muted';

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('command-palette:open', onOpen);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('command-palette:open', onOpen);
    };
  }, []);

  const run = useCallback((action: () => void) => {
    setOpen(false);
    action();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      overlayClassName="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[18vh] z-50 w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden border-2 border-fg/70 bg-surface shadow-[6px_8px_0_rgb(0_0_0/0.5)] [border-radius:8px_14px_9px_16px]"
    >
      <Command.Input
        placeholder="Jump to a page or run a command…"
        className="w-full border-b border-dashed border-fg/30 bg-transparent px-4 py-3.5 font-hand text-base text-fg outline-none placeholder:text-muted"
      />
      <Command.List className="max-h-[22rem] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
          Nothing matches.
        </Command.Empty>

        <Command.Group heading="Pages" className={groupClass}>
          {pages.map((page) => (
            <Command.Item
              key={page.href}
              className={itemClass}
              onSelect={() => run(() => router.push(page.href))}
            >
              {page.label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Case studies" className={groupClass}>
          {caseStudies.map((study) => (
            <Command.Item
              key={study.slug}
              className={itemClass}
              onSelect={() => run(() => router.push(`/work/${study.slug}`))}
            >
              {study.title}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions" className={groupClass}>
          <Command.Item className={itemClass} onSelect={copyEmail}>
            {copied ? 'Copied' : 'Copy email address'}
            <span className="font-mono text-xs text-muted">
              {profile.email}
            </span>
          </Command.Item>
          <Command.Item
            className={itemClass}
            onSelect={() => run(() => window.open(profile.links.resumePdf))}
          >
            Open resume PDF
          </Command.Item>
          <Command.Item
            className={itemClass}
            onSelect={() => run(() => window.open(profile.links.github))}
          >
            Open GitHub profile
          </Command.Item>
          <Command.Item
            className={itemClass}
            onSelect={() => run(() => window.open(profile.links.linkedin))}
          >
            Open LinkedIn profile
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
