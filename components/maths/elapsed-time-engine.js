// Elapsed time engine for ElapsedTimeCalc.jsx. Three jobs: the time between
// a start time and an end time (counting on to the next hour, then whole
// hours, then the leftover minutes, crossing midnight when the end is
// earlier in the day than the start); the finishing time after a duration;
// and the starting time before a duration. Times are typed as 12-hour
// ("9:45 am", "2pm") or 24-hour ("14:20", "1420") and work in minutes after
// midnight. Plain arithmetic, no AI. Kept free of imports so the logic can
// be tested on its own.

export const MODES = {
  between: { tab: "Time between two times", start: ["9:45 am", "2:20 pm"] },
  add: { tab: "Finishing time", start: ["10:50 am", "3", "45"] },
  sub: { tab: "Starting time", start: ["1:10 pm", "2", "25"] },
};

const DAY = 1440;

// "9:45 am", "9.45pm", "9 am", "12:00 pm", "14:20", "1420", "0815", "7:05".
// Returns minutes after midnight, or { error }.
export function parseTime(raw) {
  const s = String(raw ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!s) return { error: "empty" };
  if (s === "midnight") return 0;
  if (s === "noon" || s === "midday") return 720;
  const m = s.match(/^(\d{1,4})(?:[:.](\d{2}))?\s*(am|pm|a\.m\.|p\.m\.|a\.m|p\.m)?$/);
  if (!m) return { error: "format" };
  let [, a, b, ap] = m;
  let h;
  let min;
  if (b !== undefined) {
    if (a.length > 2) return { error: "format" };
    h = Number(a);
    min = Number(b);
  } else if (a.length >= 3) {
    // 1420, 0815 or 945: the last two digits are the minutes.
    h = Number(a.slice(0, -2));
    min = Number(a.slice(-2));
  } else {
    h = Number(a);
    min = 0;
    if (!ap) return { error: "ampm" };
  }
  if (min > 59) return { error: "minutes" };
  if (ap) {
    const pm = ap.startsWith("p");
    if (h < 1 || h > 12) return { error: "hour12" };
    if (h === 12) h = 0;
    if (pm) h += 12;
  } else if (h > 23) {
    return { error: "hour24" };
  }
  return h * 60 + min;
}

const ERRORS = {
  empty: "Fill in the time.",
  format: "Type a time like 9:45 am, 2:20 pm, 14:20 or 1420.",
  ampm: "Add am or pm (like 9 am), or type it as 24-hour time (like 09:00).",
  minutes: "Minutes go from 00 to 59.",
  hour12: "With am or pm, the hour goes from 1 to 12.",
  hour24: "In 24-hour time the hour goes from 00 to 23. Midnight is 00:00.",
};

const pad = (n) => String(n).padStart(2, "0");

// Minutes after midnight (any day) to "2:20 pm", with noon and midnight named.
export function to12(t) {
  const x = ((t % DAY) + DAY) % DAY;
  const h = Math.floor(x / 60);
  const m = x % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const base = `${h12}:${pad(m)} ${h < 12 ? "am" : "pm"}`;
  if (x === 0) return `${base} (midnight)`;
  if (x === 720) return `${base} (noon)`;
  return base;
}

export function to24(t) {
  const x = ((t % DAY) + DAY) % DAY;
  return `${pad(Math.floor(x / 60))}:${pad(x % 60)}`;
}

const both = (t) => `${to12(t)} (${to24(t)})`;

// 275 -> "4 h 35 min"; 60 -> "1 h"; 25 -> "25 min"; 0 -> "0 min".
export function dur(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h && m) return `${h} h ${m} min`;
  if (h) return `${h} h`;
  return `${m} min`;
}

function decimalHours(mins) {
  const d = mins / 60;
  const r = Math.round(d * 100) / 100;
  return Math.abs(d - r) < 1e-9 ? `${r} hours` : `about ${r.toFixed(2)} hours`;
}

function dayWord(days) {
  if (days === 0) return "";
  if (days === 1) return " the next day";
  if (days === -1) return " the day before";
  return days > 0 ? ` ${days} days later` : ` ${-days} days before`;
}

function parseDuration(hRaw, mRaw) {
  const hs = String(hRaw ?? "").trim();
  const ms = String(mRaw ?? "").trim();
  if (!hs && !ms) return { error: "Fill in the hours and minutes of the duration." };
  if ((hs && !/^\d+$/.test(hs)) || (ms && !/^\d+$/.test(ms))) return { error: "Use whole numbers for the hours and minutes, like 3 and 45." };
  const h = hs ? Number(hs) : 0;
  const m = ms ? Number(ms) : 0;
  if (h > 999) return { error: "That duration is too long for this calculator." };
  if (m > 999) return { error: "Put large durations into the hours box." };
  return { h, m, total: h * 60 + m };
}

