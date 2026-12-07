"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SocialLinks } from "./GlobalChrome";
import { trackEvent } from "@/lib/analytics";

// The treasure chest on tuterly.app/early. The video's answer is the key (checked on the server):
// a wrong one shakes the padlock, the third shows a hint; the right one pops the lock, opens the lid
// on golden light and floats out the accessory. Signed in, it goes straight into the collection;
// otherwise a short sign-in (who's collecting, an email, the emailed code) saves it. Under-13s use a
// parent's email. The collection grid below shows every video's accessory, collected or not.

// An item's picture: its drawing when it has one (item_image), otherwise its emoji.
function ItemArt({ image, emoji, className }) {
  if (image) return <img className={`${className} tg-itemart`} src={image} alt="" width="120" height="112" />;
  return <span className={className}>{emoji}</span>;
}

function Chest({ state, emoji, image }) {
  return (
    <div className={`tg-chest tg-chest--${state}`} aria-hidden="true">
      <div className="tg-chest__rays" />
      <ItemArt className="tg-chest__loot tg-chest__loot--key" image={image} emoji={emoji} />
      <span className="tg-chest__loot tg-chest__loot--gift">✨</span>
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

async function post(url, data) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data || {}) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error || "Something went wrong. Please try again.");
  return json;
}

const WHO = [
  { id: "student", label: "I'm 13 or older" },
  { id: "under13", label: "I'm under 13" },
  { id: "parent", label: "I'm a parent" },
];

function SignIn({ chest, answer, onDone }) {
  const [who, setWho] = useState(null);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState("who"); // who | email | code
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const emailId = useId(), codeId = useId();
  const kid = who === "under13";

  async function send(e) {
    e?.preventDefault();
    setBusy(true); setError("");
    try { await post("/api/early/start", { email, who }); setStep("code"); }
    catch (err) { setError(err.message); }
    setBusy(false);
  }
  async function verify(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try { const r = await post("/api/early/verify", { email, code, chest: chest.id, answer }); trackEvent("early_signin", { who }); onDone(r.collection); }
    catch (err) { setError(err.message); setBusy(false); }
  }

  return (
    <div className="tg-early__signin">
      <h2 className="tb-h2 tg-early__claim">Save it to your collection</h2>
      {step === "who" && (
        <>
          <p className="tg-early__sub">Your accessories are kept safe and handed over in the Tuterly app when it comes out. Who&rsquo;s collecting?</p>
          <div className="tg-early__who">
            {WHO.map((w) => (
              <button key={w.id} type="button" className="tg-wl__chip" onClick={() => { setWho(w.id); setStep("email"); }}>{w.label}</button>
            ))}
          </div>
        </>
      )}
      {step === "email" && (
        <form className="tg-early__step" onSubmit={send} noValidate>
          <p className="tg-early__sub">
            {kid ? <>Ask a grown-up to type <strong>their</strong> email. We&rsquo;ll send them a code so they can say yes.</>
              : who === "parent" ? "We'll email you a 6-digit code. No password needed." : "We'll email you a 6-digit code. No password needed."}
          </p>
          <label htmlFor={emailId} className="tg-sr">{kid ? "Your parent's email" : "Email address"}</label>
          <input id={emailId} className="tg-wl__input" type="email" inputMode="email" autoComplete="email" placeholder={kid ? "Your parent's email" : "Your email"} value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button className="tb-btn tb-btn--primary" type="submit" disabled={busy || !email}>{busy ? "Sending…" : "Send the code"}</button>
          <button type="button" className="tg-early__link" onClick={() => { setStep("who"); setError(""); }}>← Back</button>
        </form>
      )}
      {step === "code" && (
        <form className="tg-early__step" onSubmit={verify} noValidate>
          <p className="tg-early__sub">{kid ? "We sent a code to your grown-up. Type it in when they give it to you." : <>We sent a code to <strong>{email}</strong>. It can take a minute, and check your junk folder.</>}</p>
          <label htmlFor={codeId} className="tg-sr">6-digit code</label>
          <input id={codeId} className="tg-wl__input tg-early__input tg-early__code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="123456" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
          <button className="tb-btn tb-btn--primary" type="submit" disabled={busy || code.length !== 6}>{busy ? "Checking…" : "Save my accessory"}</button>
          <button type="button" className="tg-early__link" onClick={() => send()} disabled={busy}>Send a new code</button>
        </form>
      )}
      {error && <p className="tg-wl__error" role="alert">{error}</p>}
      <p className="tg-wl__small">
        {kid ? "We only use your grown-up's email for your collection and to tell them when the app launches. " : "We'll only use your email for your collection and to tell you when the app launches. "}
        <a href="https://tuterly.com.au/privacy">Privacy</a>
      </p>
    </div>
  );
}

