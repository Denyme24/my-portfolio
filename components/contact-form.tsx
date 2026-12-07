'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

import { Button } from '@/components/ui/button';

type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent' }
  | { state: 'error'; message: string };

const fieldClass =
  'mt-2 w-full border-[1.5px] border-fg/45 bg-transparent px-3.5 py-2.5 font-sans text-[0.95rem] text-fg [border-radius:4px_9px_5px_8px] placeholder:text-muted/70 focus:border-sun focus:outline-none';

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: 'sending' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: new FormData(form),
      });
      const body = (await res.json()) as { message?: string };
      if (!res.ok) {
        throw new Error(body.message ?? 'Something went wrong.');
      }
      form.reset();
      setStatus({ state: 'sent' });
    } catch (error) {
      setStatus({
        state: 'error',
        message:
          error instanceof Error ? error.message : 'Something went wrong.',
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-script text-2xl font-semibold text-muted">
          name
          <input
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            className={fieldClass}
          />
        </label>
        <label className="block font-script text-2xl font-semibold text-muted">
          email
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={fieldClass}
          />
        </label>
      </div>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden className="hidden">
        <label>
          company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="block font-script text-2xl font-semibold text-muted">
        message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          className={fieldClass}
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status.state === 'sending'}>
          <Send className="h-4 w-4" aria-hidden />
          {status.state === 'sending' ? 'sending…' : 'send message'}
        </Button>
        <p role="status" aria-live="polite" className="text-sm">
          {status.state === 'sent' && (
            <span className="text-ok">Sent. Thank you, I will reply soon.</span>
          )}
          {status.state === 'error' && (
            <span className="text-warn">
              {status.message} You can also email{' '}
              <a href={`mailto:${email}`} className="link">
                {email}
              </a>
              .
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
