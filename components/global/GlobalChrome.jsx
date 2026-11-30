import Link from "next/link";
import TuterlyMark from "@/components/brand/TuterlyMark";
import { TIKTOK_URL, TIKTOK_HANDLE } from "@/lib/global-site";

// Header and footer for tuterly.app (app/global/*). Deliberately small: a
// logo, one TikTok button, and honest footer links to the Australian site's
// Privacy and Terms (the same company runs both).

export function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M16.6 3c.4 2.2 1.9 3.9 4.1 4.2v3.1c-1.5 0-2.9-.4-4.1-1.2v6.3c0 3.2-2.6 5.6-5.7 5.6S5.2 18.6 5.2 15.4c0-3.4 3-6 6.4-5.5v3.2c-.3-.1-.6-.2-1-.2-1.4 0-2.5 1.1-2.5 2.5S9.3 18 10.7 18s2.6-1.1 2.6-2.6V3h3.3z" />
    </svg>
  );
}

export function GlobalHeader() {
  return (
    <header className="tg-header">
      <div className="tb-wrap tg-header__row">
        <Link href="/" aria-label="Tuterly home" className="tg-header__logo">
          <TuterlyMark height={30} />
        </Link>
        <a className="tg-pill tg-pill--dark" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
          <TikTokIcon size={16} /> Follow {TIKTOK_HANDLE}
        </a>
      </div>
    </header>
  );
}

export function GlobalFooter() {
  return (
    <footer className="tg-footer">
      <div className="tb-wrap tg-footer__row">
        <p>© {new Date().getFullYear()} Tuterly Pty Ltd · Melbourne, Australia</p>
        <nav aria-label="Footer" className="tg-footer__links">
          <a href="https://tuterly.com.au/privacy">Privacy</a>
          <a href="https://tuterly.com.au/terms">Terms</a>
          <a href="https://tuterly.com.au">tuterly.com.au</a>
        </nav>
      </div>
    </footer>
  );
}
