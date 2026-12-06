"use client";

import { useEffect, useId, useRef, useState } from "react";
import { HONEYPOT_FIELD } from "@/lib/public-form-guard";
import { trackEvent } from "@/lib/analytics";
import LoopVideo from "./LoopVideo";

// The early-access list on tuterly.app. Posts to /api/social-signup, which keeps
// these sign-ups in their own table (social_signups), apart from the Australian
// site's study_waitlist, and sends one welcome email from Quinn.
// It asks only whether a student or a parent is signing up, and an email.
// The Golden Vault Key reward sits above the form; once someone is on the list it
// tucks away and the "You're on the list" panel pops up in its place.

// the early sign-up reward, as a legendary item: a shimmering LEGENDARY badge,
// an "Only before launch" stamp, sparkles round the edge, and the key itself
// spinning and glinting with Quinn peeking out (a 4-second silent loop,
// tuterly-videos/quinn-key-spin). "Gone for good" holds because the app only
// grants the key to waitlist emails (tuterly-study golden-vault-key).
function Reward() {
  return (
    <div className="tg-reward tg-reward--legendary">
      <span className="tg-reward__stamp" aria-hidden="true">Only before launch</span>
      {[1, 2, 3, 4].map((i) => <span key={i} className={`tg-reward__spark tg-reward__spark--${i}`} aria-hidden="true" />)}
      <LoopVideo
        className="tg-reward__img"
        src="/global/key-spin.mp4"
        eager
        poster="/global/key-spin.jpg"
        aria-label="The Golden Vault Key spinning and glinting, with Quinn peeking out from behind it"
      />
      <div className="tg-reward__text">
        <p className="tg-reward__tag"><span className="tg-legendary">✨ Legendary item</span></p>
        <p className="tg-reward__title">The Golden Vault Key 🔑</p>
        <p className="tg-reward__body">
          The rarest item available, only claimable for those who join before the Tuterly app is released. After that,
          it&rsquo;s gone for good!
        </p>
      </div>
    </div>
  );
}

