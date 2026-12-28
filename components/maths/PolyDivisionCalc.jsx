"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { divide, START } from "./poly-division-engine";
import { trackEvent } from "@/lib/analytics";

// Polynomial long division calculator with working: divides P(x) by a linear
// divisor one cycle at a time (divide, multiply, subtract, bring down), then
// checks the remainder with the remainder theorem. Logic in
// poly-division-engine.js.

export default function PolyDivisionCalc({ placement = "poly_division_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => divide(START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function go(e) {
    e?.preventDefault();
    const r = divide(v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "poly_division", placement, factor: r.factor });
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Polynomial long division calculator">
      <div className="mx-formula" aria-hidden="true" dangerouslySetInnerHTML={{ __html: stepHtml("$P(x) = (x - a)\\,Q(x) + R$") }} />
      <div className="mx-calc__row">
        <label>
          Polynomial P(x)
          <input inputMode="text" autoCapitalize="off" autoCorrect="off" spellCheck={false} value={v.dividend} onChange={set("dividend")} placeholder="2x^3 - 7x + 4" />
        </label>
        <label>
          Divide by
          <input inputMode="text" autoCapitalize="off" autoCorrect="off" spellCheck={false} value={v.divisor} onChange={set("divisor")} placeholder="x + 3" />
        </label>
      </div>
      <div className="mx-calc__btns">
        <button type="submit" className="mx-calc__go">Divide and show working</button>
      </div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans" dangerouslySetInnerHTML={{ __html: stepHtml(res.answer) }} />
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Type powers with ^, like 2x^3 - 7x + 4. Divide by a linear expression such as x - 2, x + 3 or 2x - 1. Missing powers are filled with 0 for you.</p>
    </form>
  );
}
