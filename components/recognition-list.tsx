import Image from 'next/image';

import { Sketch } from '@/components/sketch/sketch';
import type { Recognition } from '@/content/recognition';

export function RecognitionList({ items }: { items: Recognition[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="card card-hover sk-hover flex flex-col">
          <Sketch boil="hover" color="rgb(var(--fg) / 0.8)" />
          {item.image && (
            <div className="relative m-4 mb-0 aspect-[16/7] overflow-hidden bg-raised [border-radius:4px_7px_3px_6px]">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 768px) 34rem, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="label !text-tone">{item.meta}</p>
            <h3 className="mt-2.5 text-xl font-bold">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">
              {item.detail}
            </p>
            {item.href && (
              <a
                href={item.href}
                className="link mt-4 self-start font-hand text-sm"
              >
                {item.linkLabel}
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
