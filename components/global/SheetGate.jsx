"use client";

import { useEffect, useRef, useState } from "react";
import { HONEYPOT_FIELD } from "@/lib/public-form-guard";
import { trackEvent } from "@/lib/analytics";

// The email sign-up in front of the cheat sheets on tuterly.app/sheets. A click on any sheet
// (a.tg-sheet) opens this box unless this browser has already signed up; the email goes to the
// same list as the app waitlist (/api/social-signup, source_page "/sheets"). After that, every
// sheet opens straight away on this device. The PDFs themselves are still plain static files.

const KEY = "tg-sheets-unlocked";
const ROLES = [
  { id: "student", label: "I'm a student" },
  { id: "parent", label: "I'm a parent" },
];

const unlocked = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };
const remember = () => { try { localStorage.setItem(KEY, "1"); } catch {} };

export default function SheetGate() {
  const dialog = useRef(null);
  const [sheet, setSheet] = useState(null); // { href, name }
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState("idle"); // idle | pending | done | error
  const [error, setError] = useState("");

  useEffect(() => {
    function onClick(e) {
      const a = e.target.closest?.("a.tg-sheet");
      if (!a || unlocked()) return;
      e.preventDefault();
      setSheet({ href: a.getAttribute("href"), name: a.dataset.name || "this cheat sheet" });
      setState("idle");
      setError("");
      dialog.current?.showModal();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (state === "pending") return;
    setState("pending");
    setError("");
    try {
      const res = await fetch("/api/social-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role, source_page: "/sheets", [HONEYPOT_FIELD]: trap }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      remember();
      setState("done");
      if (!data?.already) trackEvent("generate_lead", { lead_type: "cheat_sheets", source: "tuterly-app" });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setState("error");
    }
  }

  const close = () => dialog.current?.close();

  return (
    <dialog ref={dialog} className="tg-gate" aria-labelledby="tg-gate-title" onClick={(e) => { if (e.target === dialog.current) close(); }}>
      <button type="button" className="tg-gate__x" onClick={close} aria-label="Close">×</button>
      {state === "done" ? (
        <div className="tg-gate__done">
          <p id="tg-gate-title" className="tg-gate__title">Unlocked! 🎉</p>
          <p className="tg-gate__lead">Every cheat sheet is yours now. They&rsquo;ll open straight away on this device.</p>
          <a className="tb-btn tb-btn--primary tg-gate__open" href={sheet?.href} target="_blank" rel="noopener" onClick={close}>
            Open {sheet?.name} ↓
          </a>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <p id="tg-gate-title" className="tg-gate__title">Get the free cheat sheets</p>
          <p className="tg-gate__lead">Pop in your email to open <strong>{sheet?.name}</strong> and every other sheet. It&rsquo;s free.</p>
          <fieldset className="tg-wl__who">
            <legend className="tg-sr">Who&rsquo;s signing up?</legend>
            {ROLES.map((r) => (
              <label key={r.id} className={`tg-wl__chip ${role === r.id ? "is-on" : ""}`}>
                <input type="radio" name="gate-who" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} />
                {r.label}
              </label>
            ))}
          </fieldset>
          <label htmlFor="tg-gate-email" className="tg-sr">Email address</label>
          <input id="tg-gate-email" className="tg-wl__input tg-gate__input" type="email" inputMode="email" autoComplete="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <div className="tg-hp" aria-hidden="true">
            <label>Company website<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
          </div>
          {error && <p className="tg-wl__error" role="alert">{error}</p>}
          <button className="tb-btn tb-btn--primary tg-gate__btn" type="submit" disabled={state === "pending"}>
            {state === "pending" ? "Unlocking…" : "Unlock the cheat sheets 🔓"}
          </button>
          <p className="tg-wl__small">
            This adds you to the Tuterly list. No spam, unsubscribe any time. <a href="https://tuterly.com.au/privacy">Privacy</a>
          </p>
        </form>
      )}
    </dialog>
  );
}
