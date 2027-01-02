"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solve, MODES, fmt } from "./triangle-angles-engine";
import { trackEvent } from "@/lib/analytics";

// Angles in a triangle calculator with working: the third angle, isosceles
// base and apex angles, and the exterior angle theorem both ways. The sketch
// draws the triangle to the right shape from its three angles.
// Logic lives in triangle-angles-engine.js.

const W = 240, H = 190, PAD = 26;

function TriangleSketch({ res }) {
  const ok = res && !res.error && res.angles;
  const [A, B, C] = ok ? res.angles : [60, 60, 60];
  const rad = (d) => (d * Math.PI) / 180;
  // Base of length 1 from (0,0) to (1,0); the side from the left vertex to
  // the top has length sin B / sin C (sine rule), at angle A to the base.
  const b = Math.sin(rad(B)) / Math.sin(rad(C));
  const top = [b * Math.cos(rad(A)), b * Math.sin(rad(A))];
  const hasExt = ok && res.ext != null;
  const xs = [0, 1, top[0], hasExt ? 1.45 : 1];
  const minX = Math.min(...xs), maxX = Math.max(...xs), maxY = top[1];
  const s = Math.min((W - 2 * PAD) / (maxX - minX), (H - 2 * PAD - 12) / maxY);
  const ox = (W - s * (maxX - minX)) / 2 - s * minX;
  const oy = H - PAD - 12 - (H - 2 * PAD - 12 - s * maxY) / 2;
  const P = ([x, y]) => [ox + s * x, oy - s * y];
  const pts = [P([0, 0]), P([1, 0]), P(top)];
  const cen = [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3];
  const hi = ok && res.hi ? res.hi : [];
  // A flat triangle has no room inside for labels: put them outside instead,
  // the base angles below the base and the top angle above its vertex.
  const thin = s * maxY < 70;
  const lab = (i) => {
    const [vx, vy] = pts[i];
    if (thin) return i === 2 ? [vx, vy - 9] : [vx + (i === 0 ? -6 : 6), vy + 18];
    const dx = cen[0] - vx, dy = cen[1] - vy, d = Math.hypot(dx, dy) || 1;
    const k = Math.min(30, d * 0.6);
    return [vx + (dx / d) * k, vy + (dy / d) * k + 4];
  };
  const extEnd = P([1.45, 0]);
  // Exterior angle label sits between the extended base and the side to the top.
  const u1 = [1, 0];
  const v = [pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]];
  const vl = Math.hypot(...v) || 1;
  const bis = [u1[0] + v[0] / vl, u1[1] + v[1] / vl];
  const bl = Math.hypot(...bis) || 1;
  const extLab = [pts[1][0] + (bis[0] / bl) * 30, pts[1][1] + (bis[1] / bl) * 30 + 4];
  const poly = pts.map((p) => p.map((q) => q.toFixed(1)).join(",")).join(" ");
  const name = ok ? `Triangle with angles ${res.angles.map((a) => fmt(a)).join("°, ")}°` : "Triangle";

  return (
    <svg className="mx-tri" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={name}>
      {hasExt && <line x1={pts[1][0]} y1={pts[1][1]} x2={extEnd[0]} y2={extEnd[1]} stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />}
      <polygon points={poly} fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      {ok && [A, B, C].map((a, i) => {
        const [x, y] = lab(i);
        return (
          <text key={i} x={x.toFixed(1)} y={y.toFixed(1)} textAnchor="middle" fontSize="12" opacity={hi.includes(i) ? 1 : 0.75} textDecoration={hi.includes(i) ? "underline" : undefined}>
            {`${fmt(a, 1)}°`}
          </text>
        );
      })}
      {hasExt && (
        <text x={extLab[0].toFixed(1)} y={extLab[1].toFixed(1)} textAnchor="middle" fontSize="12" textDecoration={hi.includes("ext") ? "underline" : undefined}>
          {`${fmt(res.ext, 1)}°`}
        </text>
      )}
      <text x={W / 2} y={H - 4} textAnchor="middle" fontSize="12">
        {ok ? `${res.type.byAngle}, ${res.type.bySide}` : "Angles add to 180°"}
      </text>
    </svg>
  );
}

export default function TriangleAnglesCalc({ placement = "triangle_angles_calc" }) {
  const [mode, setMode] = useState("third");
  const [vals, setVals] = useState(MODES.third.start);
  const [res, setRes] = useState(() => solve("third", MODES.third.start));
  const m = MODES[mode];

  function pick(k) {
    setMode(k);
    setVals(MODES[k].start);
    setRes(null);
  }
  function go(e) {
    e?.preventDefault();
    const r = solve(mode, vals);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: `triangle_angles_${mode}`, placement });
  }
  const set = (i) => (e) => setVals((old) => old.map((v, j) => (j === i ? e.target.value : v)));

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Angles in a triangle calculator">
      <TriangleSketch res={res} />
      <div className="mx-calc__tabs" role="group" aria-label="What do you want to work out?">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={mode === k} onClick={() => pick(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="mx-calc__row">
        {m.labels.map((lab, i) => (
          <label key={`${mode}-${i}`}>{lab}<input inputMode="decimal" value={vals[i]} onChange={set(i)} /></label>
        ))}
      </div>
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Show the working</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <p className="mx-calc__ans">{res.answer}</p>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Angles in degrees. The sketch is drawn to shape from the three angles, and the angle you found is underlined.</p>
    </form>
  );
}
