import { getChapterPages } from "@/lib/chapter-pages";
import { STATE_CODES } from "@/lib/state-curriculum";
import { SEO_SUBURBS, isPublishable } from "@/lib/seo-suburbs";
import { WORKSHEET_LANDING_PAGES } from "@/lib/worksheet-landing-pages";
import { SKILL_PAGES } from "@/lib/skill-pages";
import { SITE_URL } from "@/lib/site";
import { writtenTopicTest } from "@/lib/topic-test-files";
import { getAllPosts } from "@/lib/learn";
import { teacherChapterPath } from "@/lib/teacher-resources";
import { skillYearPairs, skillPdfPath } from "@/lib/skill-years";
import { LIVE_YEARS, mindMapPath, mindMapsForYear, revisionYearPath } from "@/lib/mind-maps";

// Public marketing pages Google should be aware of. Anything under
// /dashboard, /auth, /onboarding, /api, /invite is excluded — those
// are app routes (auth-gated and/or not useful in search results) and
// app/robots.js disallows them too.
// Paused pages (the tutor marketplace, tutor jobs, the primary practice
// tests) redirect home in proxy.js and are left out here.
const STATIC_PAGES = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/parents", priority: 0.8, changeFrequency: "monthly" },
  { path: "/students", priority: 0.8, changeFrequency: "monthly" },
  { path: "/students/year-7", priority: 0.7, changeFrequency: "monthly" },
  { path: "/students/year-8", priority: 0.7, changeFrequency: "monthly" },
  { path: "/students/year-9", priority: 0.7, changeFrequency: "monthly" },
  { path: "/students/year-10", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guarantee", priority: 0.5, changeFrequency: "monthly" },
  { path: "/naplan", priority: 0.8, changeFrequency: "monthly" },
  { path: "/formula-sheets", priority: 0.7, changeFrequency: "monthly" },
  { path: "/exam-generator", priority: 0.8, changeFrequency: "monthly" },
  { path: "/results", priority: 0.6, changeFrequency: "monthly" },
  { path: "/scholarship-practice", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scholarship-practice/acer", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scholarship-practice/edutest", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scholarship-practice/aas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scholarship", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scholarship/acer-vs-edutest-vs-aas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scholarship/year-7-entry-guide", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scholarship/year-5-and-year-6-prep", priority: 0.7, changeFrequency: "monthly" },
  { path: "/formula-sheets/year-7-maths", priority: 0.7, changeFrequency: "monthly" },
  { path: "/formula-sheets/year-8-maths", priority: 0.7, changeFrequency: "monthly" },
  { path: "/formula-sheets/year-9-maths", priority: 0.7, changeFrequency: "monthly" },
  { path: "/formula-sheets/year-10-maths", priority: 0.7, changeFrequency: "monthly" },
  { path: "/formula-sheets/year-10a-maths", priority: 0.7, changeFrequency: "monthly" },
  { path: "/naplan/year-3-numeracy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/naplan/year-5-numeracy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/naplan/year-7-numeracy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/naplan/year-9-numeracy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/naplan/past-papers", priority: 0.8, changeFrequency: "monthly" },
  { path: "/exam-plan", priority: 0.8, changeFrequency: "monthly" },
  { path: "/naplan/past-papers/year-3", priority: 0.7, changeFrequency: "monthly" },
  { path: "/naplan/past-papers/year-5", priority: 0.7, changeFrequency: "monthly" },
  { path: "/naplan/past-papers/year-7", priority: 0.7, changeFrequency: "monthly" },
  { path: "/naplan/past-papers/year-9", priority: 0.7, changeFrequency: "monthly" },
  { path: "/naplan/year-3-numeracy/practice-test.pdf", priority: 0.6, changeFrequency: "monthly" },
  { path: "/naplan/year-5-numeracy/practice-test.pdf", priority: 0.6, changeFrequency: "monthly" },
  { path: "/naplan/year-7-numeracy/practice-test.pdf", priority: 0.6, changeFrequency: "monthly" },
  { path: "/naplan/year-9-numeracy/practice-test.pdf", priority: 0.6, changeFrequency: "monthly" },
  { path: "/features", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/exam-zone", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/snap-a-question", priority: 0.7, changeFrequency: "monthly" },
  { path: "/features/topic-check", priority: 0.7, changeFrequency: "monthly" },
  { path: "/features/study-notes", priority: 0.7, changeFrequency: "monthly" },
  { path: "/features/upload-a-test", priority: 0.7, changeFrequency: "monthly" },
  { path: "/maths-exam-preparation", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths-exam-preparation/year-7", priority: 0.7, changeFrequency: "monthly" },
  { path: "/maths-exam-preparation/year-8", priority: 0.7, changeFrequency: "monthly" },
  { path: "/maths-exam-preparation/year-9", priority: 0.7, changeFrequency: "monthly" },
  { path: "/maths-exam-preparation/year-10", priority: 0.7, changeFrequency: "monthly" },
  { path: "/worksheets", priority: 0.7, changeFrequency: "monthly" },
  { path: "/worksheets/year-7", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/year-8", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/year-9", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/year-10", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/algebra", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/area-and-perimeter", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/index-laws", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/trigonometry", priority: 0.8, changeFrequency: "monthly" },
  { path: "/worksheets/probability", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-7-maths-test", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-8-maths-test", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-9-maths-test", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-10-maths-test", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-7-maths", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-8-maths", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-9-maths", priority: 0.8, changeFrequency: "monthly" },
  { path: "/year-10-maths", priority: 0.8, changeFrequency: "monthly" },
  { path: "/years", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/help-with-secondary-maths-homework", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/maths-app-vs-tutoring", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/end-of-year-maths-report", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/studied-but-failed-maths-test", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/dyscalculia", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teachers", priority: 0.9, changeFrequency: "monthly" },
  { path: "/teachers/how-it-works", priority: 0.7, changeFrequency: "monthly" },
  { path: "/maths-diagnostic-test", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths-diagnostic-test/year-7", priority: 0.7, changeFrequency: "monthly" },
  { path: "/maths-diagnostic-test/year-8", priority: 0.7, changeFrequency: "monthly" },
  { path: "/maths-diagnostic-test/year-9", priority: 0.7, changeFrequency: "monthly" },
  { path: "/best-maths-apps-australia", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/pythagoras-theorem", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/sohcahtoa", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/index-laws", priority: 0.9, changeFrequency: "monthly" },
  { path: "/calculators/pythagoras", priority: 0.9, changeFrequency: "monthly" },
  { path: "/calculators/trigonometry", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/surds", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/simultaneous-equations", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/gradient", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/percentages", priority: 0.9, changeFrequency: "monthly" },
  { path: "/study-planner", priority: 0.9, changeFrequency: "monthly" },
  { path: "/method", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/maths/area-of-a-circle", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/circumference-of-a-circle", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/simplifying-fractions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/mean-median-mode", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/factorising", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/expanding-brackets", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/solving-linear-equations", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maths/3d-pythagoras", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/volume-of-a-cylinder", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/volume-of-a-cone", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/volume-of-a-sphere", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/surface-area-of-a-sphere", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/area-of-a-parallelogram", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/area-of-a-rhombus-and-kite", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/volume-of-a-pyramid", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/surface-area-of-a-cone", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/converting-units-of-length", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/converting-units-of-mass", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/converting-units-of-volume-and-capacity", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/converting-units-of-time", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/surface-area-of-a-prism", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/logarithms", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/density", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/permutations-and-combinations", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/exact-trig-values", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/polynomial-long-division", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/tree-diagrams", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/perimeter", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/improper-fractions-and-mixed-numbers", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/gst", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/percentage-error", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/straight-line-graphs", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/line-of-best-fit", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/linear-inequalities", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/elapsed-time", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/equation-of-a-circle", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/square-roots-and-cube-roots", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/negative-numbers", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/order-of-operations", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/compound-interest", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/distance-between-two-points", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/midpoint-formula", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/scientific-notation", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/significant-figures", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/rounding-decimals", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/surface-area-of-a-cylinder", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/prime-factorisation", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/hcf-and-lcm", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/simple-interest", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/speed-distance-time", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/rearranging-formulas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/angles-in-a-triangle", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/interior-angles-of-polygons", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/ratios", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/volume-of-a-prism", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/area-of-a-trapezium", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/bearings", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/cosine-rule", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/sine-rule", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/probability", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/fractions-to-decimals", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/similar-triangles", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/quadratic-equations", priority: 0.8, changeFrequency: "monthly" },
  { path: "/maths/standard-deviation", priority: 0.8, changeFrequency: "monthly" },
  { path: "/calculators/standard-deviation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/calculators/quadratic-formula", priority: 0.9, changeFrequency: "monthly" },
  { path: "/parents/kumon-cost-australia", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/maths-tutoring-cost-australia", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/tutero-review", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/mathnasium-review", priority: 0.7, changeFrequency: "monthly" },
  { path: "/parents/success-tutoring-review", priority: 0.7, changeFrequency: "monthly" },
  { path: "/parents/ezymath-review", priority: 0.7, changeFrequency: "monthly" },
  { path: "/parents/kip-mcgrath-review", priority: 0.7, changeFrequency: "monthly" },
  { path: "/parents/cluey-learning-review", priority: 0.8, changeFrequency: "monthly" },
  { path: "/parents/preparing-for-maths-topic-tests", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tutoring", priority: 0.7, changeFrequency: "weekly" },
  // High-intent exam-prep landing pages. Listed alongside the suburb
  // pages because they target the strongest parent search intents on
  // the tutoring side (selective entry + scholarship).
  { path: "/tutoring/selective-entry-exam-prep", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tutoring/scholarship-exam-prep", priority: 0.8, changeFrequency: "monthly" },
  // Bottom-of-funnel SEO landing pages - comparison, pricing,
  // topic-focused, and showcase. These target high-intent decision
  // queries so they get a high sitemap priority.
  { path: "/cluey-alternative", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tutor-doctor-alternative", priority: 0.8, changeFrequency: "monthly" },
  { path: "/mathspace-alternative", priority: 0.8, changeFrequency: "monthly" },
  { path: "/photomath-alternative", priority: 0.8, changeFrequency: "monthly" },
  { path: "/quizlet-maths-australia", priority: 0.8, changeFrequency: "monthly" },
  { path: "/best-tutoring-melbourne", priority: 0.8, changeFrequency: "monthly" },
  { path: "/online-tutoring-melbourne", priority: 0.8, changeFrequency: "monthly" },
  { path: "/best-online-tutoring-melbourne", priority: 0.9, changeFrequency: "monthly" },
  { path: "/best-online-tutoring-victoria", priority: 0.9, changeFrequency: "monthly" },
  { path: "/practice-maths-tests-secondary", priority: 0.9, changeFrequency: "monthly" },
  { path: "/end-of-year-maths-exams", priority: 0.9, changeFrequency: "monthly" },
  { path: "/scholarship-test-prep", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap() {
  const now = new Date();

  const statics = STATIC_PAGES.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  // Only publishable suburb pages enter the sitemap — entries without
  // a blurb or school list are treated as drafts and held back so
  // Google doesn't index thin content under our domain. 
  const publishable = SEO_SUBURBS.filter(isPublishable);
  const parentSuburbs = publishable.map((s) => ({
    url: `${SITE_URL}/tutoring/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: s.tier === 1 ? 0.7 : s.tier === 2 ? 0.6 : 0.5,
  }));


  // Topic-specific worksheet landing pages (e.g. /worksheets/year-7-geometry)
  const worksheetTopics = WORKSHEET_LANDING_PAGES.map((p) => ({
    url: `${SITE_URL}/worksheets/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  for (const code of STATE_CODES) {
    worksheetTopics.push({ url: `${SITE_URL}/worksheets/${code}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  for (const s of SKILL_PAGES) {
    worksheetTopics.push({ url: `${SITE_URL}/worksheets/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  // The free practice sheet PDF on each topic page that has a written test.
  for (const p of WORKSHEET_LANDING_PAGES) {
    if (writtenTopicTest(p.yearLevel, p.topicId)) {
      worksheetTopics.push({ url: `${SITE_URL}/worksheets/${p.slug}/practice-questions.pdf`, lastModified: now, changeFrequency: "monthly", priority: 0.5 });
    }
  }

  // The Learn hub and every published article (content/learn/*.md).
  const learn = [
    { url: `${SITE_URL}/learn`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...getAllPosts().map((p) => {
      const d = p.date ? new Date(p.date) : null;
      return {
        url: `${SITE_URL}/learn/${p.slug}`,
        lastModified: d && !Number.isNaN(d.getTime()) ? d : now,
        changeFrequency: "monthly",
        priority: 0.6,
      };
    }),
  ];

  // Mind maps: the hub and one page per chapter.
  const mindMaps = [
    { url: `${SITE_URL}/mind-maps`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...LIVE_YEARS.map((y) => ({ url: `${SITE_URL}${revisionYearPath(y)}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 })),
    ...LIVE_YEARS.flatMap((y) => mindMapsForYear(y).map((m) => ({ url: `${SITE_URL}${mindMapPath(m)}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 }))),
  ];

  const chapterTests = [
    { url: `${SITE_URL}/maths-tests`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...getChapterPages().map((c) => ({ url: `${SITE_URL}${c.path}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 })),
    // Teacher pages (8 Nov 2026)
    { url: `${SITE_URL}/teachers/resources`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/teachers/printable-exam`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...getChapterPages().map((c) => ({ url: `${SITE_URL}${teacherChapterPath(c)}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 })),
    // Skill worksheet PDFs by year (8 Nov 2026)
    ...skillYearPairs().map(({ slug, year }) => ({ url: `${SITE_URL}${skillPdfPath(slug, year)}`, lastModified: now, changeFrequency: "monthly", priority: 0.5 })),
  ];
  return [
    ...statics,
    ...chapterTests,
    ...parentSuburbs,
    ...worksheetTopics,
    ...learn,
    ...mindMaps,
  ];
}
