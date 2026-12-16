import { windowFor } from "./circle-equation-engine";

// A circle on a labelled, equal-scale grid with its centre, and optional
// marked points and radius line. Used for the diagrams on
// /maths/equation-of-a-circle (server) and the graph in
// CircleEquationCalc.jsx (client), so it has no hooks or event handlers.
// A point can set `at` ("tl", "tr", "bl", "br") to place its label.

const S = 320, PAD = 12;
const tidy = (n) => `${+n.toFixed(2)}`.replace("-", "−");

export default function CirclePlot({ h = 0, k = 0, r, points = [], radiusTo = null, radiusLabel = null, label }) {
  const w = windowFor(h, k, r, points);
  const u = (S - 2 * PAD) / (w.x1 - w.x0);
  const sx = (x) => PAD + (x - w.x0) * u;
  const sy = (y) => S - PAD - (y - w.y0) * u;
  const ticks = (a, b) => Array.from({ length: Math.round((b - a) / w.step) + 1 }, (_, i) => a + i * w.step);
  const tx = ticks(w.x0, w.x1), ty = ticks(w.y0, w.y1);
  const every = tx.length > 9 && w.step >= 10 ? 2 : 1;
  const show = (t, a, b) => t !== 0 && t !== a && t !== b && Math.round(t / w.step) % every === 0;
  const halo = { paintOrder: "stroke", stroke: "var(--card, #fff)", strokeWidth: 4 };

  return (
    <svg className="mx-plot" viewBox={`0 0 ${S} ${S}`} role="img" aria-label={label}>
      {tx.map((t) => <line key={`x${t}`} x1={sx(t)} y1={sy(w.y0)} x2={sx(t)} y2={sy(w.y1)} className="mx-plot__axis" strokeWidth="1" opacity="0.55" />)}
      {ty.map((t) => <line key={`y${t}`} x1={sx(w.x0)} y1={sy(t)} x2={sx(w.x1)} y2={sy(t)} className="mx-plot__axis" strokeWidth="1" opacity="0.55" />)}
      <line x1={sx(w.x0)} y1={sy(0)} x2={sx(w.x1)} y2={sy(0)} stroke="var(--muted)" strokeWidth="2" />
      <line x1={sx(0)} y1={sy(w.y0)} x2={sx(0)} y2={sy(w.y1)} stroke="var(--muted)" strokeWidth="2" />
      <circle cx={sx(h)} cy={sy(k)} r={r * u} className="mx-plot__d" fill="none" />
      {tx.filter((t) => show(t, w.x0, w.x1)).map((t) => (
        <text key={t} x={sx(t)} y={sy(0) + 13} textAnchor="middle" className="mx-plot__small" style={{ fontSize: 9.5, ...halo }}>{tidy(t)}</text>
      ))}
      {ty.filter((t) => show(t, w.y0, w.y1)).map((t) => (
        <text key={t} x={sx(0) - 5} y={sy(t) + 3.5} textAnchor="end" className="mx-plot__small" style={{ fontSize: 9.5, ...halo }}>{tidy(t)}</text>
      ))}
      <text x={sx(w.x1)} y={sy(0) - 6} textAnchor="end">x</text>
      <text x={sx(0) + 7} y={sy(w.y1) + 9}>y</text>
      {radiusTo && <line x1={sx(h)} y1={sy(k)} x2={sx(radiusTo.x)} y2={sy(radiusTo.y)} className="mx-plot__leg" style={{ stroke: "var(--foreground)" }} />}
      {radiusTo && radiusLabel && (
        <text x={(sx(h) + sx(radiusTo.x)) / 2} y={(sy(k) + sy(radiusTo.y)) / 2 - 8} textAnchor="middle" style={halo}>{radiusLabel}</text>
      )}
      {points.map((p) => {
        const right = p.at ? p.at[1] === "r" : sx(p.x) < S - 78;
        const top = p.at ? p.at[0] === "t" : p.y >= k && !(p.x === h && p.y === k);
        return (
          <g key={p.label}>
            <circle cx={sx(p.x)} cy={sy(p.y)} r="4.5" className="mx-plot__pt" />
            <text x={sx(p.x) + (right ? 8 : -8)} y={sy(p.y) + (top ? -8 : 17)} textAnchor={right ? "start" : "end"} style={halo}>{p.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
