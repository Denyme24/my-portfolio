import { Fragment } from 'react';

import { Mark, type Tone } from '@/components/sketch/sketch';

/**
 * Renders a heading string, marking any *starred* words by hand. The text
 * content is unchanged, so headings read the same to assistive tech.
 */
export function Emph({
  text,
  mark = 'underline',
  tone = 'tone',
  boil,
}: {
  text: string;
  mark?: 'underline' | 'circle' | 'highlight';
  tone?: Tone;
  boil?: 'hover' | 'always';
}) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, index) =>
        part.startsWith('*') ? (
          <Mark key={index} type={mark} tone={tone} boil={boil}>
            <em
              className={
                mark === 'highlight' ? 'not-italic' : 'not-italic text-tone'
              }
            >
              {part.slice(1, -1)}
            </em>
          </Mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
