'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Pencil, Search, X } from 'lucide-react';

import { toggleDoodle } from '@/components/doodle';
import { Logo } from '@/components/logo';
import { Sketch } from '@/components/sketch/sketch';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const navItems = [
  { label: 'work', href: '/work' },
  { label: 'open source', href: '/open-source' },
  { label: 'writing', href: '/writing' },
  { label: 'resume', href: '/resume' },
  { label: 'contact', href: '/contact' },
];

export function openCommandPalette() {
  window.dispatchEvent(new Event('command-palette:open'));
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="no-print sticky top-0 z-40 bg-bg/90 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          className="wiggle flex items-center gap-2.5 font-hand text-[1.05rem] font-bold"
        >
          <Logo className="h-7 w-7" />
          naman
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'relative px-3 py-1.5 font-hand text-[0.95rem] transition-colors',
                isActive(item.href) ? 'text-sun' : 'text-fg/70 hover:text-fg',
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <Sketch
                  shape="underline"
                  pad={-10}
                  color="rgb(var(--sun))"
                  weight={2}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command menu"
            className="wobble hidden h-9 items-center gap-2 border-[1.5px] border-fg/40 px-3 font-hand text-[0.85rem] text-muted transition-colors hover:border-sun hover:text-sun sm:flex"
          >
            <Search className="h-3.5 w-3.5" aria-hidden />
            <span>search</span>
            <kbd className="wobble-2 border border-fg/30 px-1.5 font-mono text-[0.65rem]">
              ⌘K
            </kbd>
          </button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Draw on the page"
            title="Draw on the page"
            onClick={toggleDoodle}
            className="hover:text-sun"
          >
            <Pencil className="h-4 w-4" aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden />
            ) : (
              <Menu className="h-4 w-4" aria-hidden />
            )}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-dashed border-fg/25 bg-bg md:hidden"
        >
          <ul className="container-page py-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'block py-3 font-hand text-base',
                    isActive(item.href) ? 'text-sun' : 'text-fg',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
