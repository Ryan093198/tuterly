"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solveDensity, MODES, MASS_UNITS, VOL_UNITS, DENSITY_UNITS } from "./density-engine";
import { trackEvent } from "@/lib/analytics";

// Density calculator: find the density, mass or volume from the other two,
// in mixed units, with the conversions and working shown.
// Logic (and the tests' entry point) lives in density-engine.js.

const START = { mode: "rho", m: "540", mUnit: "g", v: "200", vUnit: "cm³", rho: "", rhoUnit: "g/cm³", out: "g/cm³" };
const NEEDS = { rho: ["m", "v"], m: ["rho", "v"], v: ["rho", "m"] };
const FIELD = {
  m: { label: "Mass", unitKey: "mUnit", units: MASS_UNITS },
  v: { label: "Volume", unitKey: "vUnit", units: VOL_UNITS },
  rho: { label: "Density", unitKey: "rhoUnit", units: DENSITY_UNITS },
};
const OUT_UNITS = { rho: DENSITY_UNITS, m: MASS_UNITS, v: VOL_UNITS };
const DEFAULT_OUT = { rho: "g/cm³", m: "g", v: "cm³" };

export default function DensityCalc({ placement = "density_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => solveDensity(START.mode, START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));

  function go(e) {
    e?.preventDefault();
    const r = solveDensity(v.mode, v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "density", placement, mode: v.mode });
  }

  function changeMode(e) {
    const mode = e.target.value;
    setV((old) => ({ ...old, mode, out: DEFAULT_OUT[mode] }));
    setRes(null);
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Density, mass and volume calculator">
      <div className="mx-calc__row mx-calc__row--pair">
        <label>
          Find
          <select value={v.mode} onChange={changeMode}>
            {Object.entries(MODES).map(([k, name]) => (
              <option key={k} value={k}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Answer in
          <select value={v.out} onChange={set("out")}>
            {OUT_UNITS[v.mode].map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </label>
      </div>
      {NEEDS[v.mode].map((k) => {
        const f = FIELD[k];
        return (
          <div key={k} className="mx-calc__row mx-calc__row--pair">
            <label>
              {f.label}
              <input inputMode="decimal" value={v[k]} onChange={set(k)} />
            </label>
            <label>
              Unit
              <select value={v[f.unitKey]} onChange={set(f.unitKey)} aria-label={`${f.label} unit`}>
                {f.units.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </label>
          </div>
        );
      })}
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
          {res.extra.map((x, i) => <p key={i} className="mx-calc__hint">{x}</p>)}
        </div>
      )}
      <p className="mx-calc__hint">Units are converted for you so they match: grams with cm³ for g/cm³, kilograms with m³ for kg/m³. 1 mL is the same as 1 cm³. Answers are rounded for display only.</p>
    </form>
  );
}
