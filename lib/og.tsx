import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Shared social-card layout. */
export function ogImage({
  label,
  title,
  footer,
}: {
  label: string;
  title: string;
  footer: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#0F0F12',
          color: '#EEEAE2',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 6,
              background: '#FFD34D',
            }}
          />
          <div style={{ fontSize: 30, color: '#A09C96' }}>{label}</div>
        </div>
        <div
          style={{
            fontSize: title.length > 40 ? 68 : 84,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 30, color: '#FFD34D' }}>{footer}</div>
      </div>
    ),
    ogSize,
  );
}