function Collection({ data, current, onSignOut }) {
  const got = data.items.filter((i) => i.unlocked).length;
  return (
    <section className="tg-collection" aria-labelledby="tg-collection-title">
      <h2 id="tg-collection-title" className="tb-h2">Your collection</h2>
      <p className="tg-early__sub">{got} of {data.items.length} collected · plus the Golden Vault Key for joining early 🔑</p>
      <ul className="tg-collection__grid">
        <li className="tg-item tg-item--got tg-item--legend">
          <span className="tg-item__emoji">🔑</span>
          <span className="tg-item__name">Golden Vault Key</span>
          <span className="tg-item__video">For joining early</span>
        </li>
        {data.items.map((i) => (
          <li key={i.chest} className={`tg-item ${i.unlocked ? "tg-item--got" : "tg-item--locked"} ${i.chest === current ? "tg-item--now" : ""}`}>
            {i.unlocked ? <ItemArt className="tg-item__emoji" image={i.image} emoji={i.emoji} /> : <span className="tg-item__emoji">?</span>}
            <span className="tg-item__name">{i.unlocked ? i.name : "Locked"}</span>
            <span className="tg-item__video">{i.unlocked ? (i.earlyBird ? "⭐ Early bird" : i.video) : <a href={`/early?chest=${i.chest}`}>{i.video}</a>}</span>
          </li>
        ))}
      </ul>
      <p className="tg-collection__code">
        Your collection code: <strong>{data.claimCode}</strong>
        <span>Keep it in case you sign up to the app with a different email.</span>
      </p>
      <button type="button" className="tg-early__link" onClick={onSignOut}>Not you? Sign out ({data.email})</button>
    </section>
  );
}

