import TuterlyMark from "@/components/brand/TuterlyMark";
import { TIKTOK_URL, TIKTOK_HANDLE, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/global-site";

// Header and footer for tuterly.app (app/global/*). Deliberately small: a
// logo, the TikTok and Instagram links, and honest footer links to the Australian site's
// Privacy and Terms (the same company runs both).

export function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M16.6 3c.4 2.2 1.9 3.9 4.1 4.2v3.1c-1.5 0-2.9-.4-4.1-1.2v6.3c0 3.2-2.6 5.6-5.7 5.6S5.2 18.6 5.2 15.4c0-3.4 3-6 6.4-5.5v3.2c-.3-.1-.6-.2-1-.2-1.4 0-2.5 1.1-2.5 2.5S9.3 18 10.7 18s2.6-1.1 2.6-2.6V3h3.3z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="17.4" cy="6.6" r="1.4" fill="currentColor" />
    </svg>
  );
}

// Both accounts, as a pair of buttons (the hero and the vault page) or round icons (the header).
export function SocialLinks({ variant = "buttons" }) {
  if (variant === "icons") {
    return (
      <div className="tg-socials tg-socials--icons">
        <a className="tg-icon-btn" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label={`Tuterly on TikTok, ${TIKTOK_HANDLE}`}><TikTokIcon size={18} /></a>
        <a className="tg-icon-btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`Tuterly on Instagram, ${INSTAGRAM_HANDLE}`}><InstagramIcon size={18} /></a>
      </div>
    );
  }
  return (
    <div className="tg-socials">
      <a className="tb-btn tb-btn--primary tg-btn-social" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
        <TikTokIcon size={20} /> <span>TikTok <span className="tg-handle">{TIKTOK_HANDLE}</span></span>
      </a>
      <a className="tb-btn tb-btn--secondary tg-btn-social" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
        <InstagramIcon size={20} /> <span>Instagram <span className="tg-handle">{INSTAGRAM_HANDLE}</span></span>
      </a>
    </div>
  );
}

export function GlobalHeader({ active }) {
  return (
    <header className="tg-header">
      <div className="tb-wrap tg-header__row">
        <a href="/" aria-label="Tuterly home" className="tg-header__logo">
          <TuterlyMark height={30} />
        </a>
        <nav className="tg-tabs" aria-label="Site">
          {[["home", "/", "Home"], ["sheets", "/sheets", "Cheat Sheets"]].map(([id, href, label]) => (
            <a key={id} href={href} className={`tg-tab tg-tab--${id}${active === id ? " is-on" : ""}`} aria-current={active === id ? "page" : undefined}>{label}</a>
          ))}
          <a href="/early" className={`tg-tab tg-tab--unlock${active === "early" ? " is-on" : ""}`} aria-label="Unlock a reward with a video answer"><span aria-hidden="true">🎁</span><span className="tg-tab__word"> Unlock</span></a>
        </nav>
        <SocialLinks variant="icons" />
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
          <a href="/sheets">Cheat Sheets</a>
          <a href="https://tuterly.com.au/privacy">Privacy</a>
          <a href="https://tuterly.com.au/terms">Terms</a>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://tuterly.com.au">tuterly.com.au</a>
        </nav>
      </div>
    </footer>
  );
}
