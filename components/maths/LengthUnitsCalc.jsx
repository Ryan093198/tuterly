"use client";

import { useState } from "react";
import "./maths.css";
import { convert, UNITS, START } from "./length-units-engine";
import { trackEvent } from "@/lib/analytics";

// Length unit converter with working: mm, cm, m and km, one hop at a time
// along the conversion ladder. Logic lives in length-units-engine.js.

export default function LengthUnitsCalc({ placement = "length_units_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => convert(START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function go(e) {
    e?.preventDefault();
    const r = convert(v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "length_units", placement, from: v.from, to: v.to });
  }

  function swap() {
    setV((old) => ({ ...old, from: old.to, to: old.from }));
    setRes(null);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Length unit converter">
      <div className="mx-calc__row">
        <label>
          Length
          <input inputMode="decimal" value={v.value} onChange={set("value")} placeholder="3.5" />
        </label>
        <label>
          From
          <select value={v.from} onChange={set("from")}>
            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </label>
        <label>
          To
          <select value={v.to} onChange={set("to")}>
            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </label>
      </div>
      <div className="mx-calc__btns">
        <button type="submit" className="mx-calc__go">Convert and show working</button>
        <button type="button" className="mx-calc__clear" onClick={swap}>Swap units</button>
      </div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
          {res.extra?.map((x, i) => <p key={i} className="mx-calc__hint">{x}</p>)}
        </div>
      )}
      <p className="mx-calc__hint">1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m. Type the number only, like 3.5 or 2750.</p>
    </form>
  );
}
