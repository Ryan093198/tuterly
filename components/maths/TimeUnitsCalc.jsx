"use client";

import { useState } from "react";
import "./maths.css";
import { convert, UNITS, UNIT_NAMES, START } from "./time-units-engine";
import { trackEvent } from "@/lib/analytics";

// Time unit converter with working: seconds, minutes, hours, days and weeks,
// one step of 60, 24 or 7 at a time (logic in time-units-engine.js), plus the
// answer in mixed units such as 2 h 45 min.

export default function TimeUnitsCalc({ placement = "time_units_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => convert(START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function go(e) {
    e?.preventDefault();
    const r = convert(v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "time_units", placement, from: v.from, to: v.to });
  }

  function swap() {
    setV((old) => ({ ...old, from: old.to, to: old.from }));
    setRes(null);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Time unit converter">
      <div className="mx-calc__row">
        <label>
          Amount of time
          <input inputMode="decimal" value={v.value} onChange={set("value")} placeholder="165" />
        </label>
        <label>
          From
          <select value={v.from} onChange={set("from")}>
            {UNITS.map((u) => <option key={u} value={u}>{UNIT_NAMES[u]}</option>)}
          </select>
        </label>
        <label>
          To
          <select value={v.to} onChange={set("to")}>
            {UNITS.map((u) => <option key={u} value={u}>{UNIT_NAMES[u]}</option>)}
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
      <p className="mx-calc__hint">60 s = 1 min, 60 min = 1 h, 24 h = 1 day, 7 days = 1 week. Type the number only, like 165 or 2.75. For 1 h 45 min, type 105 minutes.</p>
    </form>
  );
}
