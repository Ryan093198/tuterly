// Density engine for DensityCalc.jsx. Finds the density, the mass or the
// volume from the other two, converting units first so they match (grams
// with cm³ for g/cm³, kilograms with m³ for kg/m³). Plain arithmetic;
// rounding is for display only.

import { parseNum, fmt } from "./calc-utils";

export const MODES = { rho: "Density", m: "Mass", v: "Volume" };
export const MASS_UNITS = ["g", "kg"];
export const VOL_UNITS = ["cm³", "mL", "L", "m³"];
export const DENSITY_UNITS = ["g/cm³", "kg/m³"];

const MASS_IN_G = { g: 1, kg: 1000 };
const VOL_IN_CM3 = { "cm³": 1, mL: 1, L: 1000, "m³": 1000000 };
// The matching mass and volume units for each density unit.
const SYSTEM = { "g/cm³": { m: "g", v: "cm³" }, "kg/m³": { m: "kg", v: "m³" } };
const WATER = 1; // g/cm³, about 1000 kg/m³

// Up to 4 decimal places, or 4 significant figures for very small numbers
// (so 0.00042 m³ doesn't show as 0.0004).
export function show(x) {
  if (!Number.isFinite(x)) return "";
  if (x === 0 || Math.abs(x) >= 0.01) return fmt(x, 4);
  const r = Number(x.toPrecision(4));
  const places = Math.min(20, Math.max(0, 3 - Math.floor(Math.log10(Math.abs(r)))));
  return r.toFixed(places).replace(/0+$/, "").replace(/\.$/, "");
}

const tex = (u) => `\\text{ ${u.replace("³", "}^3\\text{")}}`.replace(/\\text\{\}/g, "");

function conv(value, from, to, table, what) {
  if (from === to) return { value, step: null };
  const ratio = table[from] / table[to];
  const out = value * ratio;
  if (ratio === 1) {
    return { value: out, step: `$1${tex(from)} = 1${tex(to)}$, so the ${what} is $${show(out)}${tex(to)}$.` };
  }
  const how = ratio > 1 ? `\\times ${show(ratio)}` : `\\div ${show(1 / ratio)}`;
  return { value: out, step: `Change the ${what} to ${to}: $${show(value)}${tex(from)} ${how} = ${show(out)}${tex(to)}$.` };
}

const otherDensity = (rho, unit) =>
  unit === "g/cm³" ? { value: rho * 1000, unit: "kg/m³", how: "multiply" } : { value: rho / 1000, unit: "g/cm³", how: "divide" };

/**
 * @param {"rho"|"m"|"v"} mode what to find
 * @param {{rho?: string, rhoUnit?: string, m?: string, mUnit?: string, v?: string, vUnit?: string, out?: string}} raw
 *   values as typed, their units, and `out`: the unit for the answer
 */
export function solveDensity(mode, raw = {}) {
  if (!MODES[mode]) return { error: "Choose what you want to find." };
  const need = { rho: ["m", "v"], m: ["rho", "v"], v: ["rho", "m"] }[mode];
  const val = {};
  for (const k of need) val[k] = parseNum(raw[k]);
  if (need.some((k) => val[k] === null)) return { error: "Fill in both boxes." };
  if (need.some((k) => Number.isNaN(val[k]))) return { error: "Enter numbers only, like 540 and 200." };
  if (need.some((k) => val[k] <= 0)) return { error: "Each value has to be more than 0." };
  if (need.some((k) => val[k] > 1e12)) return { error: "That number is too big for this calculator." };

  const mUnit = MASS_UNITS.includes(raw.mUnit) ? raw.mUnit : "g";
  const vUnit = VOL_UNITS.includes(raw.vUnit) ? raw.vUnit : "cm³";
  const rhoUnit = DENSITY_UNITS.includes(raw.rhoUnit) ? raw.rhoUnit : "g/cm³";
  const steps = [];
  const extra = [];

  if (mode === "rho") {
    const out = DENSITY_UNITS.includes(raw.out) ? raw.out : "g/cm³";
    const sys = SYSTEM[out];
    steps.push(`Density $= \\dfrac{\\text{mass}}{\\text{volume}}$. For an answer in ${out}, the mass must be in ${sys.m} and the volume in ${sys.v}.`);
    const M = conv(val.m, mUnit, sys.m, MASS_IN_G, "mass");
    const V = conv(val.v, vUnit, sys.v, VOL_IN_CM3, "volume");
    if (M.step) steps.push(M.step);
    if (V.step) steps.push(V.step);
    const rho = M.value / V.value;
    steps.push(`Divide: $\\rho = \\dfrac{${show(M.value)}}{${show(V.value)}} = ${show(rho)}${tex(out)}$.`);
    const o = otherDensity(rho, out);
    extra.push(`In ${o.unit}: ${show(o.value)} ${o.unit} (${o.how} by 1000).`);
    const inG = out === "g/cm³" ? rho : rho / 1000;
    if (Math.abs(inG - WATER) < 1e-9) extra.push("That is the same density as water (1 g/cm³).");
    else extra.push(`Water is about 1 g/cm³ (1000 kg/m³), so this is ${inG > WATER ? "denser" : "less dense"} than water.`);
    return { answer: `Density: ${show(rho)} ${out}`, steps, extra, value: rho, unit: out };
  }

  const sys = SYSTEM[rhoUnit];
  if (mode === "m") {
    const out = MASS_UNITS.includes(raw.out) ? raw.out : sys.m;
    steps.push(`Mass $=$ density $\\times$ volume. The density is in ${rhoUnit}, so the volume must be in ${sys.v}.`);
    const V = conv(val.v, vUnit, sys.v, VOL_IN_CM3, "volume");
    if (V.step) steps.push(V.step);
    const m = val.rho * V.value;
    steps.push(`Multiply: $m = ${show(val.rho)} \\times ${show(V.value)} = ${show(m)}${tex(sys.m)}$.`);
    let final = m;
    if (out !== sys.m) {
      const M = conv(m, sys.m, out, MASS_IN_G, "mass");
      steps.push(M.step);
      final = M.value;
    }
    return { answer: `Mass: ${show(final)} ${out}`, steps, extra, value: final, unit: out };
  }

  // mode === "v"
  const out = VOL_UNITS.includes(raw.out) ? raw.out : sys.v;
  steps.push(`Volume $= \\dfrac{\\text{mass}}{\\text{density}}$. The density is in ${rhoUnit}, so the mass must be in ${sys.m}.`);
  const M = conv(val.m, mUnit, sys.m, MASS_IN_G, "mass");
  if (M.step) steps.push(M.step);
  const v = M.value / val.rho;
  steps.push(`Divide: $V = \\dfrac{${show(M.value)}}{${show(val.rho)}} = ${show(v)}${tex(sys.v)}$.`);
  let final = v;
  if (out !== sys.v) {
    const V = conv(v, sys.v, out, VOL_IN_CM3, "volume");
    steps.push(V.step);
    final = V.value;
  }
  return { answer: `Volume: ${show(final)} ${out}`, steps, extra, value: final, unit: out };
}
