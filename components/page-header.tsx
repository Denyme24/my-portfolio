import { Emph } from '@/components/emph';
import type { Tone } from '@/components/sketch/sketch';

export function PageHeader({
  label,
  title,
  intro,
  tone = 'sun',
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  tone?: Exclude<Tone, 'tone'>;
  children?: React.ReactNode;
}) {
  return (
    <div className={`tone-${tone}`}>
      <div className="container-page relative pb-2 pt-12 sm:pt-16">
        <p className="label">
          <span className="text-tone">~</span> / {label}
        </p>
        <h1 className="mt-4 max-w-4xl text-[2rem] font-bold leading-[1.15] sm:text-5xl sm:leading-[1.12]">
          <Emph text={title} />
        </h1>
        {intro && (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{intro}</p>
        )}
        {children}
      </div>
    </div>
  );
}