// Every video with a chest so far, as a reminder of the questions. Nothing to pick: any answer can be
// typed into the one box, and the server works out which video it's from.
function Videos({ chests }) {
  if (chests.length < 2) return null;
  return (
    <div className="tg-picker" id="tg-picker">
      <p className="tg-picker__title">Every video with a chest so far 👇</p>
      <ul className="tg-picker__row">
        {chests.map((c) => {
          const inner = (<>
            {c.cover ? <img src={c.cover} alt="" width="90" height="160" /> : <span className="tg-picker__blank">?</span>}
            <span className="tg-picker__q">{c.question} = ?</span>
            <span className="tg-picker__v">{c.video}</span>
          </>);
          return (
            <li key={c.id}>
              {c.url ? <a className="tg-picker__item" href={c.url} target="_blank" rel="noopener noreferrer">{inner}</a> : <div className="tg-picker__item tg-picker__item--static">{inner}</div>}
              {c.url && <a className="tg-picker__watch" href={c.url} target="_blank" rel="noopener noreferrer">▶ Watch</a>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function EarlyChest({ chests, initial, pickedAtStart }) {
  const [selected, setSelected] = useState(initial);
  // a hint only makes sense when we know which video they watched: a ?chest= link, or there
  // being only one video so far. Otherwise any answer goes in the one box.
  const picked = pickedAtStart || chests.length === 1;
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState("locked"); // locked | wrong | opening | open
  const [tries, setTries] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [collection, setCollection] = useState(null);
  const [saved, setSaved] = useState(false);
  const [otherVideo, setOtherVideo] = useState(false);
  const inputId = useId();
  const openRef = useRef(null);
  const topRef = useRef(null);
  const chest = chests.find((c) => c.id === selected) || chests[0];
  const opened = state === "opening" || state === "open";
  const owned = (id, c = collection) => !!c?.signedIn && c.items.some((i) => i.chest === id && i.unlocked);

  useEffect(() => {
    fetch("/api/early/me").then((r) => r.json()).then((c) => {
      if (!c?.items) return;
      setCollection(c);
      if (owned(initial, c)) { setSaved(true); setState("open"); }
    }).catch(() => {});
  }, [initial]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (state === "open" && answer) openRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state, answer]);

  async function unlock(e) {
    e.preventDefault();
    if (busy || state === "opening" || state === "open" || !answer.trim()) return;
    setBusy(true); setError("");
    let r;
    try { r = await post("/api/early/unlock", { chest: chest.id, answer }); }
    catch (err) { setError(err.message); setBusy(false); return; }
    setBusy(false);
    if (!r.right) {
      setTries((n) => n + 1);
      setState("locked");
      requestAnimationFrame(() => setState("wrong"));
      return;
    }
    // the answer can belong to another video's chest: open that one
    if (r.chest && r.chest !== chest.id) { setSelected(r.chest); setOtherVideo(true); }
    trackEvent("early_chest_open", { chest: r.chest || chest.id, tries: tries + 1 });
    if (r.saved) { setSaved(true); setCollection(r.collection); }
    const calm = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (calm) setState("open");
    else { setState("opening"); setTimeout(() => setState("open"), 2200); }
  }
  async function signOut() {
    await post("/api/early/signout").catch(() => {});
    setCollection((c) => (c ? { ...c, signedIn: false } : c));
    setSaved(false);
  }

  const signedIn = !!collection?.signedIn;
  const many = chests.length > 1;
  return (
    <>
      <div className="tg-early__card" ref={topRef}>
        {(picked || opened) && <div className="tg-early__video">
          {chest.cover && (chest.url
            ? <a className="tg-early__coverlink" href={chest.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch the ${chest.video} video on TikTok`}>
                <img className="tg-early__cover" src={chest.cover} alt="" width="90" height="160" /><span className="tg-early__play" aria-hidden="true">▶</span>
              </a>
            : <img className="tg-early__cover" src={chest.cover} alt={`The ${chest.video} video`} width="90" height="160" />)}
          <div className="tg-early__video-text">
            <p className="tg-early__label">{opened ? "The answer from the video" : "From our latest video"}</p>
            <p className="tg-early__vname">{chest.video}</p>
            {chest.url && <a className="tg-early__watchlink" href={chest.url} target="_blank" rel="noopener noreferrer">▶ Watch the video</a>}
            <p className="tg-early__qbig">{chest.question} = ?</p>
          </div>
        </div>}
        <Chest state={state === "wrong" ? "wrong" : opened ? "open" : "locked"} emoji={chest.emoji} image={chest.image} />

        {!opened && (
          <form className="tg-early__form" onSubmit={unlock} noValidate>
            <p className="tg-early__how">Type your answer to the <strong>&ldquo;Your turn&rdquo;</strong> question at the end of {picked && !many ? "the video" : "any of our videos"}.</p>
            <label htmlFor={inputId} className="tg-sr">Your answer</label>
            <input id={inputId} className="tg-wl__input tg-early__input" inputMode="decimal" autoComplete="off" placeholder="Your answer"
              value={answer} onChange={(e) => { setAnswer(e.target.value); if (state === "wrong") setState("locked"); }} />
            <button className="tb-btn tb-btn--primary tg-early__btn" type="submit" disabled={busy}>{busy ? "…" : "Unlock 🔓"}</button>
            <p className="tg-early__eg">Just the number, like <strong>1.5</strong></p>
          </form>
        )}
        {error && <p className="tg-early__wrong" role="alert">{error}</p>}
        {state === "wrong" && (
          <p className="tg-early__wrong" role="alert">
            Not quite! {tries < 3 ? "Have another go." : picked ? <>Hint: {chest.hint}</> : <>Check the &ldquo;Your turn&rdquo; question at the very end of the video. Every question is listed below 👇</>}
          </p>
        )}
        {!opened && <p className="tg-early__prize">🔒 Every video&rsquo;s answer unlocks a different item for Quinn</p>}
        {state === "opening" && <p className="tg-early__click" role="status">Click! 🔓</p>}

        {state === "open" && (
          <div className="tg-early__open" ref={openRef}>
            {(otherVideo || !picked) && answer && <p className="tg-early__found">That&rsquo;s the answer from the <strong>{chest.video}</strong> video! 🎉</p>}
            <div className="tg-treasure tg-treasure--item">
              <span className="tg-treasure__emoji" aria-hidden="true"><ItemArt className="tg-treasure__art" image={chest.image} emoji={chest.emoji} /></span>
              <div>
                <p className="tg-treasure__tag">{saved ? "✓ In your collection" : "You found"}</p>
                <p className="tg-treasure__title">{chest.name}</p>
                <p className="tg-treasure__body">An accessory for Quinn from the {chest.video.toLowerCase()} video.</p>
              </div>
            </div>
            {!saved && !signedIn && <SignIn chest={chest} answer={answer} onDone={(c) => { setCollection(c); setSaved(true); }} />}
          </div>
        )}
        {!opened && picked && (
          <div className="tg-early__watch">
            {chest.url
              ? <p>Haven&rsquo;t seen the video yet? <a href={chest.url} target="_blank" rel="noopener noreferrer">Watch it on TikTok ▶</a></p>
              : <><p>Haven&rsquo;t seen the video yet? It&rsquo;s on our TikTok.</p><SocialLinks variant="icons" /></>}
          </div>
        )}
      </div>
      <Videos chests={chests} />
      {signedIn && <Collection data={collection} current={chest.id} onSignOut={signOut} />}
    </>
  );
}