// after a sign-up: the key slides into a padlock, turns, and the lock pops open
// ("Click! 🔓"), then the "You're on the list" panel takes over
function Unlocking() {
  return (
    <div className="tg-unlock" role="status" aria-live="polite">
      <svg className="tg-unlock__svg" viewBox="0 0 240 200" aria-hidden="true">
        <defs>
          <linearGradient id="tg-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF1A8" /><stop offset="0.5" stopColor="#FFD34D" /><stop offset="1" stopColor="#D99A00" />
          </linearGradient>
        </defs>
        <g className="tg-unlock__shackle">
          <path d="M92 118 V68 a28 28 0 0 1 56 0 V118" fill="none" stroke="#9A6B00" strokeWidth="20" strokeLinecap="round" />
          <path d="M92 118 V68 a28 28 0 0 1 56 0 V118" fill="none" stroke="#C9CED6" strokeWidth="12" strokeLinecap="round" />
        </g>
        <rect x="70" y="92" width="100" height="84" rx="18" fill="url(#tg-gold)" stroke="#9A6B00" strokeWidth="5" />
        <circle cx="120" cy="128" r="10" fill="#5C4A12" />
        <rect x="116" y="130" width="8" height="22" rx="3" fill="#5C4A12" />
        <g className="tg-unlock__key">
          <rect x="62" y="132" width="60" height="9" rx="3" fill="url(#tg-gold)" stroke="#9A6B00" strokeWidth="3" />
          <rect x="88" y="139" width="8" height="10" rx="2" fill="url(#tg-gold)" stroke="#9A6B00" strokeWidth="3" />
          <circle cx="50" cy="136" r="17" fill="url(#tg-gold)" stroke="#9A6B00" strokeWidth="4" />
          <circle cx="50" cy="136" r="6" fill="#FFF8DA" stroke="#9A6B00" strokeWidth="3" />
        </g>
        {[[40, 60], [200, 70], [30, 170], [210, 160], [120, 22]].map(([x, y], i) => (
          <path key={i} className="tg-unlock__star" style={{ transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 12} Q${x} ${y} ${x + 12} ${y} Q${x} ${y} ${x} ${y + 12} Q${x} ${y} ${x - 12} ${y} Q${x} ${y} ${x} ${y - 12}Z`} fill="#F5B301" />
        ))}
      </svg>
      <p className="tg-unlock__click">Click! 🔓</p>
      <span className="tg-sr">Unlocking your Golden Vault Key</span>
    </div>
  );
}

const ROLES = [
  { id: "student", label: "I'm a student" },
  { id: "parent", label: "I'm a parent" },
];

// showReward: the Golden Vault Key card above the form (tuterly.app/early shows its own rewards instead).
// doneBody: what the "You're on the list" panel says the reward is.
export default function GlobalWaitlist({ sourcePage = "/global", showReward = true, doneBody }) {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState("idle"); // idle | pending | unlocking | done | already | error
  const [error, setError] = useState("");
  const doneRef = useRef(null);
  const emailId = useId(); // the page can hold two of these forms (hero and the closing ask)
  const isDone = state === "done" || state === "already";

  // bring the confirmation into view when it replaces the form
  useEffect(() => {
    if (isDone) doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [isDone]);

  async function submit(e) {
    e.preventDefault();
    if (state === "pending") return;
    setState("pending");
    setError("");
    try {
      const res = await fetch("/api/social-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          role,
          source_page: sourcePage,
          [HONEYPOT_FIELD]: trap,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      const final = data?.already ? "already" : "done";
      const calm = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (calm) setState(final);
      else {
        setState("unlocking");
        setTimeout(() => setState(final), 1900);
      }
      if (!data?.already) trackEvent("generate_lead", { lead_type: "app_launch", source: "tuterly-app" });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setState("error");
    }
  }

  if (state === "unlocking") return <Unlocking />;

  if (isDone) {
    return (
      <div className="tg-wl__done" role="status" ref={doneRef}>
        {/* Quinn holding up the key: a 3-second animated WebP (tuterly-videos/quinn-key-hold), not a video,
            so no phone can ever open it in the fullscreen player */}
        <img className="tg-wl__done-video" src="/global/quinn-key-hold.webp" alt="" aria-hidden="true" width="480" height="480" />
        <p className="tg-wl__done-title">{state === "done" ? "You're on the list! 🎉" : "You're already on the list 🎉"}</p>
        <p>{doneBody || <>Your Golden Vault Key 🔑 is saved for you. It&rsquo;ll be waiting in the app when it comes out, and we&rsquo;ll email you when it&rsquo;s ready.</>}</p>
      </div>
    );
  }

  return (
    <>
    {showReward && <Reward />}
    <form className="tg-wl" onSubmit={submit} noValidate>
      <fieldset className="tg-wl__who">
        <legend className="tg-wl__legend">Who&rsquo;s signing up?</legend>
        {ROLES.map((r) => (
          <label key={r.id} className={`tg-wl__chip ${role === r.id ? "is-on" : ""}`}>
            <input type="radio" name={`who-${emailId}`} value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} />
            {r.label}
          </label>
        ))}
      </fieldset>

      <div className="tg-wl__row">
        <label htmlFor={emailId} className="tg-sr">Email address</label>
        <input
          id={emailId}
          className="tg-wl__input"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="tb-btn tb-btn--primary tg-wl__btn" type="submit" disabled={state === "pending"}>
          {state === "pending" ? "Claiming…" : "Sign up and Claim 🔑"}
        </button>
      </div>
      {/* the honeypot: hidden from people, filled in by bots */}
      <div className="tg-hp" aria-hidden="true">
        <label>Company website<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      </div>
      {error && <p className="tg-wl__error" role="alert">{error}</p>}
      <p className="tg-wl__small">
        Claiming your key adds you to the app waitlist: a welcome email from Quinn now, then one when the app launches. The key goes to the app account that uses this email
        {role === "parent" ? " (or your child's account linked to it)" : ""}. No spam, unsubscribe any time.{" "}
        <a href="https://tuterly.com.au/privacy">Privacy</a>
      </p>
    </form>
    </>
  );
}
