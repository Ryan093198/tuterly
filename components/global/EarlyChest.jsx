"use client";

import { useEffect, useId, useRef, useState } from "react";
import GlobalWaitlist from "./GlobalWaitlist";
import { SocialLinks } from "./GlobalChrome";
import { isRight } from "@/lib/early-chests";
import { trackEvent } from "@/lib/analytics";

// The treasure chest on tuterly.app/early. The video's answer is the key: a wrong one shakes the
// padlock and shows a hint; the right one pops the lock, opens the lid on golden light and floats
// out two treasures (the Golden Vault Key and a Mystery Treasure Chest), then the waitlist form
// claims them, tagged source_page "/early/<chest id>".

function Chest({ state }) {
  return (
    <div className={`tg-chest tg-chest--${state}`} aria-hidden="true">
      <div className="tg-chest__rays" />
      <span className="tg-chest__loot tg-chest__loot--key">🔑</span>
      <span className="tg-chest__loot tg-chest__loot--gift">🎁</span>
      <svg className="tg-chest__svg" viewBox="0 0 300 260">
        <defs>
          <linearGradient id="tg-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D98A3A" /><stop offset="1" stopColor="#8E4F17" /></linearGradient>
          <linearGradient id="tg-chest-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF1A8" /><stop offset="0.5" stopColor="#FFD34D" /><stop offset="1" stopColor="#D99A00" /></linearGradient>
        </defs>
        <ellipse cx="150" cy="246" rx="118" ry="10" fill="rgba(0,0,0,0.18)" />
        {/* the inside glow, seen when the lid is up */}
        <rect className="tg-chest__glow" x="48" y="112" width="204" height="30" rx="8" fill="#FFE27A" />
        <g className="tg-chest__body">
          <rect x="40" y="120" width="220" height="118" rx="16" fill="url(#tg-wood)" stroke="#6B3A10" strokeWidth="5" />
          <rect x="40" y="150" width="220" height="10" fill="#6B3A10" opacity="0.35" />
          <rect x="66" y="120" width="22" height="118" fill="url(#tg-chest-gold)" stroke="#9A6B00" strokeWidth="3" />
          <rect x="212" y="120" width="22" height="118" fill="url(#tg-chest-gold)" stroke="#9A6B00" strokeWidth="3" />
        </g>
        <g className="tg-chest__lid">
          <path d="M40 124 V96 Q40 50 150 50 Q260 50 260 96 V124 Z" fill="url(#tg-wood)" stroke="#6B3A10" strokeWidth="5" strokeLinejoin="round" />
          <path d="M66 124 V74 Q70 58 88 55 V124 Z" fill="url(#tg-chest-gold)" stroke="#9A6B00" strokeWidth="3" />
          <path d="M234 124 V74 Q230 58 212 55 V124 Z" fill="url(#tg-chest-gold)" stroke="#9A6B00" strokeWidth="3" />
          <rect x="36" y="116" width="228" height="14" rx="6" fill="url(#tg-chest-gold)" stroke="#9A6B00" strokeWidth="3" />
        </g>
        <g className="tg-chest__lock">
          <path className="tg-chest__shackle" d="M134 132 V114 a16 16 0 0 1 32 0 V132" fill="none" stroke="#8A8F98" strokeWidth="9" strokeLinecap="round" />
          <rect x="122" y="126" width="56" height="48" rx="12" fill="url(#tg-chest-gold)" stroke="#9A6B00" strokeWidth="4" />
          <circle cx="150" cy="145" r="6" fill="#5C4A12" />
          <rect x="147" y="147" width="6" height="14" rx="2" fill="#5C4A12" />
        </g>
      </svg>
    </div>
  );
}

function Treasures() {
  return (
    <ul className="tg-treasures">
      <li className="tg-treasure tg-treasure--key">
        <img className="tg-treasure__img" src="/global/key-spin.jpg" alt="" width="96" height="96" />
        <div>
          <p className="tg-treasure__tag">✨ Legendary · only before launch</p>
          <p className="tg-treasure__title">The Golden Vault Key 🔑</p>
          <p className="tg-treasure__body">The rarest item in the app. Once the app is out, it&rsquo;s gone for good.</p>
        </div>
      </li>
      <li className="tg-treasure tg-treasure--gift">
        <span className="tg-treasure__emoji" aria-hidden="true">🎁</span>
        <div>
          <p className="tg-treasure__tag">❓ Mystery</p>
          <p className="tg-treasure__title">A Mystery Treasure Chest</p>
          <p className="tg-treasure__body">A random surprise for Quinn: a badge, an XP boost or an outfit. You&rsquo;ll open it in the app.</p>
        </div>
      </li>
    </ul>
  );
}

export default function EarlyChest({ chest }) {
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState("locked"); // locked | wrong | opening | open
  const [tries, setTries] = useState(0);
  const inputId = useId();
  const openRef = useRef(null);

  useEffect(() => {
    if (state === "open") openRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state]);

  function unlock(e) {
    e.preventDefault();
    if (state === "opening" || state === "open" || !answer.trim()) return;
    if (!isRight(chest, answer)) {
      setTries((n) => n + 1);
      setState("locked");
      requestAnimationFrame(() => setState("wrong"));
      return;
    }
    trackEvent("early_chest_open", { chest: chest.id, tries: tries + 1 });
    const calm = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (calm) setState("open");
    else {
      setState("opening");
      setTimeout(() => setState("open"), 2200);
    }
  }

  const opened = state === "opening" || state === "open";
  return (
    <div className="tg-early__card">
      <p className="tg-early__q">
        From the video: <strong>{chest.question} = ?</strong>
      </p>
      <Chest state={state === "wrong" ? "wrong" : opened ? "open" : "locked"} />

      {!opened && (
        <form className="tg-early__form" onSubmit={unlock} noValidate>
          <label htmlFor={inputId} className="tg-sr">Your answer</label>
          <input
            id={inputId}
            className="tg-wl__input tg-early__input"
            inputMode="decimal"
            autoComplete="off"
            placeholder="Your answer"
            value={answer}
            onChange={(e) => { setAnswer(e.target.value); if (state === "wrong") setState("locked"); }}
          />
          <button className="tb-btn tb-btn--primary tg-early__btn" type="submit">Unlock 🔓</button>
        </form>
      )}
      {state === "wrong" && (
        <p className="tg-early__wrong" role="alert">
          Not quite! {tries >= 2 ? <>Hint: {chest.hint}</> : "Have another go."}
        </p>
      )}
      {!opened && (
        <div className="tg-early__watch">
          <p>Haven&rsquo;t seen the video yet? It&rsquo;s on our TikTok.</p>
          <SocialLinks variant="icons" />
        </div>
      )}

      {state === "opening" && <p className="tg-early__click" role="status">Click! 🔓</p>}

      {state === "open" && (
        <div className="tg-early__open" ref={openRef}>
          <p className="tg-early__found" role="status">You got it! You found 2 treasures 🎉</p>
          <Treasures />
          <h2 className="tb-h2 tg-early__claim">Claim them 👇</h2>
          <p className="tb-lead tg-early__claim-lead">Join the app waitlist and they&rsquo;ll be waiting in your account when the Tuterly app comes out.</p>
          <GlobalWaitlist
            sourcePage={`/early/${chest.id}`}
            showReward={false}
            doneBody={<>Your Golden Vault Key 🔑 and Mystery Treasure Chest 🎁 are saved for you. They&rsquo;ll be waiting in the app when it comes out, and we&rsquo;ll email you when it&rsquo;s ready.</>}
          />
        </div>
      )}
    </div>
  );
}
