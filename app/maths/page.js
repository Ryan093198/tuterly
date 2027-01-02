import Link from "next/link";
import GuideShell from "@/components/parent-guides/GuideShell";
import { pageMetadata } from "@/lib/parent-guides";

// Hub for the maths concept pages and calculators (Nov 2026).
const PATH = "/maths";
const TITLE = "Maths Explained and Free Calculators, Years 7 to 10 | Tuterly";
const DESCRIPTION =
  "Plain-English explanations of the maths topics students search for most, with worked examples, practice questions with answers and free calculators that show the working. Australian Curriculum, Years 7 to 10.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const TOPICS = [
  { href: "/maths/percentages", k: "Years 7 to 10", t: "Percentages", x: "Percentage of a number, increase and decrease, percentage change, with a calculator." },
  { href: "/maths/area-of-a-circle", k: "Years 7 to 10", t: "Area of a circle", x: "From the radius or diameter, semicircles and sectors, with a calculator." },
  { href: "/maths/circumference-of-a-circle", k: "Years 7 to 10", t: "Circumference of a circle", x: "From the radius or diameter, semicircles and arc length, with a calculator." },
  { href: "/maths/simplifying-fractions", k: "Years 7 to 10", t: "Simplifying fractions", x: "The HCF method, mixed numbers, ratios and algebraic fractions." },
  { href: "/maths/improper-fractions-and-mixed-numbers", k: "Years 7 and 8", t: "Improper fractions and mixed numbers", x: "Divide with remainder one way, multiply and add the other, negatives, ordering and which form to use, with a converter." },
  { href: "/maths/fractions-to-decimals", k: "Years 7 to 9", t: "Fractions to decimals and percentages", x: "Short division, terminating or recurring decimals, recurring decimals back to fractions and percentages, with a converter." },
  { href: "/maths/mean-median-mode", k: "Years 7 to 10", t: "Mean, median, mode and range", x: "Plus quartiles and the interquartile range, with a calculator." },
  { href: "/maths/standard-deviation", k: "Years 10 and 10A", t: "Standard deviation", x: "The deviation table step by step, frequency tables, σ vs s, and comparing data sets." },
  { href: "/maths/probability", k: "Years 7 to 10", t: "Probability", x: "Favourable over total outcomes, complements, two dice, ‘or’ overlaps, without replacement and expected number, with a calculator." },
  { href: "/maths/tree-diagrams", k: "Years 8 to 10", t: "Tree diagrams", x: "Drawing probability trees, multiplying along branches, adding paths, without replacement, dependent events and three stages, with a calculator." },
  { href: "/maths/permutations-and-combinations", k: "Years 10 and 10A", t: "Permutations and combinations", x: "Factorials, the counting principle, nPr and nCr, restrictions, repeated letters and counting for probability, with a calculator." },
  { href: "/maths/expanding-brackets", k: "Years 8 to 10", t: "Expanding brackets", x: "The distributive law, FOIL, perfect squares and difference of squares." },
  { href: "/maths/factorising", k: "Years 8 to 10", t: "Factorising", x: "Common factors, quadratics, difference of squares and grouping, with a calculator." },
  { href: "/maths/solving-linear-equations", k: "Years 7 to 10", t: "Solving linear equations", x: "One-step, two-step, brackets, fractions and word problems." },
  { href: "/maths/linear-inequalities", k: "Years 8 to 10", t: "Linear inequalities", x: "Inequality signs, number lines, when to flip the sign, double inequalities and word problems, with a checker." },
  { href: "/maths/ratios", k: "Years 7 to 9", t: "Ratios", x: "Simplifying ratios with units, decimals and fractions, equivalent ratios and dividing an amount in a ratio." },
  { href: "/maths/rearranging-formulas", k: "Years 8 to 10", t: "Rearranging formulas", x: "Change the subject with inverse operations in reverse order, including fractions, square roots and a letter that appears twice." },
  { href: "/maths/angles-in-a-triangle", k: "Years 7 and 8", t: "Angles in a triangle", x: "The 180° angle sum, isosceles and equilateral triangles, the exterior angle theorem and angles written with algebra, with a calculator." },
  { href: "/maths/interior-angles-of-polygons", k: "Years 7 to 10", t: "Interior angles of polygons", x: "The (n − 2) × 180° angle sum, regular polygons, missing angles and finding the number of sides." },
  { href: "/maths/similar-triangles", k: "Years 8 to 10", t: "Similar triangles", x: "Matching sides, scale factors, parallel lines, hourglass shapes and shadow problems, with a calculator." },
  { href: "/maths/pythagoras-theorem", k: "Years 8 to 10", t: "Pythagoras’ theorem", x: "The formula, finding any side, word problems and practice." },
  { href: "/maths/sohcahtoa", k: "Years 9 and 10", t: "SOH CAH TOA (trigonometry)", x: "Labelling sides, choosing sin, cos or tan, finding sides and angles." },
  { href: "/maths/polynomial-long-division", k: "Year 10A", t: "Polynomial long division", x: "Divide a polynomial by x − a or 2x + 3 step by step, then use the remainder and factor theorems to factorise cubics, with a calculator." },
  { href: "/maths/exact-trig-values", k: "Years 9 to 10A", t: "Exact trig values", x: "sin, cos and tan of 30°, 45° and 60° from the two special triangles, exact side lengths and angles without a calculator, with a checker." },
  { href: "/maths/bearings", k: "Years 9 and 10", t: "Bearings", x: "Three-figure true bearings, compass bearings like S35°W, back bearings and bearings problems with trig, with a calculator." },
  { href: "/maths/sine-rule", k: "Year 10A", t: "Sine rule", x: "a ÷ sin A = b ÷ sin B for a missing side or angle in any triangle, and how to spot the ambiguous case with two answers, with a calculator." },
  { href: "/maths/cosine-rule", k: "Year 10A", t: "Cosine rule", x: "c² = a² + b² − 2ab cos C for a missing side or angle in any triangle, obtuse angles and bearings problems, with a calculator." },
  { href: "/maths/index-laws", k: "Years 8 to 10", t: "Index laws", x: "All 7 laws of indices with examples, plus fractional indices." },
  { href: "/maths/logarithms", k: "Years 10 and 10A", t: "Logarithms", x: "What a log is, log form and index form, the product, quotient and power laws, change of base and solving 2ˣ = 20, with a calculator." },
  { href: "/maths/surds", k: "Years 9 to 10A", t: "Surds", x: "Simplifying, adding, multiplying and rationalising surds." },
  { href: "/maths/quadratic-equations", k: "Years 9 to 10A", t: "Quadratic equations", x: "Factorising and the null factor law, completing the square, the quadratic formula and the discriminant, with a solver." },
  { href: "/maths/simultaneous-equations", k: "Year 10", t: "Simultaneous equations", x: "Substitution, elimination and graphing, with a solver." },
  { href: "/maths/gradient", k: "Years 8 to 10", t: "Gradient", x: "From two points, a graph or an equation, with a calculator." },
  { href: "/maths/straight-line-graphs", k: "Years 8 to 10", t: "Straight line graphs", x: "Sketching y = mx + c, the intercept method, finding the equation of a line, and horizontal and vertical lines, with a graph checker." },
  { href: "/maths/line-of-best-fit", k: "Years 10 and 10A", t: "Line of best fit", x: "Drawing it by eye through the mean point, finding the equation, predictions inside and outside the data, and the least squares line, with a calculator." },
  { href: "/maths/equation-of-a-circle", k: "Years 10 and 10A", t: "Equation of a circle", x: "Reading the centre and radius, sketching, intercepts, writing the equation from points, and completing the square, with a graph checker." },
  { href: "/maths/3d-pythagoras", k: "Year 10A", t: "3D Pythagoras", x: "Space diagonals, pyramids and cones." },
  { href: "/maths/area-of-a-trapezium", k: "Years 7 to 9", t: "Area of a trapezium", x: "A = ½(a + b)h, why it works, right and isosceles trapeziums, and finding a missing height or side, with a calculator." },
  { href: "/maths/perimeter", k: "Years 7 and 8", t: "Perimeter", x: "Rectangles, triangles, regular polygons, L-shapes with unlabelled sides, missing sides and semicircles, with a calculator." },
  { href: "/maths/area-of-a-parallelogram", k: "Years 7 and 8", t: "Area of a parallelogram", x: "A = bh with the perpendicular height, why it matches a rectangle, missing bases and heights, and the slanted side, with a calculator." },
  { href: "/maths/area-of-a-rhombus-and-kite", k: "Years 7 and 8", t: "Area of a rhombus and kite", x: "A = ½d₁d₂ from the diagonals, why it is half a rectangle, missing diagonals, and side lengths with Pythagoras, with a calculator." },
  { href: "/maths/volume-of-a-prism", k: "Years 7 to 9", t: "Volume of a prism", x: "V = A × l for rectangular, triangular, trapezoidal and L-shaped prisms, litres and missing lengths, with a calculator." },
  { href: "/maths/surface-area-of-a-prism", k: "Year 9", t: "Surface area of a prism", x: "Rectangular and triangular prisms from the net, S = 2A + Pl, open boxes and missing lengths, with a calculator." },
  { href: "/maths/volume-of-a-cylinder", k: "Years 8 to 10", t: "Volume of a cylinder", x: "V = πr²h from the radius or diameter, litres, and finding the height, with a calculator." },
  { href: "/maths/volume-of-a-cone", k: "Years 10 and 10A", t: "Volume of a cone", x: "V = ⅓πr²h from the radius, diameter or slant height, mL and litres, missing heights and cone-topped solids, with a calculator." },
  { href: "/maths/volume-of-a-pyramid", k: "Years 10 and 10A", t: "Volume of a pyramid", x: "V = ⅓Ah for square, rectangular and triangular bases, height vs slant height, missing heights and composite solids, with a calculator." },
  { href: "/maths/volume-of-a-sphere", k: "Year 10A", t: "Volume of a sphere", x: "V = ⁴⁄₃πr³ from the radius or diameter, hemispheres, mL and litres, finding the radius and tanks with domed ends, with a calculator." },
  { href: "/maths/surface-area-of-a-sphere", k: "Year 10A", t: "Surface area of a sphere", x: "A = 4πr² from the radius or diameter, open and solid hemispheres, finding the radius and capsule-shaped solids, with a calculator." },
  { href: "/maths/surface-area-of-a-cone", k: "Year 10A", t: "Surface area of a cone", x: "S = πr² + πrl, the slant height from Pythagoras, open cones, the net of a cone and finding the slant height, with a calculator." },
  { href: "/maths/surface-area-of-a-cylinder", k: "Years 9 and 10", t: "Surface area of a cylinder", x: "2πr² + 2πrh from the net, curved surface only, open cylinders and finding the height." },
  { href: "/maths/square-roots-and-cube-roots", k: "Years 7 to 9", t: "Square roots and cube roots", x: "Perfect squares and cubes, roots of negatives, decimals and fractions, and estimating a root between two whole numbers, with a checker." },
  { href: "/maths/prime-factorisation", k: "Years 7 to 9", t: "Prime factorisation", x: "Factor trees, repeated division, index notation, testing for primes and square roots." },
  { href: "/maths/hcf-and-lcm", k: "Years 7 and 8", t: "HCF and LCM", x: "Highest common factor and lowest common multiple by listing, prime factors or a Venn diagram, and word problems." },
  { href: "/maths/negative-numbers", k: "Years 7 and 8", t: "Negative numbers", x: "Adding, subtracting, multiplying and dividing negatives, why minus a negative is a plus, and powers, with an answer checker." },
  { href: "/maths/order-of-operations", k: "Years 7 to 10", t: "Order of operations (BODMAS)", x: "Brackets, powers, left to right, and negatives, with a step-by-step checker." },
  { href: "/maths/distance-between-two-points", k: "Years 9 and 10", t: "Distance between two points", x: "The distance formula, negative coordinates, exact surd answers and missing coordinates, with a calculator." },
  { href: "/maths/midpoint-formula", k: "Years 9 and 10", t: "Midpoint formula", x: "Average the coordinates to find the midpoint, work back to a missing endpoint, and find the centre of a circle." },
  { href: "/maths/scientific-notation", k: "Years 9 and 10", t: "Scientific notation", x: "Write large and small numbers as a × 10ⁿ, convert back, round to significant figures, and multiply and divide." },
  { href: "/maths/converting-units-of-length", k: "Years 7 and 8", t: "Converting units of length", x: "mm, cm, m and km, when to multiply or divide, moving the decimal point, mixed units and ordering lengths, with a converter." },
  { href: "/maths/converting-units-of-mass", k: "Years 7 and 8", t: "Converting units of mass", x: "mg, g, kg and tonnes, where every step is 1000, masses in two units like 3 kg 45 g, comparing masses and word problems, with a converter." },
  { href: "/maths/converting-units-of-volume-and-capacity", k: "Years 7 and 8", t: "Converting units of volume and capacity", x: "mm³, cm³ and m³, mL, L and kL, why 1 m³ is 1 000 000 cm³, 1 cm³ = 1 mL, and tanks and containers in litres, with a converter." },
  { href: "/maths/converting-units-of-time", k: "Years 7 to 9", t: "Converting units of time", x: "Seconds, minutes, hours, days and weeks, decimal hours to hours and minutes, and adding times like 1 h 12 min 30 s, with a converter." },
  { href: "/maths/percentage-error", k: "Years 8 and 9", t: "Percentage error", x: "Absolute, relative and percentage error, half the smallest unit, limits of accuracy and comparing accuracy, with a calculator." },
  { href: "/maths/significant-figures", k: "Years 7 to 10", t: "Significant figures", x: "Which zeros count, rounding large numbers and small decimals, carrying over a 9, sig figs vs decimal places, with a rounder." },
  { href: "/maths/rounding-decimals", k: "Years 7 and 8", t: "Rounding decimals", x: "1, 2 and 3 decimal places and the nearest whole number, carrying through 9s, money to the cent and cash to 5 cents, with a rounder." },
  { href: "/maths/density", k: "Years 8 and 9", t: "Density", x: "ρ = m ÷ V for density, mass or volume, g/cm³ to kg/m³, water displacement and floating, with a calculator." },
  { href: "/maths/speed-distance-time", k: "Years 7 and 8", t: "Speed, distance and time", x: "The formula three ways, minutes and decimal hours, km/h to m/s, average speed and distance-time graphs." },
  { href: "/maths/elapsed-time", k: "Years 7 and 8", t: "Elapsed time", x: "Counting on, 12- and 24-hour time, crossing midnight, start and finish times and decimal hours, with a calculator." },
  { href: "/maths/gst", k: "Years 7 to 9", t: "GST", x: "Add 10% GST, remove it by dividing by 1.1, find the GST in a total by dividing by 11, receipts and discounts, with a calculator." },
  { href: "/maths/simple-interest", k: "Year 9", t: "Simple interest", x: "I = Prt, time in months, finding the rate, time or principal, and loan repayments." },
  { href: "/maths/compound-interest", k: "Year 10", t: "Compound interest", x: "A = P(1 + r)^n, monthly and quarterly compounding, finding the principal and depreciation." },
];
const CALCULATORS = [
  { href: "/maths/percentages#calculator", k: "Calculator", t: "Percentage calculator", x: "Percentage of a number, percentage change, increase and decrease, with the working." },
  { href: "/maths/gst#calculator", k: "Calculator", t: "GST calculator", x: "Add GST to a price or take it out of a GST-inclusive price, with all three amounts to the cent and the working." },
  { href: "/maths/similar-triangles#calculator", k: "Calculator", t: "Similar triangles calculator", x: "Missing sides, heights from shadows, parallel-line triangles and an SSS similarity check, with the working." },
  { href: "/maths/area-of-a-circle#calculator", k: "Calculator", t: "Circle calculator", x: "Area, circumference, radius and diameter from any one of them, with the working." },
  { href: "/maths/simplifying-fractions#calculator", k: "Calculator", t: "Fraction simplifier", x: "Simplify any fraction, with the HCF and the working." },
  { href: "/maths/improper-fractions-and-mixed-numbers#calculator", k: "Converter", t: "Mixed number converter", x: "Improper fractions to mixed numbers and back, simplified, with the division or the multiply-and-add shown." },
  { href: "/maths/fractions-to-decimals#calculator", k: "Calculator", t: "Fraction to decimal converter", x: "Fractions, mixed numbers, decimals (including recurring) and percentages converted either way, with the working." },
  { href: "/maths/mean-median-mode#calculator", k: "Calculator", t: "Mean, median and mode calculator", x: "Mean, median, mode, range, quartiles and IQR from a list, with the working." },
  { href: "/maths/probability#calculator", k: "Calculator", t: "Probability calculator", x: "Probability from outcomes as a fraction, decimal and percentage, two independent events, and expected number, with the working." },
  { href: "/maths/tree-diagrams#calculator", k: "Calculator", t: "Tree diagram calculator", x: "Draws the tree for two draws from a bag, with or without replacement, or two events, and multiplies along every path." },
  { href: "/maths/permutations-and-combinations#calculator", k: "Calculator", t: "Permutations and combinations calculator", x: "n!, nPr, nCr and arrangements with repetition, with the cancelling shown and exact answers." },
  { href: "/maths/factorising#calculator", k: "Calculator", t: "Factorising calculator", x: "Factorise a quadratic, with every step shown." },
  { href: "/calculators/pythagoras", k: "Calculator", t: "Pythagoras calculator", x: "Find the hypotenuse or a missing side, with the working." },
  { href: "/calculators/trigonometry", k: "Calculator", t: "Trigonometry calculator", x: "Find a missing side or angle with SOH CAH TOA, with the working." },
  { href: "/maths/polynomial-long-division#calculator", k: "Calculator", t: "Polynomial long division calculator", x: "Divide any polynomial up to x⁶ by a linear divisor, with every cycle of the working and a remainder theorem check." },
  { href: "/maths/exact-trig-values#calculator", k: "Checker", t: "Exact trig values checker", x: "The exact value of sin, cos or tan of 0°, 30°, 45°, 60° or 90° from the special triangles, and a mark for your own answer." },
  { href: "/maths/quadratic-equations#calculator", k: "Calculator", t: "Quadratic equation solver", x: "Solve any quadratic by factorising, completing the square or the formula, and see which method suits it." },
  { href: "/calculators/quadratic-formula", k: "Calculator", t: "Quadratic formula calculator", x: "Exact answers in surd form, plus decimals, with the working." },
  { href: "/calculators/standard-deviation", k: "Calculator", t: "Standard deviation calculator", x: "Mean, population and sample standard deviation, with the working." },
  { href: "/maths/standard-deviation#calculator", k: "Calculator", t: "Standard deviation table calculator", x: "From a list or a frequency table, filling in the x − x̄ and (x − x̄)² columns for you." },
  { href: "/maths/simultaneous-equations#solver", k: "Calculator", t: "Simultaneous equations solver", x: "Two linear equations, solved by elimination, with exact fractions." },
  { href: "/maths/gradient#calculator", k: "Calculator", t: "Gradient calculator", x: "Gradient, equation of the line, midpoint and distance from two points." },
  { href: "/maths/linear-inequalities#checker", k: "Checker", t: "Linear inequality checker", x: "Solves an inequality with every step, flips the sign when it should, draws the number line and tests a value." },
  { href: "/maths/straight-line-graphs#checker", k: "Checker", t: "Straight line graph checker", x: "The graph, equation and intercepts from y = mx + c, ax + by = c, a gradient and a point, or two points." },
  { href: "/maths/line-of-best-fit#calculator", k: "Calculator", t: "Line of best fit calculator", x: "The least squares line from your data, or the equation from two points on a line you drew, with the graph, a prediction and the working." },
  { href: "/maths/equation-of-a-circle#checker", k: "Checker", t: "Circle equation checker", x: "The equation, centre, radius and graph from the centre and radius, the expanded form or a point on the circle, and whether a point is inside or outside." },
  { href: "/maths/bearings#calculator", k: "Calculator", t: "Bearings calculator", x: "Back bearings, compass to true bearings, east and north distances from a bearing, and the bearing from east and north movements, with the working." },
  { href: "/maths/sine-rule#calculator", k: "Calculator", t: "Sine rule calculator", x: "A missing side from two angles and a side, or a missing angle from two sides and an angle, including both triangles in the ambiguous case, with the working." },
  { href: "/maths/cosine-rule#calculator", k: "Calculator", t: "Cosine rule calculator", x: "The third side from two sides and the included angle, or any angle from three sides, with the working." },
  { href: "/maths/area-of-a-trapezium#calculator", k: "Calculator", t: "Area of a trapezium calculator", x: "Area, missing height, missing parallel side, or an isosceles trapezium from its sloping sides, with the working." },
  { href: "/maths/perimeter#calculator", k: "Calculator", t: "Perimeter calculator", x: "Perimeter of rectangles, triangles, regular polygons and any straight-sided shape, or a missing side, with the working." },
  { href: "/maths/area-of-a-parallelogram#calculator", k: "Calculator", t: "Area of a parallelogram calculator", x: "The area, a missing base or height, or the area from the slanted side and overhang, with the working." },
  { href: "/maths/area-of-a-rhombus-and-kite#calculator", k: "Calculator", t: "Area of a rhombus and kite calculator", x: "The area from the diagonals, a missing diagonal, or a rhombus’s side, perimeter and height, with the working." },
  { href: "/maths/volume-of-a-prism#calculator", k: "Calculator", t: "Volume of a prism calculator", x: "Rectangular, triangular or trapezoidal prisms, any cross-section, or the missing length, with capacity in litres and the working." },
  { href: "/maths/logarithms#calculator", k: "Calculator", t: "Logarithm calculator", x: "Evaluate log_b x exactly or to 4 decimal places, or find the number or the base, with the index form and the working." },
  { href: "/maths/surface-area-of-a-prism#calculator", k: "Calculator", t: "Surface area of a prism calculator", x: "Closed and open boxes, right-angled triangular prisms, any prism from A and P, or the missing height, with the working." },
  { href: "/maths/volume-of-a-cylinder#calculator", k: "Calculator", t: "Volume of a cylinder calculator", x: "Volume from the radius or diameter, or the missing height or radius, with the working." },
  { href: "/maths/volume-of-a-cone#calculator", k: "Calculator", t: "Volume of a cone calculator", x: "Volume from the radius, diameter or slant height, or the missing height or radius, with the working." },
  { href: "/maths/volume-of-a-pyramid#calculator", k: "Calculator", t: "Volume of a pyramid calculator", x: "Square, rectangular or triangular bases, the slant height, or the missing height, with capacity and the working." },
  { href: "/maths/volume-of-a-sphere#calculator", k: "Calculator", t: "Volume of a sphere calculator", x: "Volume of a sphere or hemisphere from the radius or diameter, or the radius from the volume, with the working." },
  { href: "/maths/surface-area-of-a-sphere#calculator", k: "Calculator", t: "Surface area of a sphere calculator", x: "Surface area of a sphere, an open hemisphere or a solid hemisphere, or the radius from the area, with the working." },
  { href: "/maths/surface-area-of-a-cone#calculator", k: "Calculator", t: "Surface area of a cone calculator", x: "Total or curved surface area from the radius or diameter and the slant height or height, or the slant height from the area, with the working." },
  { href: "/maths/surface-area-of-a-cylinder#calculator", k: "Calculator", t: "Surface area of a cylinder calculator", x: "Total, curved or open-top surface area, or the missing height, with the working." },
  { href: "/maths/square-roots-and-cube-roots#checker", k: "Checker", t: "Square root and cube root checker", x: "Is it a perfect square or cube? The exact root, or the two whole numbers it lies between, with the working." },
  { href: "/maths/prime-factorisation#calculator", k: "Calculator", t: "Prime factorisation calculator", x: "Any whole number as a product of primes in index notation, with each division shown." },
  { href: "/maths/hcf-and-lcm#calculator", k: "Calculator", t: "HCF and LCM calculator", x: "The HCF and LCM of two or three numbers, built from their prime factors, with a check." },
  { href: "/maths/negative-numbers#calculator", k: "Checker", t: "Negative numbers checker", x: "Add, subtract, multiply or divide two numbers, mark your own answer, and see the sign rule step by step." },
  { href: "/maths/order-of-operations#checker", k: "Checker", t: "Order of operations checker", x: "Type any calculation and see it worked out one BODMAS step at a time." },
  { href: "/maths/distance-between-two-points#calculator", k: "Calculator", t: "Distance between two points calculator", x: "Exact and rounded distance between any two points, with the working and a sketch." },
  { href: "/maths/midpoint-formula#calculator", k: "Calculator", t: "Midpoint calculator", x: "The midpoint of two points or a missing endpoint, with the working and a sketch." },
  { href: "/maths/scientific-notation#calculator", k: "Converter", t: "Scientific notation converter", x: "Ordinary numbers to scientific notation and back, with significant figures and the working." },
  { href: "/maths/converting-units-of-length#calculator", k: "Converter", t: "Length unit converter", x: "Convert between mm, cm, m and km one step at a time, with each multiply or divide shown." },
  { href: "/maths/converting-units-of-mass#calculator", k: "Converter", t: "Mass unit converter", x: "Convert between mg, g, kg and t one step of 1000 at a time, and see the answer in two units." },
  { href: "/maths/converting-units-of-volume-and-capacity#calculator", k: "Converter", t: "Volume and capacity converter", x: "Convert between mm³, cm³, m³, mL, L and kL, with each link and the 1 cm³ = 1 mL bridge shown." },
  { href: "/maths/converting-units-of-time#calculator", k: "Converter", t: "Time converter", x: "Convert between seconds, minutes, hours, days and weeks, with each step of 60, 24 or 7 and the answer in mixed units." },
  { href: "/maths/percentage-error#calculator", k: "Calculator", t: "Percentage error calculator", x: "Percentage error from measured and actual values, or from a scale reading, with the limits of accuracy and the working." },
  { href: "/maths/significant-figures#calculator", k: "Rounder", t: "Significant figures rounder", x: "Round any number to significant figures, or count them, with the deciding digit marked and every step shown." },
  { href: "/maths/rounding-decimals#calculator", k: "Rounder", t: "Decimal places rounder", x: "Round to any number of decimal places, or a cash total to the nearest 5 cents, with the deciding digit marked and each step shown." },
  { href: "/maths/rearranging-formulas#checker", k: "Checker", t: "Rearranging formulas checker", x: "Make any letter the subject of common formulas, check your own answer by substitution, then see the steps." },
  { href: "/maths/angles-in-a-triangle#calculator", k: "Calculator", t: "Triangle angles calculator", x: "The third angle, isosceles base and apex angles, or an exterior angle, with the triangle drawn to shape and every step shown." },
  { href: "/maths/interior-angles-of-polygons#calculator", k: "Calculator", t: "Interior angles calculator", x: "Angle sum, each angle of a regular polygon, a missing angle or the number of sides, with a sketch and the working." },
  { href: "/maths/ratios#calculator", k: "Calculator", t: "Ratio calculator", x: "Simplify a ratio, divide an amount in a ratio or find the other shares from one share, with a bar model and the working." },
  { href: "/maths/density#calculator", k: "Calculator", t: "Density calculator", x: "Find the density, mass or volume from the other two in mixed units, with the conversions and the working." },
  { href: "/maths/speed-distance-time#calculator", k: "Calculator", t: "Speed, distance and time calculator", x: "Find the speed, distance or time from the other two in mixed units, with the conversions shown." },
  { href: "/maths/elapsed-time#calculator", k: "Calculator", t: "Elapsed time calculator", x: "The time between two times, or a start or finish time from a duration, in 12- or 24-hour time, with every jump shown." },
  { href: "/maths/simple-interest#calculator", k: "Calculator", t: "Simple interest calculator", x: "Find the interest, principal, rate or time from the other three, with the working." },
  { href: "/maths/compound-interest#calculator", k: "Calculator", t: "Compound interest calculator", x: "Final amount and interest for any compounding period, with a year-by-year table." },
];

