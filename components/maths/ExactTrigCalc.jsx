"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { check, RATIOS, ANGLES } from "./exact-trig-engine";
import { trackEvent } from "@/lib/analytics";

// Exact trig values checker: pick sin, cos or tan and an angle, optionally
// type your answer, and see the exact value worked out from the special
// triangles, with a verdict on your answer. Logic lives in exact-trig-engine.js.

const COLOURS = { correct: "var(--brand-text)", approx: "#b54708", wrong: "#b42318", unread: "#b42318" };

export default function ExactTrigCalc({ placement = "exact_trig_calc" }) {
  const [ratio, setRatio] = useState("sin");
  const [angle, setAngle] = useState("60");
  const [mine, setMine] = useState("");
  const [res, setRes] = useState(() => check("sin", 60, ""));

  function go(e) {
    e?.preventDefault();
    const r = check(ratio, angle, mine);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "exact_trig", placement, ratio, angle, checked: Boolean(mine.trim()) });
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Exact trig values checker">
      <div className="mx-calc__row">
        <label>
          Ratio
          <select value={ratio} onChange={(e) => setRatio(e.target.value)}>
            {RATIOS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label>
          Angle
          <select value={angle} onChange={(e) => setAngle(e.target.value)}>
            {ANGLES.map((a) => <option key={a} value={a}>{a}°</option>)}
          </select>
        </label>
      </div>
      <div className="mx-calc__row">
        <label>
          Your answer (optional)
          <input value={mine} onChange={(e) => setMine(e.target.value)} placeholder="e.g. sqrt3/2" autoComplete="off" spellCheck={false} />
        </label>
      </div>
      <div className="mx-calc__btns">
        <button type="submit" className="mx-calc__go">{mine.trim() ? "Check my answer" : "Show the exact value"}</button>
        <button type="button" className="mx-calc__clear" onClick={() => setMine((m) => m + "√")} aria-label="Type a square root sign">Type √</button>
      </div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          {res.verdict && (
            <p className="mx-calc__exact" style={{ color: COLOURS[res.verdict], fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: stepHtml(res.note) }} />
          )}
          <p className="mx-calc__ans" dangerouslySetInnerHTML={{ __html: stepHtml(res.answer) }} />
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Type a square root as √, sqrt or r, for example sqrt3/2, 1/sqrt2 or 2r3. Type undefined if there is no value. Any equivalent exact form is marked correct.</p>
    </form>
  );
}
