import { SITE_URL } from "@/lib/site";

// Who checks Tuterly's maths content (Ryan, 11 Nov 2026: "I've read all of
// them carefully"). Every page shows "Checked by Ryan" EXCEPT paths listed
// in UNREVIEWED_PATHS: pages added since by the daily page-building task,
// which Ryan hasn't read yet. Those say what's true instead: built by the
// team, every answer checked step by step. When Ryan has read one, remove
// its path from the list.

export const REVIEWER = {
  name: "Ryan",
  role: "founder of Bayside Academics and Tuterly",
  href: "/about#ryan",
  jobTitle: "Founder, Bayside Academics and Tuterly",
};

export const UNREVIEWED_PATHS = new Set([
  // Added by the daily task. Example: "/maths/volume-of-a-cylinder",
  "/maths/volume-of-a-cylinder",
  "/worksheets/year-8-factorising",
  "/maths/order-of-operations",
  "/worksheets/year-9-similar-triangles",
  "/maths/compound-interest",
  "/worksheets/year-10-quadratic-formula",
  "/maths/distance-between-two-points",
  "/worksheets/year-7-order-of-operations",
  "/maths/simple-interest",
  "/worksheets/year-8-gradient",
  "/maths/midpoint-formula",
  "/worksheets/year-9-surds",
  "/maths/scientific-notation",
  "/worksheets/year-10-exponential-growth-decay",
  "/worksheets/year-7-best-buys",
  "/maths/surface-area-of-a-cylinder",
  "/worksheets/year-8-inequalities",
  "/maths/prime-factorisation",
  "/worksheets/year-9-sampling-methods",
  "/maths/hcf-and-lcm",
  "/worksheets/year-10a-unit-circle",
  "/maths/speed-distance-time",
  "/worksheets/year-9-relative-frequency",
  "/maths/rearranging-formulas",
  "/maths/interior-angles-of-polygons",
  "/worksheets/year-8-irrational-numbers",
  "/maths/ratios",
  "/worksheets/year-7-nets-3d-objects",
  "/maths/volume-of-a-prism",
  "/worksheets/year-8-venn-diagrams",
  "/maths/area-of-a-trapezium",
  "/worksheets/year-10a-hyperbolas",
  "/maths/bearings",
  "/worksheets/year-10-graphical-solutions",
  "/maths/probability",
  "/worksheets/year-10a-polynomial-graphs",
  "/maths/fractions-to-decimals",
  "/worksheets/year-8-3d-coordinates",
  "/maths/similar-triangles",
  "/worksheets/year-10a-rates-of-change",
  "/maths/quadratic-equations",
  "/worksheets/year-9-histograms",
  "/maths/standard-deviation",
  "/worksheets/year-10-angles-of-elevation-depression",
  "/maths/volume-of-a-cone",
  "/worksheets/year-8-converting-units-of-area-volume",
  "/maths/significant-figures",
  "/worksheets/year-10-misleading-graphs",
  "/maths/volume-of-a-sphere",
  "/worksheets/year-10-sketching-parabolas",
  "/maths/area-of-a-parallelogram",
  "/worksheets/year-9-distance-time-graphs",
  "/maths/negative-numbers",
  "/worksheets/year-7-interpreting-graphs",
  "/maths/surface-area-of-a-sphere",
  "/worksheets/year-7-scale-drawings",
  "/maths/cosine-rule",
  "/worksheets/year-8-probability-simulations",
  "/maths/sine-rule",
  "/worksheets/year-7-fractions-on-a-number-line",
  "/maths/area-of-a-rhombus-and-kite",
  "/maths/volume-of-a-pyramid",
  "/maths/surface-area-of-a-cone",
  "/worksheets/year-7-divisibility-rules",
  "/maths/percentage-error",
  "/worksheets/year-7-decimal-operations",
  "/maths/square-roots-and-cube-roots",
  "/worksheets/year-8-frequency-tables",
]);

export const isReviewed = (path) => !UNREVIEWED_PATHS.has(path);

/** schema.org Person for reviewedBy / author. */
export const reviewerPerson = () => ({
  "@type": "Person",
  name: REVIEWER.name,
  jobTitle: REVIEWER.jobTitle,
  url: `${SITE_URL}${REVIEWER.href}`,
  worksFor: { "@type": "Organization", name: "Bayside Academics", url: "https://baysideacademics.com.au" },
});
