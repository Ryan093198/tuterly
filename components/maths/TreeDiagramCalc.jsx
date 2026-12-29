"use client";

import { useState } from "react";
import "katex/dist/katex.min.css";
import "./maths.css";
import { stepHtml } from "./calc-utils";
import { solveTree, MODES, START } from "./tree-diagram-engine";
import TreeDiagram from "./TreeDiagram";
import { trackEvent } from "@/lib/analytics";

// Tree diagram calculator: two draws from a bag (with or without
// replacement) or two events with given probabilities. Draws the tree,
// multiplies along every path and adds paths for common events.
// Logic (and the tests' entry point) lives in tree-diagram-engine.js.

export default function TreeDiagramCalc({ placement = "tree_diagram_calc" }) {
  const [v, setV] = useState(START);
  const [res, setRes] = useState(() => solveTree(START));
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));
  const setIdx = (k, i) => (e) => setV((old) => {
    const arr = [...old[k]];
    arr[i] = e.target.value;
    return { ...old, [k]: arr };
  });

  function go(e) {
    e?.preventDefault();
    const r = solveTree(v);
    setRes(r);
    if (!r.error) trackEvent?.("calculator_use", { calculator: "tree_diagram", placement, mode: v.mode });
  }

  function pick(mode) {
    const next = { ...v, mode };
    setV(next);
    setRes(solveTree(next));
  }

  return (
    <form className="mx-calc" onSubmit={go} aria-label="Tree diagram calculator">
      <div className="mx-calc__tabs" role="group" aria-label="Kind of tree diagram">
        {Object.entries(MODES).map(([k, name]) => (
          <button key={k} type="button" className="mx-calc__tab" aria-pressed={v.mode === k} onClick={() => pick(k)}>{name}</button>
        ))}
      </div>
      {v.mode === "bag" ? (
        <>
          <p className="mx-calc__label">What’s in the bag (leave the third colour blank if there are only two)</p>
          {[0, 1, 2].map((i) => (
            <div className="mx-calc__row mx-calc__row--pair" key={i}>
              <label>
                Colour {i + 1}
                <input value={v.names[i]} maxLength={8} onChange={setIdx("names", i)} placeholder={["Red", "Blue", "Green"][i]} />
              </label>
              <label>
                How many
                <input inputMode="numeric" value={v.counts[i]} onChange={setIdx("counts", i)} placeholder={i === 2 ? "optional" : ""} />
              </label>
            </div>
          ))}
          <div className="mx-calc__row">
            <label>
              Second draw
              <select value={v.replace} onChange={set("replace")}>
                <option value="without">Without replacement</option>
                <option value="with">With replacement</option>
              </select>
            </label>
          </div>
        </>
      ) : (
        <>
          <div className="mx-calc__row mx-calc__row--pair">
            <label>
              First event
              <input value={v.a} maxLength={8} onChange={set("a")} placeholder="Rain" />
            </label>
            <label>
              Second event
              <input value={v.b} maxLength={8} onChange={set("b")} placeholder="Late" />
            </label>
          </div>
          <div className="mx-calc__row">
            <label>
              P({v.a || "A"})
              <input inputMode="decimal" value={v.pA} onChange={set("pA")} placeholder="0.3" />
            </label>
            <label>
              P({v.b || "B"}) if {v.a || "A"}
              <input inputMode="decimal" value={v.pBA} onChange={set("pBA")} placeholder="0.4" />
            </label>
            <label>
              P({v.b || "B"}) if not {v.a || "A"}
              <input inputMode="decimal" value={v.pBnA} onChange={set("pBnA")} placeholder="0.1" />
            </label>
          </div>
        </>
      )}
      <div className="mx-calc__btns"><button type="submit" className="mx-calc__go">Draw the tree</button></div>
      {res?.error && <p className="mx-calc__err" role="alert">{res.error}</p>}
      {res && !res.error && (
        <div className="mx-calc__out" aria-live="polite">
          <TreeDiagram tree={res.tree} label="The probability tree diagram for these inputs, with the branch probabilities and the probability of each outcome" />
          <div className="mx-table mx-table--tight">
            <table>
              <thead><tr><th scope="col">Outcome</th><th scope="col">Multiply along the path</th></tr></thead>
              <tbody>
                {res.outcomes.map((o, i) => (
                  <tr key={i}>
                    <th scope="row">{o.label}</th>
                    <td><span dangerouslySetInnerHTML={{ __html: stepHtml(o.work) }} />{o.dec ? ` ${o.dec}` : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mx-table mx-table--tight">
            <table>
              <tbody>
                {res.summary.map((s, i) => (
                  <tr key={i}><th scope="row">{s.k}<br /><small>{s.how}</small></th><td><strong>{s.v}</strong></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol className="mx-calc__steps">
            {res.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: stepHtml(s) }} />)}
          </ol>
        </div>
      )}
      <p className="mx-calc__hint">Probabilities can be fractions (3/8), decimals (0.375) or percentages (37.5%). Names can be up to 8 letters. Counter colours with a count of 0 are left out.</p>
    </form>
  );
}
