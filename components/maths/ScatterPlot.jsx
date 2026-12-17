import { axis, tidy } from "./best-fit-engine";

// A scatterplot with an optional straight line and labelled points. Used for
// the diagrams on /maths/line-of-best-fit (server) and the graph in
// BestFitCalc.jsx (client), so it has no hooks or event handlers.
// points: the data. marks: labelled points drawn on top with `at` ("tl",
// "tr", "bl", "br") to place the label.

const W = 340, H = 290, L = 46, R = 14, T = 14, B = 44;
const show = (n) => tidy(n).replace("-", "−");

export default function ScatterPlot({ points = [], line = null, marks = [], xLabel = "x", yLabel = "y", label }) {
  const all = [...points, ...marks];
  const ax = axis(all.map((p) => p.x)), ay = axis(all.map((p) => p.y));
  const sx = (x) => L + ((x - ax.lo) / (ax.hi - ax.lo)) * (W - L - R);
  const sy = (y) => H - B - ((y - ay.lo) / (ay.hi - ay.lo)) * (H - T - B);
  const halo = { paintOrder: "stroke", stroke: "var(--card, #fff)", strokeWidth: 4 };

  // Clip the line to the frame.
  let ends = null;
  if (line) {
    const { m, c } = line;
    let a = ax.lo, b = ax.hi;
    if (m !== 0) {
      const [p, q] = [(ay.lo - c) / m, (ay.hi - c) / m].sort((u, v) => u - v);
      a = Math.max(a, p); b = Math.min(b, q);
    }
    if (a < b) ends = [[a, m * a + c], [b, m * b + c]];
  }

  return (
    <svg className="mx-plot" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {ax.ticks.map((t) => (
        <g key={`x${t}`}>
          <line x1={sx(t)} y1={T} x2={sx(t)} y2={H - B} className="mx-plot__axis" strokeWidth="1" opacity="0.6" />
          <text x={sx(t)} y={H - B + 14} textAnchor="middle" className="mx-plot__small" style={{ fontSize: 10 }}>{show(t)}</text>
        </g>
      ))}
      {ay.ticks.map((t) => (
        <g key={`y${t}`}>
          <line x1={L} y1={sy(t)} x2={W - R} y2={sy(t)} className="mx-plot__axis" strokeWidth="1" opacity="0.6" />
          <text x={L - 5} y={sy(t) + 3.5} textAnchor="end" className="mx-plot__small" style={{ fontSize: 10 }}>{show(t)}</text>
        </g>
      ))}
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="var(--muted)" strokeWidth="2" />
      <line x1={L} y1={T} x2={L} y2={H - B} stroke="var(--muted)" strokeWidth="2" />
      <text x={(L + W - R) / 2} y={H - 8} textAnchor="middle">{xLabel}</text>
      <text transform={`translate(11 ${(T + H - B) / 2}) rotate(-90)`} textAnchor="middle">{yLabel}</text>
      {ends && <line x1={sx(ends[0][0])} y1={sy(ends[0][1])} x2={sx(ends[1][0])} y2={sy(ends[1][1])} className="mx-plot__d" />}
      {points.map((p, i) => <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r="4" className="mx-plot__pt" />)}
      {marks.map((p, i) => {
        const at = p.at || (sx(p.x) > W - 90 ? "tl" : "tr");
        const right = at[1] === "r", top = at[0] === "t";
        return (
          <g key={`m${i}`}>
            <circle cx={sx(p.x)} cy={sy(p.y)} r="6" className="mx-plot__mid" />
            <text x={sx(p.x) + (right ? 10 : -10)} y={sy(p.y) + (top ? -8 : 17)} textAnchor={right ? "start" : "end"} style={halo}>{p.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
