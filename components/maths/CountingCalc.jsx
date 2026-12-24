"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solveCounting, MODES } from "./counting-engine";
import { trackEvent } from "@/lib/analytics";

// Permutations and combinations calculator: n!, nPr, nCr and n^r with the
// working. Exact answers (BigInt). Logic lives in counting-engine.js.

const START = { mode: "perm", n: "8", r: "3" };
const R_LABEL = {
  perm: "r (how many are chosen and arranged)",
  comb: "r (how many are chosen)",
  rep: "r (how many places to fill)",
};

export default function CountingCalc({ placement = "counting_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => solveCounting(START.mode, START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function go(e) {
    e?.preventDefault();
    const r = solveCounting(v.mode, v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "permutations_combinations", placement, mode: v.mode });
  }

  function changeMode(e) {
    setV((old) => ({ ...old, mode: e.target.value }));
    setRes(null);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Permutations and combinations calculator">
      <div className="mx-calc__row">
        <label>
          Find
          <select value={v.mode} onChange={changeMode}>
            {Object.entries(MODES).map(([k, name]) => (
              <option key={k} value={k}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mx-calc__row mx-calc__row--pair">
        <label>
          {v.mode === "rep" ? "n (choices for each place)" : "n (how many to choose from)"}
          <input inputMode="numeric" value={v.n} onChange={set("n")} />
        </label>
        {v.mode !== "fact" && (
          <label>
            {R_LABEL[v.mode]}
            <input inputMode="numeric" value={v.r} onChange={set("r")} />
          </label>
        )}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans" style={{ overflowWrap: "anywhere" }}>{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} style={{ overflowX: "auto" }} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
          {res.extra.map((x, i) => <p key={i} className="mx-calc__hint">{x}</p>)}
        </div>
      )}
      <p className="mx-calc__hint">Answers are exact, however big. Not sure which to use? If swapping the order makes a different result (a race, a PIN, a seating plan), use permutations. If it is the same group either way (a team, a hand of cards), use combinations.</p>
    </form>
  );
}
