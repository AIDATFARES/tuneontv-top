'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * TuneOnTV mark: a tuning ring with a play triangle on a solid cherry-red rounded square.
 * Same drawing as public/brand/tuneontv-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ls-logo__mark">
      <rect width="64" height="64" rx="14" fill="#b3203b" />
      <circle cx="32" cy="32" r="20" fill="none" stroke="#ffffff" strokeWidth="4.5" />
      <path d="M27 23l15 9-15 9z" fill="#ffffff" />
      <circle cx="32" cy="9.5" r="3.6" fill="#25262b" />
    </svg>
  );
}

/** TuneOnTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="ls-logo" aria-label="TuneOnTV, home" onClick={onClick}>
      <LogoMark />
      <span className="ls-logo__text">
        <span className="ls-logo__name">TuneOn</span>
        <span className="ls-logo__sub">TV</span>
      </span>
    </Link>
  );
}
