"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { toMixed, toImproper } from "./mixed-numbers-engine";
import { trackEvent } from "@/lib/analytics";

// Improper fraction ⇄ mixed number converter, with the division (or the
// multiply-and-add) shown, the answer simplified and a check.
// Logic (and the tests' entry point) lives in mixed-numbers-engine.js.

const START = { mode: "mixed", n: "17", d: "5", w: "3", mn: "2", md: "5" };

export default function MixedNumbersCalc({ placement = "mixed_numbers_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => toMixed(START.n, START.d));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function run(state) {
    return state.mode === "mixed" ? toMixed(state.n, state.d) : toImproper(state.w, state.mn, state.md);
  }

  function go(e) {
    e?.preventDefault();
    const r = run(v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "mixed_numbers", placement, mode: v.mode });
  }

  function pick(mode) {
    const next = { ...v, mode };
    setV(next);
    setRes(run(next));
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Improper fraction and mixed number converter">
      <div className="mx-calc__tabs" role="group" aria-label="Convert which way">
        <button type="button" className="mx-calc__tab" aria-pressed={v.mode === "mixed"} onClick={() => pick("mixed")}>Improper to mixed</button>
        <button type="button" className="mx-calc__tab" aria-pressed={v.mode === "improper"} onClick={() => pick("improper")}>Mixed to improper</button>
      </div>
      {v.mode === "mixed" ? (
        <div className="mx-calc__row mx-calc__row--pair">
          <label>
            Numerator
            <input inputMode="numeric" value={v.n} onChange={set("n")} />
          </label>
          <label>
            Denominator
            <input inputMode="numeric" value={v.d} onChange={set("d")} />
          </label>
        </div>
      ) : (
        <div className="mx-calc__row">
          <label>
            Whole number
            <input inputMode="numeric" value={v.w} onChange={set("w")} />
          </label>
          <label>
            Numerator
            <input inputMode="numeric" value={v.mn} onChange={set("mn")} />
          </label>
          <label>
            Denominator
            <input inputMode="numeric" value={v.md} onChange={set("md")} />
          </label>
        </div>
      )}
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Convert and show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans" dangerouslySetInnerHTML={{ __html: stepHtml(`Answer: ${res.answer}`) }} />
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Whole numbers only. For a negative mixed number, put the minus sign on the whole number, like −3 and 2/5.</p>
    </form>
  );
}
