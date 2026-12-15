import { windowFor } from "./line-graph-engine";

// A straight line on a labelled, equal-scale grid, with marked points. Used
// for the diagrams on /maths/straight-line-graphs (server) and the graph in
// LineGraphCalc.jsx (client), so it has no hooks or event handlers.
// Pass m and c for y = mx + c, or vertical for x = vertical. `tri` draws the
// rise and run from the first point in `points` to the second.

const S = 320;
const tidy = (n) => `${+n.toFixed(2)}`.replace("-", "−");

export default function LinePlot({ m = 0, c = 0, vertical = null, points = [], tri = null, label }) {
  const { step, half } = windowFor(points);
  const k = (S - 24) / (2 * half);
  const sx = (x) => S / 2 + x * k;
  const sy = (y) => S / 2 - y * k;
  const ticks = [];
  for (let t = -half; t <= half + 1e-9; t += step) ticks.push(Math.round(t * 1e6) / 1e6);
  const every = ticks.length > 13 || step >= 20 ? 2 : 1;

  // Clip the line to the window.
  let ends;
  if (vertical !== null) ends = [[vertical, -half], [vertical, half]];
  else if (m === 0) ends = [[-half, c], [half, c]];
  else {
    const xs = [(-half - c) / m, (half - c) / m].sort((a, b) => a - b);
    const lo = Math.max(-half, xs[0]), hi = Math.min(half, xs[1]);
    ends = [[lo, m * lo + c], [hi, m * hi + c]];
  }

  // One label per distinct point.
  const seen = new Set();
  const marks = points.filter((p) => {
    const key = `${p.x.toFixed(6)},${p.y.toFixed(6)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const up = vertical === null && m > 0;

  return (
    <svg className="mx-plot" viewBox={`0 0 ${S} ${S}`} role="img" aria-label={label}>
      {ticks.map((t) => (
        <g key={t} opacity={t === 0 ? 1 : 0.55}>
          <line x1={sx(t)} y1={sy(-half)} x2={sx(t)} y2={sy(half)} className="mx-plot__axis" strokeWidth="1" />
          <line x1={sx(-half)} y1={sy(t)} x2={sx(half)} y2={sy(t)} className="mx-plot__axis" strokeWidth="1" />
        </g>
      ))}
      <line x1={sx(-half)} y1={sy(0)} x2={sx(half)} y2={sy(0)} stroke="var(--muted)" strokeWidth="2" />
      <line x1={sx(0)} y1={sy(-half)} x2={sx(0)} y2={sy(half)} stroke="var(--muted)" strokeWidth="2" />
      {ticks.filter((t) => t !== 0 && Math.abs(t) < half && Math.round(t / step) % every === 0).map((t) => (
        <g key={`n${t}`}>
          <text x={sx(t)} y={sy(0) + 13} textAnchor="middle" className="mx-plot__small" style={{ fontSize: 9.5 }}>{tidy(t)}</text>
          <text x={sx(0) - 5} y={sy(t) + 3.5} textAnchor="end" className="mx-plot__small" style={{ fontSize: 9.5 }}>{tidy(t)}</text>
        </g>
      ))}
      <text x={sx(half) + 4} y={sy(0) - 6} textAnchor="end">x</text>
      <text x={sx(0) + 7} y={sy(half) + 9}>y</text>
      <line x1={sx(ends[0][0])} y1={sy(ends[0][1])} x2={sx(ends[1][0])} y2={sy(ends[1][1])} className="mx-plot__d" />
      {tri && (
        <>
          <line x1={sx(tri.x1)} y1={sy(tri.y1)} x2={sx(tri.x2)} y2={sy(tri.y1)} className="mx-plot__leg" style={{ stroke: "var(--foreground)" }} />
          <line x1={sx(tri.x2)} y1={sy(tri.y1)} x2={sx(tri.x2)} y2={sy(tri.y2)} className="mx-plot__leg" style={{ stroke: "var(--foreground)" }} />
        </>
      )}
      {marks.map((p) => {
        // Sit each label on the empty side of the line, inside the frame.
        const left = p.side ? p.side === "left" : sx(p.x) > S - 78;
        const above = left ? up : !up && vertical === null && m !== 0;
        return (
          <g key={p.label}>
            <circle cx={sx(p.x)} cy={sy(p.y)} r="4.5" className="mx-plot__pt" />
            <text x={sx(p.x) + (left ? -8 : 8)} y={sy(p.y) + (above || m === 0 ? -8 : 16)} textAnchor={left ? "end" : "start"} style={{ paintOrder: "stroke", stroke: "var(--card, #fff)", strokeWidth: 4 }}>{p.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