const Cards = ({ items }) => (
  <div className="pg-cards">
    {items.map((i) => (
      <Link key={i.href} href={i.href} className="pg-card">
        <span className="pg-card__k">{i.k}</span>
        <span className="pg-card__t">{i.t}</span>
        <span className="pg-card__x">{i.x}</span>
      </Link>
    ))}
  </div>
);

export default function Page() {
  return (
    <GuideShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      crumbs={[{ name: "Maths explained", path: PATH }]}
      eyebrow="Maths explained · Years 7 to 10"
      h1="Maths explained, with calculators that show the working"
      lead="The topics students look up most, explained in plain English with worked examples and practice questions. Each one links to free worksheets and tests for your year level."
      ctaTitle="Stuck on a homework question?"
      ctaText="Snap it. Tuterly shows a detailed worked solution, then gives fresh questions on the same skill until you can do it on your own."
      placement="maths_hub"
      pageType="CollectionPage"
      moreTitle="More maths help, Years 7 to 10"
      showGuides={false}
      links={[{ href: "/worksheets", label: "Free worksheets for every Year 7 to 10 topic" }, { href: "/formula-sheets", label: "Formula sheets" }]}
      finalTitle="Explanations here. Practice in the app."
      finalText="Tuterly saves the questions you get wrong, shows every step, and gives fresh questions on the same skill until it’s mastered. Australian Curriculum, Years 7 to 10."
    >
      <section className="tb-section" aria-labelledby="h-topics">
        <div className="tb-wrap">
          <h2 id="h-topics" className="tb-h2 pg-h2">Topics explained</h2>
          <Cards items={TOPICS} />
          <h2 className="tb-h2 pg-h2" style={{ marginTop: 32 }}>Calculators with working out</h2>
          <Cards items={CALCULATORS} />
        </div>
      </section>
    </GuideShell>
  );
}
