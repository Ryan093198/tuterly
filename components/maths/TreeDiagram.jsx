import "./maths.css";

// A two-stage probability tree drawn as SVG. `tree` is
// { children: [{ label, p, pRaw?, children: [{ label, p, pRaw?, result }] }] }.
// Branch fractions sit on the branches, the outcome probability (multiplied
// along the path) sits at the end of each path. No client code, so it works
// on server-rendered pages and inside the calculator.

const ROW = 40;
const X = { root: 5, end1: 82, lab1: 87, start2: 168, end2: 246, lab2: 251, res: 334 };
const W = 412;

export default function TreeDiagram({ tree, label, resultHead = "Probability" }) {
  const groups = tree?.children || [];
  const leaves = groups.reduce((s, g) => s + g.children.length, 0);
  if (!leaves) return null;
  const top = 34;
  const height = top + leaves * ROW + 6;
  let row = 0;
  const placed = groups.map((g) => {
    const kids = g.children.map((c) => ({ ...c, y: top + ROW * (row++ + 0.5) }));
    const y = kids.reduce((s, k) => s + k.y, 0) / kids.length;
    return { ...g, y, kids };
  });
  const rootY = placed.reduce((s, g) => s + g.y, 0) / placed.length;
  const mid = (a, b) => (a + b) / 2;
  // Fraction label just up-left of the middle of a rising branch, down-left of a falling one, so it clears the line.
  const bl = (x1, y1, x2, y2) => ({ x: mid(x1, x2) - 3, y: mid(y1, y2) + (y2 < y1 ? -5 : y2 > y1 ? 14 : -6) });

  return (
    <svg className="mx-tree" viewBox={`0 0 ${W} ${height}`} role="img" aria-label={label}>
      <text x={mid(X.root, X.end1)} y="16" textAnchor="middle" className="mx-tree__head">1st</text>
      <text x={mid(X.start2, X.end2)} y="16" textAnchor="middle" className="mx-tree__head">2nd</text>
      <text x={X.res} y="16" className="mx-tree__head">{resultHead}</text>
      <circle cx={X.root} cy={rootY} r="3.5" className="mx-tree__dot" />
      {placed.map((g, i) => {
        const l1 = bl(X.root, rootY, X.end1, g.y);
        return (
          <g key={i}>
            <line x1={X.root} y1={rootY} x2={X.end1} y2={g.y} className="mx-tree__b" />
            <text x={l1.x} y={l1.y} textAnchor="end" className="mx-tree__p">{g.pRaw || g.p}</text>
            <text x={X.lab1} y={g.y + 4.5} className="mx-tree__l">{g.label}</text>
            {g.kids.map((k, j) => {
              const l2 = bl(X.start2, g.y, X.end2, k.y);
              return (
                <g key={j}>
                  <line x1={X.start2} y1={g.y} x2={X.end2} y2={k.y} className="mx-tree__b" />
                  <text x={l2.x} y={l2.y} textAnchor="end" className="mx-tree__p">{k.pRaw || k.p}</text>
                  <text x={X.lab2} y={k.y + 4.5} className="mx-tree__l">{k.label}</text>
                  <text x={X.res} y={k.y + 4.5} className="mx-tree__r">{k.result}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