export function solve(mode, raws) {
  if (!MODES[mode]) return { error: "Pick what you want to find." };
  const t0 = parseTime(raws[0]);
  if (typeof t0 !== "number") return { error: `${mode === "sub" ? "Finishing" : "Starting"} time: ${ERRORS[t0.error]}` };

  if (mode === "between") {
    const t1 = parseTime(raws[1]);
    if (typeof t1 !== "number") return { error: `Finishing time: ${ERRORS[t1.error]}` };
    return between(t0, t1);
  }
  const d = parseDuration(raws[1], raws[2]);
  if (d.error) return d;
  return mode === "add" ? addDur(t0, d) : subDur(t0, d);
}

function between(s, e0) {
  const steps = [];
  if (e0 === s) {
    return { answer: "Elapsed time = 0 min", total: 0, steps: ["The two times are the same. If the event lasted a whole day, the answer is 24 hours."] };
  }
  const crosses = e0 < s;
  const e = crosses ? e0 + DAY : e0;
  if (crosses) steps.push(`${to12(e0)} is earlier in the day than ${to12(s)}, so the finishing time is on the next day and the time passes midnight.`);
  const total = e - s;

  if (Math.floor(s / 60) === Math.floor(e / 60)) {
    steps.push(`Both times are in the same hour: ${e % 60} − ${s % 60} = ${total} min.`);
  } else {
    let cur = s;
    if (s % 60 !== 0) {
      const next = Math.ceil(s / 60) * 60;
      steps.push(`Count on to the next whole hour: ${to12(s)} to ${to12(next)} is ${next - s} min.`);
      cur = next;
    }
    const hourEnd = Math.floor(e / 60) * 60;
    if (crosses && cur < DAY && hourEnd > DAY) {
      steps.push(`Whole hours to midnight: ${to12(cur)} to ${to12(DAY)} is ${dur(DAY - cur)}.`);
      steps.push(`Whole hours after midnight: ${to12(DAY)} to ${to12(hourEnd)} is ${dur(hourEnd - DAY)}.`);
    } else if (hourEnd > cur) {
      steps.push(`Count on in whole hours: ${to12(cur)} to ${to12(hourEnd)} is ${dur(hourEnd - cur)}.`);
    }
    if (e > hourEnd) {
      steps.push(`Count on the leftover minutes: ${to12(hourEnd)} to ${to12(e)} is ${e - hourEnd} min.`);
    }
    steps.push(`Add the pieces: ${dur(total)}.`);
  }
  steps.push(`As a check in 24-hour time: ${to24(s)} to ${to24(e0)}${crosses ? " the next day" : ""}.`);
  return {
    answer: `Elapsed time = ${dur(total)}`,
    total,
    extra: [`That is ${total} minutes in total, or ${decimalHours(total)}.`],
    steps,
  };
}

function addDur(s, d) {
  const steps = [];
  const e = s + d.total;
  if (d.h) steps.push(`Add the hours: ${to12(s)} + ${d.h} h = ${to12(s + d.h * 60)}${dayWord(Math.floor((s + d.h * 60) / DAY))}.`);
  if (d.m) {
    const from = s + d.h * 60;
    const next = Math.ceil((from + (from % 60 === 0 ? 1 : 0)) / 60) * 60;
    const toNext = next - from;
    if (from % 60 !== 0 && d.m > toNext) {
      steps.push(`Add the minutes in two jumps: ${toNext} min takes you to ${to12(next)}, then ${d.m - toNext} min more gives ${to12(e)}.`);
    } else {
      steps.push(`Add the minutes: ${to12(from)} + ${d.m} min = ${to12(e)}.`);
    }
  }
  if (!d.total) steps.push("A duration of 0 min leaves the time unchanged.");
  const days = Math.floor(e / DAY);
  if (days > 0) steps.push(`The answer is past midnight, so it is on ${days === 1 ? "the next day" : `the day ${days} days later`}.`);
  return { answer: `Finishing time = ${both(e)}${dayWord(days)}`, total: e, days, steps };
}

function subDur(e, d) {
  const steps = [];
  const s = e - d.total;
  if (d.h) steps.push(`Count back the hours: ${to12(e)} − ${d.h} h = ${to12(e - d.h * 60)}${dayWord(Math.floor((e - d.h * 60) / DAY))}.`);
  if (d.m) {
    const from = e - d.h * 60;
    const back = Math.floor(from / 60) * 60;
    const toBack = from - back;
    if (toBack > 0 && d.m > toBack) {
      steps.push(`Count back the minutes in two jumps: ${toBack} min takes you back to ${to12(back)}, then ${d.m - toBack} min more gives ${to12(s)}.`);
    } else {
      steps.push(`Count back the minutes: ${to12(from)} − ${d.m} min = ${to12(s)}.`);
    }
  }
  if (!d.total) steps.push("A duration of 0 min leaves the time unchanged.");
  const days = Math.floor(s / DAY);
  if (days < 0) steps.push(`The answer is before midnight, so it is on ${days === -1 ? "the day before" : `the day ${-days} days before`}.`);
  return { answer: `Starting time = ${both(s)}${dayWord(days)}`, total: s, days, steps };
}
