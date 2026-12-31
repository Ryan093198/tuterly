"use client";

import { useState } from "react";
import "./maths.css";
import { convert, UNITS, START } from "./volume-units-engine";
import { trackEvent } from "@/lib/analytics";

// Volume and capacity converter with working: mm³, cm³, m³, mL, L and kL,
// one link at a time (logic in volume-units-engine.js).

export default function VolumeUnitsCalc({ placement = "volume_units_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => convert(START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function go(e) {
    e?.preventDefault();
    const r = convert(v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "volume_units", placement, from: v.from, to: v.to });
  }

  function swap() {
    setV((old) => ({ ...old, from: old.to, to: old.from }));
    setRes(null);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Volume and capacity converter">
      <div className="mx-calc__row">
        <label>
          Amount
          <input inputMode="decimal" value={v.value} onChange={set("value")} placeholder="2.5" />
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
      <p className="mx-calc__hint">1 cm³ = 1000 mm³, 1 m³ = 1 000 000 cm³, 1 L = 1000 mL, 1 kL = 1000 L, 1 cm³ = 1 mL and 1 m³ = 1 kL. Type the number only, like 2.5 or 750.</p>
    </form>
  );
}
