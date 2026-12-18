// A number line showing the solution of an inequality: a ray from one
// point (x < 3, x ≥ -2) or a segment between two points (-4 < x ≤ 4), with
// open or closed circles. Used for the diagrams on /maths/linear-inequalities
// (server) and in InequalityCalc.jsx (client), so it has no hooks.
//
// line: { kind: "ray", at, closed, dir: "left" | "right" }
//    or { kind: "interval", lo, hi, loClosed, hiClosed }

const W = 360;
const H = 74;
const PAD = 22;
const Y = 44;

const tidy = (n) => `${+n.toFixed(2)}`.replace("-", "−");
const isWhole = (n) => Math.abs(n - Math.round(n)) < 1e-9;

function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(Math.max(raw, 1)));
  for (const m of [1, 2, 5, 10]) if (m * p >= raw) return m * p;
  return 10 * p;
}

export default function NumberLine({ line, label }) {
  if (!line) return null;
  const pts = line.kind === "ray" ? [line.at] : [line.lo, line.hi];
  const min = Math.min(...pts), max = Math.max(...pts);
  const step = niceStep((Math.ceil(max) - Math.floor(min) || 1) / 6);
  const start = Math.floor(min / step) * step - 2 * step;
  const end = Math.ceil(max / step) * step + 2 * step;
  const sx = (v) => PAD + ((v - start) / (end - start)) * (W - 2 * PAD);

  const ticks = [];
  for (let t = start; t <= end + 1e-9; t += step) ticks.push(Math.round(t * 1e6) / 1e6);

  let a, b;
  if (line.kind === "ray") {
    a = line.dir === "left" ? PAD - 6 : sx(line.at);
    b = line.dir === "left" ? sx(line.at) : W - PAD + 6;
  } else {
    a = sx(line.lo);
    b = sx(line.hi);
  }
  const circles = line.kind === "ray"
    ? [{ v: line.at, closed: line.closed }]
    : [{ v: line.lo, closed: line.loClosed }, { v: line.hi, closed: line.hiClosed }];

  return (
    <svg className="mx-plot mx-numline" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ maxWidth: 420 }}>
      <defs>
        <marker id="nl-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
        <marker id="nl-sol" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--brand)" />
        </marker>
      </defs>
      <line x1={PAD - 14} y1={Y} x2={W - PAD + 14} y2={Y} stroke="var(--muted)" strokeWidth="2" markerStart="url(#nl-head)" markerEnd="url(#nl-head)" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={sx(t)} y1={Y - 6} x2={sx(t)} y2={Y + 6} stroke="var(--muted)" strokeWidth="1.5" />
          <text x={sx(t)} y={Y + 22} textAnchor="middle" className="mx-plot__small">{tidy(t)}</text>
        </g>
      ))}
      <line
        x1={a} y1={Y} x2={b} y2={Y}
        stroke="var(--brand)" strokeWidth="6" strokeLinecap="round"
        markerStart={line.kind === "ray" && line.dir === "left" ? "url(#nl-sol)" : undefined}
        markerEnd={line.kind === "ray" && line.dir === "right" ? "url(#nl-sol)" : undefined}
      />
      {circles.map((c) => (
        <g key={c.v}>
          <circle cx={sx(c.v)} cy={Y} r="7" fill={c.closed ? "var(--brand)" : "var(--card, #fff)"} stroke="var(--brand)" strokeWidth="3" />
          {!isWhole(c.v) || !ticks.some((t) => Math.abs(t - c.v) < 1e-9) ? (
            <text x={sx(c.v)} y={Y - 14} textAnchor="middle" className="mx-plot__mlabel">{tidy(c.v)}</text>
          ) : null}
        </g>
      ))}
    </svg>
  );
}
