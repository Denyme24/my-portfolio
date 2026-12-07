/** The mark: an "N" drawn twice over with a marker, inside a rough box. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className} fill="none">
      <g
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.8"
      >
        <path d="M2.4 4.6C10.5 3.6 20.6 4.1 29.3 3.4" />
        <path d="M28.3 2.5C28.9 11.2 28.2 20.4 28.9 29.5" />
        <path d="M29.6 28.4C20.2 29 11.3 28.1 2.6 29" />
        <path d="M3.6 29.7C3.1 20.6 3.9 11.2 3.2 2.9" />
      </g>
      <g stroke="rgb(var(--sun))" strokeLinecap="round">
        <path
          d="M9.5 23.9C9.9 18.3 9.3 13.3 9.9 8.1M9.1 8.8C13.2 13.7 17.3 19 22.7 23.7M22.3 24.2C22.8 18.1 22.1 13.1 22.7 7.5"
          strokeWidth="2.6"
        />
        <path
          d="M10.7 22.6C11 17.9 10.4 13.6 10.9 9.7M10.3 8.2C14.7 13.3 18.2 17.9 23.4 22.3M21.3 23.1C21.8 18 21.3 13.5 21.8 9"
          strokeWidth="1.1"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}
