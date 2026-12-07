"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, OPS } from "./negative-numbers-engine";
import { trackEvent } from "@/lib/analytics";

// Negative numbers checker: pick an operation, type two numbers (and your own
// answer if you want it marked), and see the sign rule applied step by step.
// Logic lives in negative-numbers-engine.js.

export default function NegativeNumbersCalc({ placement = "negative_numbers_calc" }) {
  const [op, setOp] = useState("sub");
  const [a, setA] = useState("-6");
  const [b, setB] = useState("-9");
  const [mine, setMine] = useState("");
  const [res, setRes] = useState(() => solve("sub", "-6", "-9", ""));

  function go(e) {
    e?.preventDefault();
    const r = solve(op, a, b, mine);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `negative_numbers_${op}`, placement });
  }
  function pick(k) {
    setOp(k);
    setRes(null);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Negative numbers checker">
      <div className="mx-calc__tabs" role="group" aria-label="Choose the operation">
        {Object.entries(OPS).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={op === k} onClick={() => pick(k)}>{v.label}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label>First number<input inputMode="text" value={a} onChange={(e) => setA(e.target.value)} placeholder="-6" /></label>
        <label>Second number<input inputMode="text" value={b} onChange={(e) => setB(e.target.value)} placeholder="-9" /></label>
        <label>Your answer (optional)<input inputMode="text" value={mine} onChange={(e) => setMine(e.target.value)} placeholder="Check it" /></label>
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Check and show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          {res.check && (
            <p className={res.check.ok ? "mx-calc__ans" : "mx-calc__err"} role="status">{res.check.ok ? "✓ " : "✗ "}{res.check.text}</p>
          )}
          <p className="mx-calc__ans">{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Type a minus sign in front of a negative number, like -7. Decimals work too. Leave “Your answer” empty to just see the working.</p>
    </form>
  );
}
