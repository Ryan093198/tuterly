"use client";

import { useEffect, useRef, useState } from "react";
import { HONEYPOT_FIELD } from "@/lib/public-form-guard";
import { trackEvent } from "@/lib/analytics";

// The app waitlist on tuterly.app. Posts to the same /api/study-waitlist as the
// Australian site (one row per email), tagged placement "tuterly-app" so these
// get their own confirmation email (no Australian prices) and can be counted
// apart. It asks only whether a student or a parent is signing up, and an email.
// The Golden Vault Key reward sits above the form; once someone is on the list it
// tucks away and the "You're on the list" panel pops up in its place.

// the early sign-up reward: Quinn wearing the key, which swings and glints
// (a 3-second silent loop, tuterly-videos/quinn-vault-key-loop)
function Reward() {
  return (
    <div className="tg-reward">
      <video
        className="tg-reward__img"
        src="/global/quinn-vault-key.mp4"
        poster="/global/quinn-vault-key.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Quinn wearing the Golden Vault Key on a gold chain"
      />
      <div className="tg-reward__text">
        <p className="tg-reward__tag">🎁 Early sign-up reward</p>
        <p className="tg-reward__title">The Golden Vault Key 🔑</p>
        <p className="tg-reward__body">
          Sign up now and Quinn gets an exclusive gold key, only for early sign-ups. It unlocks in the app when it
          launches.
        </p>
      </div>
    </div>
  );
}

const ROLES = [
  { id: "student", label: "I'm a student" },
  { id: "parent", label: "I'm a parent" },
];

export default function GlobalWaitlist({ sourcePage = "/global" }) {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState("idle"); // idle | pending | done | already | error
  const [error, setError] = useState("");
  const doneRef = useRef(null);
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
      const res = await fetch("/api/study-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          role,
          interest: "launch",
          source_page: sourcePage,
          placement: "tuterly-app",
          [HONEYPOT_FIELD]: trap,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      setState(data?.already ? "already" : "done");
      if (!data?.already) trackEvent("generate_lead", { lead_type: "app_launch", source: "tuterly-app" });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setState("error");
    }
  }

  if (isDone) {
    return (
      <div className="tg-wl__done" role="status" ref={doneRef}>
        {/* Quinn holding up the key: a 3-second silent loop (tuterly-videos/quinn-key-hold) */}
        <video
          className="tg-wl__done-video"
          src="/global/quinn-key-hold.mp4"
          poster="/global/quinn-key-hold.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <p className="tg-wl__done-title">{state === "done" ? "You're on the list! 🎉" : "You're already on the list 🎉"}</p>
        <p>Your Golden Vault Key 🔑 is saved. We&rsquo;ll email you once, when the Tuterly app is ready, so you can claim it.</p>
      </div>
    );
  }

  return (
    <>
    <Reward />
    <form className="tg-wl" onSubmit={submit} noValidate>
      <fieldset className="tg-wl__who">
        <legend className="tg-wl__legend">Who&rsquo;s signing up?</legend>
        {ROLES.map((r) => (
          <label key={r.id} className={`tg-wl__chip ${role === r.id ? "is-on" : ""}`}>
            <input type="radio" name="who" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} />
            {r.label}
          </label>
        ))}
      </fieldset>

      <div className="tg-wl__row">
        <label htmlFor="tg-wl-email" className="tg-sr">Email address</label>
        <input
          id="tg-wl-email"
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
          {state === "pending" ? "Joining…" : "Join the waitlist"}
        </button>
      </div>
      {/* the honeypot: hidden from people, filled in by bots */}
      <div className="tg-hp" aria-hidden="true">
        <label>Company website<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      </div>
      {error && <p className="tg-wl__error" role="alert">{error}</p>}
      <p className="tg-wl__small">
        One email when the app launches, nothing else. The key goes to the app account that uses this email
        {role === "parent" ? " (or your child's account linked to it)" : ""}. No spam, unsubscribe any time.{" "}
        <a href="https://tuterly.com.au/privacy">Privacy</a>
      </p>
    </form>
    </>
  );
}
