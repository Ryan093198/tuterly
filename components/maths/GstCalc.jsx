"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solveGst, MODES } from "./gst-engine";
import { trackEvent } from "@/lib/analytics";

// GST calculator (Australia, 10%): add GST to a price or take it out of a
// GST-inclusive price, with the working and all three amounts.
// Logic (and the tests' entry point) lives in gst-engine.js.

const START = { mode: "add", price: "80" };
const LABEL = { add: "Price before GST ($)", remove: "Price including GST ($)" };

export default function GstCalc({ placement = "gst_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => solveGst(START.mode, START.price));

  function go(e) {
    e?.preventDefault();
    const r = solveGst(v.mode, v.price);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "gst", placement, mode: v.mode });
  }

  function pick(mode) {
    setV((old) => ({ ...old, mode }));
    setRes(solveGst(mode, v.price));
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="GST calculator">
      <div className="mx-calc__tabs" role="group" aria-label="Add or remove GST">
        {Object.entries(MODES).map(([k, name]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={v.mode === k} onClick={() => pick(k)}>{name}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        <label>
          {LABEL[v.mode]}
          <input inputMode="decimal" value={v.price} onChange={(e) => setV((old) => ({ ...old, price: e.target.value }))} />
        </label>
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <div className="mx-table mx-table--tight">
            <table>
              <tbody>
                <tr><th scope="row">Price before GST</th><td>{res.exText}</td></tr>
                <tr><th scope="row">GST (10%)</th><td>{res.gstText}</td></tr>
                <tr><th scope="row">Price including GST</th><td><strong>{res.incText}</strong></td></tr>
              </tbody>
            </table>
          </div>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Uses the Australian GST rate of 10%. Amounts are worked in whole cents, so the GST and the price before GST always add up to the total.</p>
    </form>
  );
}
