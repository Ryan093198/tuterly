// FAQ content for each worksheet landing page. Pure content - the
// page template at /app/worksheets/[slug]/page.js renders these as
// collapsible <details> below the main content AND emits a matching
// FAQPage JSON-LD block so Google can pick the answers up as rich
// snippets in SERPs.
//
// Rules of thumb when adding new entries:
//   - Real, parent-or-student-helpful answers, not boilerplate
//   - 2-3 sentence answers; over ~300 chars Google ignores anyway
//   - Each page's set must be unique - Google penalises duplicate
//     FAQ content across URLs

export const WORKSHEET_FAQS = {
  // ============================== Year 7 ==============================

  "year-7-algebra": [
    {
      q: "What does Year 7 algebra cover in the Australian Curriculum?",
      a: "Year 7 introduces variables, algebraic expressions, and simple linear equations. Students learn to substitute values into formulas, apply the distributive law, and translate worded problems into algebraic expressions. It's the foundational year before linear equations get harder in Year 8.",
    },
    {
      q: "What's the most common mistake students make with Year 7 algebra?",
      a: "Treating variables like labels instead of numbers. When students see 3x + 2 = 14, they often guess instead of working backwards. The fix is lots of practice substituting values and verifying solutions - which is exactly what these worksheets drill.",
    },
    {
      q: "How long should a Year 7 student spend on algebra each week?",
      a: "About 30-45 minutes of focused practice per week is enough to keep algebra fluent through the year. Two 15-minute worksheet sessions twice a week works better than one long session.",
    },
    {
      q: "Do these worksheets follow the Australian Curriculum?",
      a: "Yes - every question is written to the Year 7 number and algebra content of the Australian Curriculum (Version 9), which every state teaches in some form. Victoria, NSW and WA use their own versions, but the maths at this level is the same.",
    },
  ],

  "year-7-linear-equations": [
    {
      q: "What kind of linear equations does Year 7 cover?",
      a: "Year 7 focuses on one-variable equations with natural number solutions - so things like 2x + 5 = 17 and 3(x + 4) = 21, but not yet equations with negative or fractional solutions. The aim is fluency with the 'do the same to both sides' move.",
    },
    {
      q: "What order should students solve linear equations in?",
      a: "Undo the operations in reverse PEMDAS order: cancel addition or subtraction first, then multiplication or division. For an equation like 2x + 5 = 17, subtract 5 from both sides first, then divide by 2.",
    },
    {
      q: "Why do students get linear equations wrong even when they understand the steps?",
      a: "Usually it's signs and operations on negatives - especially when subtracting on both sides. The other common slip is forgetting to expand brackets before collecting like terms. These worksheets mix both formats so students can't just apply one pattern.",
    },
    {
      q: "Do students need to know how to graph linear equations in Year 7?",
      a: "Year 7 introduces patterns on the Cartesian plane and tables of values, but full y = mx + c graphing properly arrives in Year 8. For now, plotting points from a rule is the main graphing skill.",
    },
  ],

  "year-7-fractions-decimals": [
    {
      q: "Why do Year 7 students still struggle with fractions?",
      a: "Most students come into Year 7 strong on adding and subtracting fractions but weak on multiplication and division. The 'keep, change, flip' rule for division feels arbitrary unless they've seen why it works - so worked solutions matter more here than in other topics.",
    },
    {
      q: "Is it OK to use a calculator for Year 7 fraction problems?",
      a: "Not for the calculations themselves - the curriculum expects students to multiply and divide fractions and decimals fluently without a calculator at this level. A calculator is OK for checking, not for solving.",
    },
    {
      q: "How are fractions and decimals connected in Year 7?",
      a: "Year 7 students are expected to convert between fractions, decimals, and percentages and to move fluently between the three representations. The same question might be set as 0.6, 3/5, or 60% and students need to spot the equivalence.",
    },
    {
      q: "What comes after fractions and decimals in Year 7?",
      a: "Percentages and ratios build directly on this work. Once students are fluent with fractions and decimals, the percentages and ratios topics feel routine rather than tricky.",
    },
  ],

  "year-7-best-buys": [
    {
      q: "How do you work out the best buy?",
      a: "Find the unit price of each option: divide the price by the amount, using the same unit for both, such as cost per 100 g or per litre. The lowest unit price is the best buy. A 500 g box for $4.20 is 84c per 100 g and a 750 g box for $5.85 is 78c per 100 g, so the 750 g box is better value.",
    },
    {
      q: "What is a unit price?",
      a: "The unit price is the cost of one unit of something, like one kilogram, 100 grams, one litre or one item. Australian supermarkets show it on the shelf label, for example $1.55 per litre. Working it out by hand is the main skill in Year 7 best-buy questions.",
    },
    {
      q: "Is the bigger size always the better buy?",
      a: "No. Bigger packs are often cheaper per unit, but not always, so check the unit price each time. Even when the bigger size is cheaper per unit, it's only good value if you'll use it all before it goes off. Questions sometimes ask students to comment on this.",
    },
  ],
  "year-7-percentages": [
    {
      q: "What's the easiest way to find a percentage of a quantity?",
      a: "Convert the percentage to a decimal (10% = 0.1, 25% = 0.25), then multiply. For 15% of 80: 0.15 x 80 = 12. This works without a calculator once the decimal-equivalents become automatic.",
    },
    {
      q: "What kinds of percentage problems does Year 7 cover?",
      a: "Year 7 covers finding a percentage of a quantity (15% of 80) and expressing one quantity as a percentage of another (15 is what percent of 60?). Percentage increase, decrease, and error are Year 8 topics.",
    },
    {
      q: "Do students need to know percent conversions by heart?",
      a: "The common ones, yes - 10%, 20%, 25%, 50%, 75% all come up so often that students should know them as decimals and fractions without thinking. The rest can be derived from those.",
    },
    {
      q: "How are percentage word problems different from the calculations?",
      a: "Word problems hide the operation. 'The shirt was $80, now $60' means students have to recognise that the discount is $20, which is 25% of $80. The translation step is where most marks are lost.",
    },
  ],

  "year-7-integers": [
    {
      q: "Why are negative numbers so tricky in Year 7?",
      a: "Students have spent six years working with only positive numbers, so the sign rules feel arbitrary - especially 'subtract a negative becomes plus'. The fix is repetition until the rules become automatic rather than something students try to reason through each time.",
    },
    {
      q: "What's the difference between -3 - 5 and -3 - (-5)?",
      a: "-3 - 5 means starting at -3 and going down 5, landing at -8. -3 - (-5) means starting at -3 and subtracting a negative, which is the same as adding 5, landing at +2. The double-negative is where most students slip.",
    },
    {
      q: "Do students need to know integer multiplication in Year 7?",
      a: "Year 7 focuses on addition and subtraction of integers. Multiplication and division of integers are formally introduced in Year 8, though many teachers preview them once addition and subtraction are solid.",
    },
    {
      q: "What's a quick check students can use on integer answers?",
      a: "If the question involves more negatives than positives in the calculation, the answer should usually be negative - and vice versa. A quick sign-check catches about half of all integer errors before they leave the page.",
    },
  ],

  "year-7-ratios": [
    {
      q: "How are ratios different from fractions?",
      a: "A fraction compares a part to a whole (3/5 of the pizza). A ratio compares two parts to each other (3:5 of red to blue marbles). The arithmetic is the same but the way you read the answer differs.",
    },
    {
      q: "How do students divide a quantity in a given ratio?",
      a: "Add the parts of the ratio to get the total number of shares, then divide the quantity by that total to find one share. For $80 split 3:5, total = 8 shares, one share = $10, so the split is $30 and $50.",
    },
    {
      q: "Why do students get ratio problems wrong?",
      a: "Usually they treat the ratio as a fraction and divide by the second number instead of the total. The other common mistake is leaving the answer in shares ($30 and $50 written as 3 and 5).",
    },
    {
      q: "What real-world contexts use ratios in Year 7?",
      a: "Recipes (mix the cordial 1:4 with water), map scales, currency exchange, and sharing money or items between people are the most common contexts. These worksheets use varied contexts so students can't memorise one type.",
    },
  ],

  "year-7-geometry": [
    {
      q: "What does Year 7 geometry cover?",
      a: "Mostly classification and properties: triangles by sides and angles, quadrilaterals by their properties, and other polygons. Plus transformations (translation, reflection, rotation) on the Cartesian plane.",
    },
    {
      q: "Do Year 7 students need to memorise shape names?",
      a: "Yes - all the basic polygons up to about 10 sides, plus the special quadrilaterals (square, rectangle, rhombus, parallelogram, trapezium, kite). Tests often present unlabelled shapes and ask students to identify which conditions apply.",
    },
    {
      q: "What's the difference between a rhombus and a parallelogram?",
      a: "A rhombus is a parallelogram where all four sides are equal length. So every rhombus is a parallelogram, but not every parallelogram is a rhombus. This 'special case' pattern is the trickiest part of Year 7 geometry.",
    },
    {
      q: "How is Year 7 geometry connected to later years?",
      a: "Year 7 builds the vocabulary. Year 8 introduces congruence and similarity (when two shapes match exactly or in ratio), Year 9 brings trigonometry, and Year 10 covers proofs. The vocabulary established here carries all the way through.",
    },
  ],

  "year-7-angles": [
    {
      q: "What angle relationships does Year 7 cover?",
      a: "Year 7 introduces corresponding, alternate, co-interior, and vertically opposite angles - all the relationships that arise when parallel lines are crossed by a transversal. Plus complementary (add to 90) and supplementary (add to 180) angles.",
    },
    {
      q: "What's the easiest way to spot alternate angles?",
      a: "Alternate angles form a Z-shape (or backwards Z) across two parallel lines and a transversal. Co-interior angles form a C-shape (or backwards C). Drawing the letter on top of the figure helps students identify which pair the question is asking about.",
    },
    {
      q: "Why is the triangle angle sum 180 degrees?",
      a: "It's a consequence of parallel-line angle relationships - if you draw a line parallel to one side of a triangle through the opposite vertex, the angles at that vertex form a straight line, which sums to 180. This proof is part of Year 7.",
    },
    {
      q: "Are there other polygons whose angle sums students need to know?",
      a: "Quadrilateral (360), pentagon (540), hexagon (720) - all derived from the triangle sum by splitting the polygon into triangles. The general rule (n - 2) x 180 isn't formally required at Year 7 but many teachers introduce it.",
    },
  ],

  "year-7-area-perimeter": [
    {
      q: "What area and perimeter formulas does Year 7 require?",
      a: "Rectangles (length x width), squares (side squared), triangles (half x base x height), and parallelograms (base x height). Year 8 builds on this with composite shapes and circles.",
    },
    {
      q: "Why is the triangle area formula a half?",
      a: "Because a triangle is exactly half a parallelogram with the same base and height - you can prove this by cutting a parallelogram diagonally. Most Year 7 students remember the formula but not why; the worksheets occasionally test the reasoning.",
    },
    {
      q: "How do students handle parallelograms when the height isn't given?",
      a: "The height must be perpendicular to the base, not the slanted side. This catches a lot of students who multiply the two visible side lengths instead of base x perpendicular height.",
    },
    {
      q: "What units do answers need to be in?",
      a: "Always include units. Area answers use squared units (cm^2, m^2). Perimeter uses linear units (cm, m). Marks are routinely deducted for missing or wrong units even when the number is correct.",
    },
  ],

  "year-7-volume": [
    {
      q: "What does Year 7 volume cover?",
      a: "The volume of right prisms - mostly rectangular and triangular prisms - using the formula 'area of cross-section x length'. Year 8 extends this to capacity in litres and Year 9 brings in cylinders.",
    },
    {
      q: "What does 'right prism' mean exactly?",
      a: "A right prism has its top and bottom faces parallel and the sides perpendicular to them. The cross-section (shape of the top and bottom) stays the same all the way through. Examples: rectangular boxes, triangular toblerone bars.",
    },
    {
      q: "How do students approach a tricky volume word problem?",
      a: "Identify the cross-section first, calculate its area, then multiply by the length perpendicular to that cross-section. For a swimming pool, the cross-section is usually the side view (a rectangle or trapezium).",
    },
    {
      q: "What units does Year 7 volume use?",
      a: "Cubic units - cm^3 or m^3. Capacity (mL, L) arrives in Year 8 with the relationship 1 mL = 1 cm^3. For Year 7, sticking to cubic units is enough.",
    },
  ],

  "year-7-circles": [
    {
      q: "Why is pi about 3.14?",
      a: "Pi is the ratio of any circle's circumference to its diameter - it's the same number no matter how big or small the circle is. The actual value never terminates or repeats, so 3.14 (or 22/7) is a working approximation.",
    },
    {
      q: "What circle formulas does Year 7 use?",
      a: "Year 7 covers the circumference (C = pi x diameter or 2 x pi x radius). Area of a circle is mostly a Year 8 topic and isn't required at Year 7 level.",
    },
    {
      q: "How do students decide whether to use diameter or radius?",
      a: "Whichever the question gives. If only the radius is given, double it for the diameter. C = pi x d and C = 2 x pi x r are the same formula written two ways.",
    },
    {
      q: "Why might my child's answer not match the textbook exactly?",
      a: "Because of how pi is rounded. If the textbook uses pi = 3.14 and your child used 3.14159, answers will differ slightly. Most school assessments accept either as long as the working is shown.",
    },
  ],

  "year-7-statistics": [
    {
      q: "What's the difference between mean, median, and mode?",
      a: "Mean is the average (add up all values, divide by the count). Median is the middle value when the data is sorted. Mode is the most common value. Range is the difference between the largest and smallest.",
    },
    {
      q: "When does median matter more than mean?",
      a: "When the dataset has outliers - one very large or small value pulls the mean but not the median. For house prices or incomes, median is the more honest 'typical' value.",
    },
    {
      q: "What if there's no mode?",
      a: "If every value appears exactly once, the dataset has no mode. If two values tie for most frequent, the dataset is bimodal. Some questions specifically test these edge cases.",
    },
    {
      q: "Do students need to draw graphs at Year 7 statistics?",
      a: "Yes - dot plots and stem-and-leaf plots are introduced at Year 7, along with describing and comparing distributions. Boxplots and scatterplots arrive in Year 10.",
    },
  ],

  "year-7-probability": [
    {
      q: "What kind of probability questions does Year 7 cover?",
      a: "Single-stage experiments - one coin flip, one die roll, one spinner, one card drawn from a pack. Two-stage experiments (which need tree diagrams or two-way tables) arrive in Year 8.",
    },
    {
      q: "How should probabilities be written?",
      a: "Year 7 accepts fractions, decimals, or percentages, but the cleanest format is usually a fraction in simplest form. For 'pick a heart from a deck', 13/52 = 1/4 is the preferred form.",
    },
    {
      q: "What does 'complementary event' mean?",
      a: "The probability that an event doesn't happen. If P(rain) = 0.3, then P(no rain) = 0.7. Complementary probabilities always add to 1.",
    },
    {
      q: "What's the difference between theoretical and experimental probability?",
      a: "Theoretical probability is what the maths says should happen (P(heads) = 1/2). Experimental probability is what actually happened in a real trial (heads came up 47 times in 100 flips = 0.47). They get closer together as the number of trials increases.",
    },
  ],

  // ============================== Year 8 ==============================

  "year-8-algebra": [
    {
      q: "What does Year 8 algebra cover that Year 7 didn't?",
      a: "Year 8 introduces expanding brackets using the distributive law, factorising by taking out a common factor, and rearranging expressions across both sides of an equation. Year 7 stayed mostly with writing and substituting; Year 8 is where students start manipulating.",
    },
    {
      q: "How do students factorise an algebraic expression?",
      a: "Find the largest common factor between the terms and pull it out. For 6x + 12, the common factor is 6, leaving 6(x + 2). For 4x^2 + 8x, the common factor is 4x, leaving 4x(x + 2).",
    },
    {
      q: "What's the trickiest part of Year 8 algebra?",
      a: "Keeping track of signs when expanding brackets that have negatives in front. -(x + 3) expands to -x - 3, not -x + 3. This is the single most common mistake on Year 8 tests.",
    },
    {
      q: "How does Year 8 algebra prepare students for Year 9?",
      a: "Year 9 introduces binomial expansion ((x + 2)(x + 3)) and factorising quadratics. Both build directly on the single-bracket distribution and common-factor work that Year 8 cements.",
    },
  ],

  "year-8-inequalities": [
    {
      q: "When do you flip the inequality sign?",
      a: "Only when you multiply or divide both sides by a negative number. For example, -2x ≥ 6 becomes x ≤ -3 after dividing by -2. Adding or subtracting, even a negative number, never flips the sign, and neither does dividing by a positive number when the answer is negative, so 2x > -6 gives x > -3.",
    },
    {
      q: "What is the difference between an open and a closed circle on a number line?",
      a: "A closed (filled-in) circle means the number is included, so it is used for ≤ and ≥. An open circle means the number is not included, so it is used for < and >. x ≤ 4 has a closed circle at 4 with the arrow pointing left; x > -2 has an open circle at -2 with the arrow pointing right.",
    },
    {
      q: "How do you check the answer to an inequality?",
      a: "Pick a number inside your solution and one outside it, and substitute both into the original inequality. The inside number should make it true and the outside number false. For 9 - 2x ≥ 15 with answer x ≤ -3, x = -4 gives 17 ≥ 15 (true) and x = 0 gives 9 ≥ 15 (false), so the answer is right.",
    },
  ],

  "year-8-linear-equations": [
    {
      q: "What's new in Year 8 linear equations?",
      a: "Graphing on the Cartesian plane (y = mx + c form), reading gradient and y-intercept from a graph, and solving one-variable inequalities. Year 7 stayed algebraic; Year 8 brings the visual side in.",
    },
    {
      q: "What does the gradient of a line mean?",
      a: "How steep the line is - specifically, how much y changes for each unit of x. A gradient of 3 means y goes up 3 for every step right. A negative gradient means the line slopes down.",
    },
    {
      q: "What's the rule for solving inequalities?",
      a: "Same as equations, except: if you multiply or divide both sides by a negative number, flip the inequality sign. Forgetting to flip is the single most common Year 8 inequality mistake.",
    },
    {
      q: "How do students sketch y = mx + c quickly?",
      a: "Start at the y-intercept (the 'c' value), then use the gradient (the 'm' value) to find a second point - rise over run. Connect them with a straight line.",
    },
  ],

  "year-8-pythagoras": [
    {
      q: "What is Pythagoras' theorem in plain English?",
      a: "In a right-angled triangle, the square of the longest side (the hypotenuse) equals the sum of the squares of the other two sides. Written as a^2 + b^2 = c^2 where c is the hypotenuse.",
    },
    {
      q: "How do students find a shorter side, not the hypotenuse?",
      a: "Rearrange the formula: if c^2 = a^2 + b^2, then a^2 = c^2 - b^2. The shorter side equals the square root of the difference of squares, not the sum.",
    },
    {
      q: "When does Pythagoras work?",
      a: "Only in right-angled triangles. If the triangle has no 90-degree angle, Pythagoras doesn't apply - you'd need trigonometry or the cosine rule (Year 9-10 topics).",
    },
    {
      q: "What real-world problems use Pythagoras?",
      a: "Ladder problems (how tall a wall can a ladder reach), TV screen sizes (diagonal measurement), ramp gradients, and the distance between two points on a map. Year 8 introduces these contexts so the abstract formula has somewhere to land.",
    },
  ],

  "year-8-circles": [
    {
      q: "What's the difference between circumference and area of a circle?",
      a: "Circumference is the distance around the circle (the perimeter). Area is the space inside. Different formulas: C = pi x d for circumference, A = pi x r^2 for area.",
    },
    {
      q: "Why is the area formula pi r squared?",
      a: "If you imagine slicing a circle into thin wedges and rearranging them, they approximate a rectangle with height equal to the radius and width equal to half the circumference. So area = r x (1/2 x 2 x pi x r) = pi x r^2.",
    },
    {
      q: "What does Year 8 do with composite shapes?",
      a: "Year 8 introduces composite shapes like semicircles, quadrants, and annulus (a ring shape). Students learn to add and subtract circle parts from rectangles or each other - a key skill for SAC questions.",
    },
    {
      q: "Are exact (in terms of pi) answers acceptable?",
      a: "Yes - many Year 8 questions specifically ask for an exact answer in terms of pi (e.g., 16 pi cm^2). Decimal answers are also accepted, usually to 1 or 2 decimal places.",
    },
  ],

  "year-8-area-perimeter": [
    {
      q: "What changes about area and perimeter in Year 8?",
      a: "The shapes get harder - composite L-shapes, T-shapes, irregular polygons, shapes with cut-outs. The Year 7 formulas still apply but students have to split or subtract shapes themselves.",
    },
    {
      q: "What's the cleanest strategy for a composite shape?",
      a: "Split it into rectangles and triangles where each piece has all dimensions visible. Calculate each piece's area, then add. For shapes with cut-outs, do the whole rectangle minus the cut-out.",
    },
    {
      q: "What do students often miss on composite perimeter problems?",
      a: "Some side lengths aren't directly labelled - students have to work them out from the other dimensions. Missing one of these is the most common Year 8 perimeter error.",
    },
    {
      q: "What units do answers go in?",
      a: "Same as Year 7: perimeter in linear units (cm, m), area in squared units (cm^2, m^2). Capacity (mL, L) is for volume only.",
    },
  ],

  "year-8-converting-units-of-area-volume": [
    {
      q: "How many cm² are in 1 m²?",
      a: "10 000. A square 1 m by 1 m is also 100 cm by 100 cm, so its area is 100 × 100 = 10 000 cm². To change m² to cm², multiply by 10 000; to change cm² to m², divide by 10 000.",
    },
    {
      q: "How many cm³ are in 1 m³?",
      a: "1 000 000. A cube 1 m on each side is 100 cm on each side, so its volume is 100 × 100 × 100 = 1 000 000 cm³. That is why the factor for volume is the length factor cubed.",
    },
    {
      q: "How do you convert cm³ to litres?",
      a: "1 cm³ holds exactly 1 mL, so 1000 cm³ is 1 L. Divide a volume in cm³ by 1000 to get litres: a fish tank of 72 000 cm³ holds 72 L. For bigger containers, 1 m³ holds 1000 L, which is also called 1 kilolitre (kL).",
    },
    {
      q: "What is a hectare?",
      a: "A hectare is the area of a square 100 m by 100 m, so 1 ha = 10 000 m². It is used for farms, parks and building blocks. There are 100 hectares in 1 km².",
    },
  ],
  "year-8-volume": [
    {
      q: "What's new about Year 8 volume compared to Year 7?",
      a: "Year 8 adds capacity (mL, L, kL conversions), trapezoidal and other non-rectangular cross-sections, and working back from a known volume to find a missing dimension. Cylinders arrive in Year 9.",
    },
    {
      q: "How do students convert between volume and capacity?",
      a: "1 cm^3 = 1 mL exactly. So a 500 mL water bottle holds 500 cm^3 of water. The conversion is the same whether the container is rectangular, triangular, or any other prism shape.",
    },
    {
      q: "How does capacity relate to litres?",
      a: "1000 mL = 1 L, and 1 L = 1000 cm^3 (or 1000 cubic centimetres). So a fish tank with internal dimensions 50 cm x 30 cm x 40 cm has a volume of 60,000 cm^3 = 60 L.",
    },
    {
      q: "Why does Year 8 work back from volume to find missing dimensions?",
      a: "Real-world problems often state the volume needed (a 20 L planter box) and one or two dimensions, then ask for the third. The reverse calculation - divide volume by the other dimensions - is what shows up on tests.",
    },
  ],

  "year-8-percentages": [
    {
      q: "What's a percentage increase or decrease?",
      a: "An increase or decrease expressed as a percentage of the original. A $50 item raised to $60 is a $10 increase, which is 10/50 = 20% of the original. The formula is (change / original) x 100.",
    },
    {
      q: "How do students do a reverse percentage problem?",
      a: "If $60 is the new price after a 20% increase, divide by 1.2 to get back to the original ($50). For a 20% decrease, divide by 0.8. The 'multiplier' approach saves a lot of working.",
    },
    {
      q: "What's percentage error?",
      a: "How far off a measurement or estimate is from the true value, as a percentage. Formula: (|measured - actual| / actual) x 100. Year 8 introduces this for measurement contexts.",
    },
    {
      q: "Is GST a Year 8 topic?",
      a: "Yes - Year 8 uses 10% GST in financial contexts. Students learn both directions: adding GST (multiply by 1.1) and extracting GST from a total (divide by 1.1).",
    },
  ],

  "year-8-rates": [
    {
      q: "What's a rate in maths?",
      a: "A comparison of two quantities with different units. Speed is a rate (km per hour), so is unit price ($ per kg), density (kg per m^3), and pay (dollars per hour).",
    },
    {
      q: "How do students convert between rate units?",
      a: "Convert each unit separately. To go from km/h to m/s: km to m is x 1000, h to s is /3600, so the rate gets multiplied by 1000/3600 = 5/18. So 36 km/h = 36 x 5/18 = 10 m/s.",
    },
    {
      q: "What's the difference between a ratio and a rate?",
      a: "A ratio compares two quantities with the same units (3 boys to 5 girls). A rate compares two quantities with different units (50 km in 2 hours). The arithmetic looks similar but the interpretation differs.",
    },
    {
      q: "What real-world problems use rates in Year 8?",
      a: "Speed, density, currency exchange, fuel consumption, water flow, and unit pricing for shopping comparisons. These worksheets pull from a mix so students get fluent across contexts.",
    },
  ],

  "year-8-exponents": [
    {
      q: "What are the four index laws?",
      a: "(1) a^m x a^n = a^(m+n) when multiplying. (2) a^m / a^n = a^(m-n) when dividing. (3) (a^m)^n = a^(m x n) for power of a power. (4) a^0 = 1 for any non-zero base.",
    },
    {
      q: "Why does anything to the power of zero equal one?",
      a: "Because of the division law: a^n / a^n = a^(n-n) = a^0. But anything divided by itself is also 1. So a^0 = 1. This is the cleanest justification for an otherwise mysterious rule.",
    },
    {
      q: "What gets students confused about index laws?",
      a: "Adding exponents when they should be multiplying. (a^3)^2 is a^6, not a^5 - the rule is multiplication of exponents for a power of a power, not addition. Worksheets that mix all four laws are the only way to make this stick.",
    },
    {
      q: "Are negative exponents Year 8?",
      a: "Year 8 stays with integer and zero exponents. Negative exponents (a^-1 = 1/a) are formally Year 9, though many teachers preview them once the four basic laws are solid.",
    },
  ],

  "year-8-congruence-similarity": [
    {
      q: "What's the difference between congruent and similar?",
      a: "Congruent shapes are exactly the same - same side lengths and angles. Similar shapes have the same angles but their sides are in proportion - one is a scaled version of the other. Photos enlarged on a printer are similar, not congruent.",
    },
    {
      q: "What are the four triangle congruence conditions?",
      a: "SSS (three equal sides), SAS (two sides and the angle between them), AAS (two angles and a non-included side), and RHS (right angle, hypotenuse, side). Any one of these is enough to prove congruence.",
    },
    {
      q: "Why doesn't SSA prove congruence?",
      a: "Because two triangles can share two sides and a non-included angle yet have different shapes. This is the 'ambiguous case'. RHS works because the right angle removes the ambiguity.",
    },
    {
      q: "How is similarity used in Year 8?",
      a: "Mostly to find missing lengths. If two triangles are similar with a ratio of 2:3, every pair of corresponding sides has the same ratio. This sets up trigonometry in Year 9.",
    },
  ],

  "year-8-statistics": [
    {
      q: "What's the difference between a population and a sample?",
      a: "A population is the whole group you want information about - every Year 8 student in Australia, say. A sample is a smaller subset of that population, chosen because surveying everyone is impractical.",
    },
    {
      q: "What's a random sample?",
      a: "A sample where every member of the population has an equal chance of being chosen. Random samples are less biased than non-random samples like a 'sample of the first 10 people through the door'.",
    },
    {
      q: "What's biased data?",
      a: "Data collected in a way that systematically favours certain outcomes. Surveying only swimming-club members about how often Australian kids swim is biased, because swimmers are over-represented.",
    },
    {
      q: "Why is sampling a Year 8 topic?",
      a: "Real statistical work always involves samples - censuses are rare and expensive. Year 8 introduces sample design and bias detection so students can critique data they see in the media.",
    },
  ],

  "year-8-probability": [
    {
      q: "What's a tree diagram used for?",
      a: "Mapping out all possible outcomes of a multi-stage event. Each branch is one possible outcome at one stage. Year 8 introduces two-stage tree diagrams - three coin flips, picking two marbles, etc.",
    },
    {
      q: "What's the difference between 'with' and 'without' replacement?",
      a: "With replacement: the first item is put back before the second is drawn, so each draw has the same probability. Without replacement: the first item stays out, so the second draw's probability changes. This catches a lot of students out.",
    },
    {
      q: "When do students use a two-way table vs a tree diagram?",
      a: "Two-way tables work well when you already have category totals. Tree diagrams are better when probabilities differ at each stage. Venn diagrams suit problems involving 'and / or' overlap between events.",
    },
    {
      q: "What's a complementary event in Year 8?",
      a: "The opposite of an event - if A is 'roll a 6', then 'not A' is 'roll 1, 2, 3, 4, or 5'. P(A) + P(not A) = 1 always. This is one of the most-used probability shortcuts in Year 8 problems.",
    },
  ],

  "year-8-time-zones": [
    {
      q: "Why is time a Year 8 maths topic?",
      a: "Because time arithmetic isn't base-10. Adding 30 minutes to 7:45 isn't the same as adding 0.30 to 7.45. Year 8 formalises the conversions and applies them to durations and time-zone calculations.",
    },
    {
      q: "How do students convert between 12-hour and 24-hour time?",
      a: "For PM times in 24-hour format, add 12 to the hour: 3:30 PM = 15:30. For AM times, the hour stays the same: 9:15 AM = 09:15. Midnight is 00:00, noon is 12:00.",
    },
    {
      q: "How do time zones work?",
      a: "Each zone is offset from UTC (Coordinated Universal Time) by a whole or half number of hours. Sydney and Melbourne are UTC+10 (or +11 in daylight saving), and Perth is UTC+8. New York is UTC-5. The difference between zones tells you the time gap.",
    },
    {
      q: "What's the difference between AEST and AEDT?",
      a: "AEST is Australian Eastern Standard Time (UTC+10), used in winter. AEDT is Australian Eastern Daylight Time (UTC+11), used in summer. Daylight saving starts on the first Sunday in October and ends on the first Sunday in April.",
    },
  ],

  // ============================== Year 9 ==============================

  "year-9-quadratics": [
    {
      q: "What's a quadratic function?",
      a: "A function where the highest power of x is 2 - so y = x^2, y = x^2 + 3x, y = 2x^2 - 5x + 1. Their graphs are always parabolas (U-shaped or upside-down U).",
    },
    {
      q: "What's the null factor law?",
      a: "If two things multiply to zero, at least one of them must be zero. So if (x - 3)(x + 5) = 0, then either x - 3 = 0 or x + 5 = 0. This is the main method Year 9 uses to solve quadratics.",
    },
    {
      q: "How do students sketch a parabola?",
      a: "Find the y-intercept (set x = 0), the x-intercepts if they exist (set y = 0 and solve), and the vertex (the turning point). Mark those points and draw a smooth curve.",
    },
    {
      q: "What kind of quadratics does Year 9 solve?",
      a: "Monic quadratics (where the x^2 coefficient is 1) with integer roots, using null factor law after factorising. Quadratic formula and completing the square arrive in Year 10.",
    },
  ],

  "year-9-algebra": [
    {
      q: "What is binomial expansion?",
      a: "Multiplying out a product of two two-term expressions, like (x + 2)(x + 3). The result is x^2 + 5x + 6. The method (FOIL: First, Outer, Inner, Last) is one of the few maths acronyms genuinely worth remembering.",
    },
    {
      q: "How do students factorise a monic quadratic?",
      a: "Find two numbers that multiply to the constant term and add to the x coefficient. For x^2 + 5x + 6, those numbers are 2 and 3, so it factorises as (x + 2)(x + 3). This is the inverse of FOIL.",
    },
    {
      q: "What's difference of two squares?",
      a: "A specific factorising pattern: a^2 - b^2 = (a + b)(a - b). So x^2 - 9 factorises as (x + 3)(x - 3). Recognising this pattern saves a lot of time on quadratic factorising questions.",
    },
    {
      q: "Why does Year 9 spend so much time on factorising?",
      a: "Because every quadratic equation solved in Year 9 or Year 10 starts with factorising. Students who are slow at factorising hit a wall by mid-Year 10. The fluency built in Year 9 pays off for the next four years of maths.",
    },
  ],

  "year-9-linear-equations": [
    {
      q: "What forms can a linear equation take?",
      a: "y = mx + c (gradient-intercept form), ax + by + c = 0 (general form), and special cases like x = k (vertical line) and y = k (horizontal line). Year 9 expects students to sketch any of them.",
    },
    {
      q: "How do students sketch from gradient-intercept form?",
      a: "Plot the y-intercept (the 'c' value) on the y-axis. Then use the gradient (rise/run) to find a second point. Draw a straight line through both points.",
    },
    {
      q: "How do students find the intersection of two lines?",
      a: "Set the equations equal to each other (or use substitution / elimination), solve for x, then substitute back to find y. The intersection point is (x, y). This is a Year 9 preview of simultaneous equations.",
    },
    {
      q: "Are vertical and horizontal lines linear equations?",
      a: "Yes - y = k is a horizontal line at height k, and x = k is a vertical line at position k. Vertical lines have an undefined gradient (rise over zero), which Year 9 introduces formally.",
    },
  ],

  "year-9-trigonometry": [
    {
      q: "What does SOHCAHTOA stand for?",
      a: "Sine = Opposite / Hypotenuse, Cosine = Adjacent / Hypotenuse, Tangent = Opposite / Adjacent. It's a memory trick for the three trig ratios in a right-angled triangle.",
    },
    {
      q: "How do students choose which ratio to use?",
      a: "Look at the two sides involved in the question relative to the given angle. If it's opposite and hypotenuse, use sine. Adjacent and hypotenuse, cosine. Opposite and adjacent, tangent.",
    },
    {
      q: "How do students find a missing angle (not a side)?",
      a: "Set up the trig ratio with the known sides, then apply the inverse function (sin^-1, cos^-1, tan^-1). For sin theta = 0.5, theta = sin^-1(0.5) = 30 degrees.",
    },
    {
      q: "Why does Year 9 trigonometry only cover right-angled triangles?",
      a: "Because non-right-angle trig needs the sine and cosine rules, which are Year 10A and beyond. The SOHCAHTOA toolkit covers right-angled triangles fully but doesn't extend to other shapes.",
    },
  ],

  "year-9-pythagoras": [
    {
      q: "How is Year 9 Pythagoras different from Year 8?",
      a: "Year 9 combines Pythagoras with similarity, scale, ratio, and angle properties - so problems are multi-step rather than 'find the hypotenuse'. Many Year 9 problems also feed into trig.",
    },
    {
      q: "How is Pythagoras used in 3D problems?",
      a: "Find the diagonal of a face first (using 2D Pythagoras), then use that diagonal as one of the shorter sides for a second Pythagoras on the body diagonal. So for a cuboid, body diagonal = sqrt(l^2 + w^2 + h^2).",
    },
    {
      q: "What's an exact answer vs a decimal answer?",
      a: "Exact answers leave surds in (sqrt(2), sqrt(5)) without converting to decimals. Decimal answers give an approximation (1.414, 2.236). Exam questions usually specify which is required.",
    },
    {
      q: "Why is Pythagoras such a focus across Years 8-10?",
      a: "It's the most-used theorem in school geometry. It underlies trigonometry, coordinate geometry (distance formula), 3D measurement, and circle geometry. Every subsequent topic assumes fluency with it.",
    },
  ],

  "year-9-surface-area-volume": [
    {
      q: "What's the surface area of a cylinder?",
      a: "Two circles (top and bottom) plus the curved side, which unrolls into a rectangle. So SA = 2 x pi x r^2 + 2 x pi x r x h. The 2 x pi x r is the circumference, which becomes the width of the unrolled rectangle.",
    },
    {
      q: "How is Year 9 SA harder than Year 8?",
      a: "Year 9 includes cylinders (curved surfaces) and composite solids (a cylinder on top of a rectangular prism, say). Students have to think about which faces are hidden inside the join and not counted.",
    },
    {
      q: "What's the volume formula for a cylinder?",
      a: "V = pi x r^2 x h - the area of the circular base times the height. Same pattern as a prism: cross-section area times length.",
    },
    {
      q: "How do students approach a composite solid?",
      a: "Split it into individual shapes, calculate the volume or SA of each, then add (for volume) or subtract any hidden faces (for SA). The hidden-face check is what catches Year 9 students out.",
    },
  ],

  "year-9-coordinate-geometry": [
    {
      q: "What's the gradient formula?",
      a: "Gradient = (y2 - y1) / (x2 - x1), where (x1, y1) and (x2, y2) are any two points on the line. Rise over run - how much y changes per unit of x.",
    },
    {
      q: "What's the midpoint formula?",
      a: "Midpoint of (x1, y1) and (x2, y2) is ((x1 + x2) / 2, (y1 + y2) / 2). Average the x's, average the y's. The midpoint of (2, 4) and (6, 8) is (4, 6).",
    },
    {
      q: "How do students find the distance between two points?",
      a: "It's just Pythagoras: distance = sqrt((x2 - x1)^2 + (y2 - y1)^2). The horizontal gap is one shorter side, the vertical gap is the other, the straight-line distance is the hypotenuse.",
    },
    {
      q: "Why does Year 9 coordinate geometry matter?",
      a: "It's the bridge between algebra and geometry. Year 10 uses it heavily for parallel and perpendicular gradients and the equation-of-a-line problems senior Methods maths is built on.",
    },
  ],

  "year-9-exponent-laws": [
    {
      q: "How are Year 9 exponent laws different from Year 8?",
      a: "Year 9 extends the laws to algebraic variables and longer expressions. The same rules apply but students mix them in single questions: (2x^3)^2 x x^4 / x^5 needs three different laws.",
    },
    {
      q: "What do students do when bases differ?",
      a: "Index laws only work when bases match. 2^3 x 3^2 can't be simplified into a single power - it stays as 8 x 9 = 72. Students sometimes try to combine unlike bases and get it wrong.",
    },
    {
      q: "What about negative exponents?",
      a: "Year 9 introduces them as a preview: a^-n = 1/a^n. So 2^-3 = 1/8. They become more central in Year 10 once scientific notation arrives.",
    },
    {
      q: "Is the zero exponent a Year 9 topic?",
      a: "Yes - a^0 = 1 for any non-zero a. Introduced in Year 8, extended to variables in Year 9. Most students remember the rule but not why it's true (it follows from the division law).",
    },
  ],

  "year-9-scientific-notation": [
    {
      q: "What's scientific notation?",
      a: "A way of writing very large or very small numbers as a single digit (followed by a decimal) times a power of 10. 65,000,000 in scientific notation is 6.5 x 10^7. 0.00043 is 4.3 x 10^-4.",
    },
    {
      q: "When is scientific notation actually useful?",
      a: "In astronomy (the distance from Earth to the Sun is 1.5 x 10^11 metres), biology (cells around 10^-5 m wide), physics (Planck's constant 6.6 x 10^-34). Most professional science uses it routinely.",
    },
    {
      q: "How do students multiply in scientific notation?",
      a: "Multiply the digits, add the exponents. (3 x 10^4) x (2 x 10^5) = 6 x 10^9. Then check the digit part is between 1 and 10 - if not, adjust the exponent.",
    },
    {
      q: "Why is the digit between 1 and 10?",
      a: "By convention. It keeps the form unique - 65 x 10^6 and 6.5 x 10^7 are the same number, so the 1-to-10 rule picks one canonical form. Some scientific contexts allow other normalisations but Year 9 uses the standard.",
    },
  ],

  "year-9-simple-interest": [
    {
      q: "What's simple interest?",
      a: "Interest calculated only on the original principal, not on accumulated interest. Formula: I = PRT, where P is the principal, R is the rate per year, and T is the time in years.",
    },
    {
      q: "How does simple interest differ from compound interest?",
      a: "Simple interest grows linearly (same dollar amount each year). Compound interest grows exponentially (each year's interest earns interest in subsequent years). Year 10 covers compound; Year 9 stays with simple.",
    },
    {
      q: "How is the rate expressed in the formula?",
      a: "As a decimal, not a percentage. A 5% rate becomes 0.05 in the formula. Forgetting to convert is the most common Year 9 simple-interest error.",
    },
    {
      q: "Do students need to rearrange the formula?",
      a: "Yes. Given any three of the four variables, students should be able to solve for the fourth. So 'find the principal needed to earn $500 interest at 4% over 2 years' is a standard Year 9 question.",
    },
  ],

  "year-9-statistics": [
    {
      q: "What's a skewed distribution?",
      a: "A distribution where one tail is longer than the other. Right-skewed (positive skew) has a longer right tail - household incomes are like this. Left-skewed has a longer left tail. Symmetric distributions have neither.",
    },
    {
      q: "When does Year 9 use a boxplot vs a histogram?",
      a: "Histograms show the full shape of a distribution. Boxplots (formally introduced in Year 10) show the five-number summary. Year 9 uses dot plots, stem-and-leaf, and histograms.",
    },
    {
      q: "What does 'bimodal' mean?",
      a: "A distribution with two peaks. Often indicates two underlying groups in the data - say, men's and women's heights combined. Recognising bimodality is part of Year 9 distribution description.",
    },
    {
      q: "What's a fair sampling method?",
      a: "Random sampling where every member of the population has an equal chance of selection. Year 9 also covers stratified sampling (sampling proportionally from subgroups) and systematic sampling (every nth member).",
    },
  ],

  "year-9-probability": [
    {
      q: "What does 'two-step experiment' mean?",
      a: "A probability experiment with two stages - flip a coin then roll a die, or pick two cards in sequence. Year 9 introduces tree diagrams for these, with branches for each stage.",
    },
    {
      q: "What's 'with replacement' vs 'without replacement'?",
      a: "With replacement: the first item is returned before the second draw, so each stage's probability stays the same. Without replacement: the first item is kept, so the second-stage probability shifts.",
    },
    {
      q: "How does Year 9 handle 'and' / 'or' probabilities?",
      a: "P(A and B) = P(A) x P(B) for independent events. P(A or B) = P(A) + P(B) - P(A and B) using the inclusion-exclusion rule. Year 9 introduces both formally.",
    },
    {
      q: "What's relative frequency?",
      a: "The proportion of times an outcome actually occurred in a real experiment. Tossing a coin 100 times and getting 47 heads gives a relative frequency of 47/100 = 0.47. Long-run relative frequencies approach theoretical probabilities.",
    },
  ],

  // ============================== Year 10 ==============================

  "year-10-simultaneous-equations": [
    {
      q: "What are simultaneous equations?",
      a: "Two or more equations that students need to solve together to find values that satisfy all of them. Most Year 10 work is two equations with two variables (x and y).",
    },
    {
      q: "What are the three solution methods?",
      a: "Substitution (solve one equation for one variable, then sub into the other), elimination (add or subtract the equations to cancel a variable), and graphical (sketch both lines and find the intersection).",
    },
    {
      q: "Which method should students use?",
      a: "Substitution if one equation is already 'y = ...' or 'x = ...'. Elimination if the coefficients line up neatly. Graphical when the question specifically asks for it or as a quick check.",
    },
    {
      q: "When do simultaneous equations have no solution?",
      a: "When the two lines are parallel (same gradient, different y-intercept). When they're the same line (same gradient and y-intercept), there are infinitely many solutions. Year 10 expects students to recognise both cases.",
    },
  ],

  "year-10-quadratic-equations": [
    {
      q: "How does Year 10 quadratic solving differ from Year 9?",
      a: "Year 10 introduces non-monic quadratics (coefficient of x^2 isn't 1), completing the square as a preview of senior Methods maths, and the quadratic formula. Year 9 stayed with monic factorising plus null factor law.",
    },
    {
      q: "What's the quadratic formula?",
      a: "For ax^2 + bx + c = 0: x = (-b plus or minus sqrt(b^2 - 4ac)) / 2a. It works for every quadratic, even ones that don't factorise nicely. Most teachers introduce it in Year 10A.",
    },
    {
      q: "What's the discriminant?",
      a: "The b^2 - 4ac inside the quadratic formula. If it's positive, the quadratic has two real solutions. If zero, one repeated solution. If negative, no real solutions (the parabola never touches the x-axis).",
    },
    {
      q: "What real-world problems lead to a quadratic equation?",
      a: "Anything involving area, projectile motion (h = -5t^2 + vt + s), or revenue / profit modelling. Year 10 introduces a few of each so students see why quadratics show up outside textbook abstractions.",
    },
  ],

  "year-10-quadratic-factorising": [
    {
      q: "What's the cleanest way to factorise a monic quadratic?",
      a: "Find two numbers that multiply to the constant term and add to the x coefficient. For x^2 - 7x + 12: factors of 12 that add to -7 are -3 and -4. So (x - 3)(x - 4).",
    },
    {
      q: "How do students factorise a non-monic quadratic?",
      a: "Use the 'ac method' (or 'splitting the middle term'): for ax^2 + bx + c, find factors of ac that sum to b, then split bx into those two terms and factorise by grouping. Year 10A goes deeper into this.",
    },
    {
      q: "What's perfect-square factorisation?",
      a: "A specific pattern: a^2 + 2ab + b^2 = (a + b)^2 and a^2 - 2ab + b^2 = (a - b)^2. So x^2 + 6x + 9 factorises as (x + 3)^2. Recognising the pattern saves time on exam questions.",
    },
    {
      q: "Why is fluent factorising so important in Year 10?",
      a: "Because every Methods topic from now on assumes it - solving equations, sketching parabolas, finding intercepts, completing the square. Students who can't factorise fluently spend twice as long on every Methods question.",
    },
  ],

  "year-10-trigonometry": [
    {
      q: "What does Year 10 add to Year 9 trigonometry?",
      a: "Bearings (three-figure compass directions), angles of elevation and depression, and 3D problems (diagonals of rectangular prisms). The Year 9 SOHCAHTOA toolkit stays the same; the applied contexts get harder.",
    },
    {
      q: "What's the difference between bearing and angle?",
      a: "Bearings are measured clockwise from north and use three figures (045 for 45 degrees east of north, 270 for due west). Standard angles are measured anticlockwise from the positive x-axis. The conversion catches students out.",
    },
    {
      q: "What's an angle of elevation vs depression?",
      a: "Angle of elevation: the upward angle from the horizontal to an object above you. Angle of depression: the downward angle to an object below. They're always equal as alternate angles between parallel horizontal lines.",
    },
    {
      q: "How does Year 10 handle a 3D trig problem?",
      a: "Find the relevant 2D triangle inside the 3D figure first, often a vertical triangle that includes the height. Solve that with SOHCAHTOA or Pythagoras. The trick is identifying which 2D triangle the question is really asking about.",
    },
  ],

  "year-10-surface-area-volume": [
    {
      q: "What's a composite solid?",
      a: "A 3D shape made of two or more simpler shapes - a prism on top of a cylinder, two prisms joined, a sphere with a hole. Year 10 expects students to handle volume and surface area for these.",
    },
    {
      q: "What's the trickiest part of composite surface area?",
      a: "The hidden faces. Where two shapes join, the contact faces don't count toward surface area. Students who blindly add the SAs of each piece overcount these.",
    },
    {
      q: "Are spheres and cones in Year 10 or 10A?",
      a: "Spheres and cones are Year 10A topics. Mainstream Year 10 focuses on prisms, cylinders, and their composites. If your school follows the Methods pathway, expect Year 10A.",
    },
    {
      q: "How does Year 10 SA differ from Year 9?",
      a: "Year 10 introduces composite shapes (multiple solids joined), hollow / drilled objects (a cylinder with a hole), and more complex real-world problems (paint coverage, packaging materials). Year 9 stayed with single shapes.",
    },
  ],

  "year-10-linear-equations": [
    {
      q: "What's new about Year 10 linear equations?",
      a: "Multi-step equations with brackets and fractions on both sides, plus equations derived from rearranged formulas (make x the subject of A = B + Cx). Year 10 also covers equations whose solutions involve fractions or decimals.",
    },
    {
      q: "How do students approach an equation with fractions?",
      a: "Multiply both sides by the lowest common denominator to clear all fractions in one move. For x/3 + 1/2 = 4, multiply by 6: 2x + 3 = 24, then 2x = 21, x = 10.5.",
    },
    {
      q: "What does 'make x the subject' mean?",
      a: "Rearrange the formula so x is alone on one side. For y = 2x + 5, make x the subject: y - 5 = 2x, then x = (y - 5) / 2. Same algebra as solving an equation.",
    },
    {
      q: "Why are multi-step equations so important for senior Methods maths?",
      a: "Methods spends a huge fraction of its time rearranging and solving equations within longer problems. Students who plateau at single-step equations stall in Year 11. Fluency built in Year 10 carries through.",
    },
  ],

  "year-10-linear-inequalities": [
    {
      q: "What's an inequality?",
      a: "A statement that two expressions are not equal but in a specific relationship - greater than (>), less than (<), greater than or equal to (>=), less than or equal to (<=). Solving them gives a range of values, not a single number.",
    },
    {
      q: "What's the key rule for inequalities?",
      a: "If you multiply or divide both sides by a negative number, you must flip the inequality sign. So -2x > 4 becomes x < -2 (note the flip). Forgetting this is the single most common Year 10 inequality mistake.",
    },
    {
      q: "How do students represent inequality solutions on a number line?",
      a: "Open circle for strict (< or >), filled circle for inclusive (<= or >=). Arrow extending in the direction of the solution. For x > 3, open circle at 3, arrow pointing right.",
    },
    {
      q: "Are quadratic inequalities a Year 10 topic?",
      a: "Mainstream Year 10 stays with linear inequalities. Quadratic inequalities (where x^2 < 9 or similar) arrive in Year 11 Methods. The technique - sketch the parabola, identify where it's below/above zero - is a Methods skill.",
    },
  ],

  "year-10-algebraic-fractions": [
    {
      q: "What's an algebraic fraction?",
      a: "A fraction with at least one variable in it - 3/x, (x + 1)/2, (x^2 - 1)/(x + 1). Year 10 covers the four operations on simple algebraic fractions plus solving equations that involve them.",
    },
    {
      q: "How do students add algebraic fractions?",
      a: "Find a common denominator, just like with numeric fractions. For 2/x + 3/y, the common denominator is xy, giving (2y + 3x) / xy. The common denominator step is what most students forget.",
    },
    {
      q: "How do students multiply algebraic fractions?",
      a: "Multiply numerators, multiply denominators, then simplify by cancelling common factors. The simplification step often involves factorising first - which is why fluent factorising matters.",
    },
    {
      q: "Why are algebraic fractions a Year 10 priority?",
      a: "Because senior Methods maths uses them constantly - derivative quotients, rational functions, partial fractions in Specialist. Students who can't simplify algebraic fractions struggle from Methods Unit 1 onwards.",
    },
  ],

  "year-10-exponential-equations": [
    {
      q: "What's an exponential equation?",
      a: "An equation where the unknown is in the exponent - 2^x = 32, 3^(x + 1) = 81. Year 10 introduces the same-base method to solve these without logarithms.",
    },
    {
      q: "What's the same-base method?",
      a: "Rewrite both sides as a power of the same base, then equate exponents. For 2^x = 32: rewrite 32 as 2^5, so 2^x = 2^5, therefore x = 5. Works whenever both sides can be expressed in a common base.",
    },
    {
      q: "What does Year 10 do when same-base doesn't work?",
      a: "Mostly the questions are chosen so same-base does work. For cases where it doesn't (2^x = 7), logarithms are needed - that's Year 10A territory.",
    },
    {
      q: "Where do exponential equations show up outside school?",
      a: "Compound interest, population growth, radioactive decay, viral spread, cooling. Anywhere a quantity changes by a fixed proportion per unit of time, there's an exponential equation underneath.",
    },
  ],

  "year-10-coordinate-geometry": [
    {
      q: "What's special about parallel lines' gradients?",
      a: "Parallel lines have equal gradients. So if one line has gradient 3, any line parallel to it also has gradient 3. The y-intercepts differ unless they're the same line.",
    },
    {
      q: "What's special about perpendicular lines' gradients?",
      a: "Perpendicular gradients multiply to -1. So a line perpendicular to y = 3x + 2 has gradient -1/3. Recognising this saves a lot of working on Year 10 geometry questions.",
    },
    {
      q: "How do students find the equation of a line from a point and gradient?",
      a: "Use point-gradient form: y - y1 = m(x - x1). Then rearrange into y = mx + c form. For point (2, 5) and gradient 3: y - 5 = 3(x - 2), so y = 3x - 1.",
    },
    {
      q: "What does Year 10 coordinate geometry feed into?",
      a: "Year 11 Methods uses these results constantly in calculus (tangent and normal lines), function transformations, and applications. Year 10 sets up the geometric language Methods relies on.",
    },
  ],

  "year-10-exponential-growth-decay": [
    {
      q: "How do you tell if it's exponential growth or decay?",
      a: "Write the rule as A = A₀ × bⁿ and look at the multiplier b. If b is more than 1, the amount grows (a 6% increase gives b = 1.06). If b is between 0 and 1, it decays (a 6% decrease gives b = 0.94). Halving each period gives b = 0.5, and doubling gives b = 2.",
    },
    {
      q: "What's the difference between linear and exponential growth?",
      a: "Linear growth adds the same amount each period, like $50 a year. Exponential growth multiplies by the same factor each period, so the amount added gets bigger every time. Starting at 1 000, adding 100 a year gives 1 500 after 5 years, but growing by 10% a year gives 1 000 × 1.1⁵ ≈ 1 610.51.",
    },
    {
      q: "Does a 10% increase followed by a 10% decrease get you back to where you started?",
      a: "No. The decrease is 10% of the bigger amount, so it takes off more than the increase added. The overall multiplier is 1.1 × 0.9 = 0.99, which is a 1% decrease. A $200 item rises to $220, then falls to $198.",
    },
  ],
  "year-10-compound-interest": [
    {
      q: "What's the compound interest formula?",
      a: "A = P(1 + r)^n, where A is the final amount, P is the principal, r is the rate per period (as a decimal), and n is the number of periods. For monthly compounding over a year at 12%, r = 0.01 and n = 12.",
    },
    {
      q: "How does compound interest differ from simple interest?",
      a: "Simple interest pays the same dollar amount each year (based on the original principal). Compound interest pays interest on the principal plus accumulated interest, so the dollar amounts grow each year.",
    },
    {
      q: "What's compounding frequency?",
      a: "How often interest is added to the balance. Annual (once a year), semi-annual (twice), quarterly (four times), monthly (twelve), daily (365). More frequent compounding gives a higher final amount for the same nominal rate.",
    },
    {
      q: "Is the formula the same for depreciation?",
      a: "Almost - depreciation uses A = P(1 - r)^n, with a minus instead of a plus. A car worth $30,000 depreciating 15% per year for 4 years: A = 30000 x (0.85)^4 = $15,660.",
    },
  ],

  "year-10-sketching-parabolas": [
    {
      q: "How do you find the turning point of a parabola?",
      a: "In turning point form y = a(x − h)² + k, the turning point is (h, k). Take care with the sign inside the bracket: y = (x + 2)² − 5 has its turning point at (−2, −5). For y = ax² + bx + c, find the x-coordinate with x = −b ÷ 2a, then substitute it to get the y-coordinate.",
    },
    {
      q: "How do I know if a parabola has a maximum or a minimum?",
      a: "Look at the sign of a, the number in front of the squared term. If a is positive, the parabola opens upwards and the turning point is a minimum. If a is negative, it opens downwards and the turning point is a maximum.",
    },
    {
      q: "How can I tell how many x-intercepts a parabola has?",
      a: "Compare the turning point with the x-axis. A minimum below the axis or a maximum above it gives two x-intercepts. A turning point on the axis gives one. A minimum above the axis or a maximum below it gives none, and solving y = 0 leads to a square equal to a negative number.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 10 Algebra, VC2M10A11: exploring the connection between algebraic and graphical representations of relations such as simple quadratics. Year 10A extends this to transformations of parabolas, hyperbolas, circles and exponentials (VC2M10AA05).",
    },
  ],

  "year-10-misleading-graphs": [
    {
      q: "How can a graph be misleading if the numbers are correct?",
      a: "The way it is drawn changes what you see. A vertical axis that starts at 80 instead of 0 can make scores of 82 and 88 look like one is four times the other. Pictures scaled in height and width, uneven gaps on a time axis and missing labels all change the impression without changing a single number.",
    },
    {
      q: "Does every column graph have to start at zero?",
      a: "Column and bar graphs should, because readers compare the lengths of the columns. A line graph showing change over time can start elsewhere, as long as the axis is clearly labelled and the scale is even. If a column graph's axis doesn't start at zero, compare the values on the axis, not the heights.",
    },
    {
      q: "What does bias mean in a statistical report?",
      a: "A sample is biased when the people asked aren't representative of the group the claim is about. Surveying only students in the canteen queue about lunch breaks, or only a company's own customers about its product, tends to give answers that lean one way. Small samples make the problem worse.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 10 Statistics, VC2M10ST04: analysing claims, inferences and conclusions of statistical reports in the media, including ethical considerations and potential bias. It builds on Year 9 work on how survey data is collected.",
    },
  ],
  "year-10-statistics": [
    {
      q: "What's the interquartile range?",
      a: "Q3 - Q1, the spread of the middle 50% of the data. It's less sensitive to outliers than the full range. IQR is the headline measure of spread for skewed data.",
    },
    {
      q: "What's a five-number summary?",
      a: "Minimum, Q1, median, Q3, maximum. The five numbers that define a boxplot. Year 10 expects students to calculate it from raw data and use it to compare distributions.",
    },
    {
      q: "How do students identify outliers?",
      a: "Using the 1.5 x IQR rule: any value more than 1.5 IQR below Q1 or above Q3 is an outlier. Some textbooks use 3 x IQR for 'extreme outliers'. The 1.5 rule is the Year 10 standard.",
    },
    {
      q: "Why do statisticians prefer boxplots over histograms sometimes?",
      a: "Boxplots compress a dataset to five key numbers, making side-by-side comparisons of multiple distributions easy. Histograms are richer but harder to compare at a glance. Year 10 introduces side-by-side boxplots.",
    },
  ],

  "year-10-probability": [
    {
      q: "What's conditional probability?",
      a: "The probability of event A happening, given that event B has already happened. Written P(A|B). For 'probability of having the flu given a positive test', P(flu | positive test) depends on the test's accuracy.",
    },
    {
      q: "What's the conditional probability formula?",
      a: "P(A|B) = P(A and B) / P(B). Year 10 introduces this for two-way table and tree-diagram contexts. The formal definition extends in Year 11 Methods.",
    },
    {
      q: "When are two events independent?",
      a: "When the occurrence of one doesn't change the probability of the other. P(A|B) = P(A) - and equivalently P(A and B) = P(A) x P(B). Independence is a common Year 10 test question.",
    },
    {
      q: "Why does conditional probability trip students up?",
      a: "Because the language 'given that' isn't always explicit. Students have to spot when a question is implicitly conditional - 'given the test was positive, what's the probability...' - and apply the conditional formula rather than the simple probability.",
    },
  ],
  // ===== Added Oct 2026 =====
  "year-7-square-roots": [
    {
      q: "What is a perfect square and which ones should my Year 7 student know?",
      a: "A perfect square is the result of multiplying a whole number by itself, for example 36 = 6 × 6. Year 7 students are expected to be fluent with perfect squares from 1² up to at least 12², so from 1 all the way to 144.",
    },
    {
      q: "How do squares and square roots relate to each other?",
      a: "Squaring a number and taking its square root are inverse operations, meaning they undo each other. Because 8² = 64, we know √64 = 8. Seeing this two-way relationship is the core idea of this topic in the curriculum.",
    },
    {
      q: "What kinds of problems will my child solve using squares and square roots?",
      a: "Students apply squares and square roots to problems such as finding the side length of a square given its area, or working out missing values in simple equations like x² = 81. These problems build the thinking skills needed for geometry and algebra later in Year 7 and beyond.",
    },
  ],
  "year-7-prime-factors": [
    {
      q: "What is prime factorisation and why does Year 7 study it?",
      a: "Prime factorisation means writing a number as a product of its prime number building blocks, using exponent notation where primes repeat. It underpins later topics like highest common factor, lowest common multiple and simplifying fractions.",
    },
    {
      q: "What is the difference between a factor tree and repeated division?",
      a: "Both methods find the same prime factors. A factor tree splits a number into any two factors and keeps branching until all ends are prime. Repeated division divides by the smallest prime each time, working downward until the result is 1. Students should be comfortable with both.",
    },
    {
      q: "How does expanded notation with powers of 10 connect to place value?",
      a: "Expanded notation shows each digit multiplied by its place value as a power of 10. For example, 4 506 = 4 × 10³ + 5 × 10² + 0 × 10¹ + 6 × 10⁰. It deepens understanding of why our number system works the way it does.",
    },
  ],
  "year-7-rounding-estimation": [
    {
      q: "What does 'appropriate rounding' mean in Year 7 maths?",
      a: "It means choosing a level of precision that suits the situation. Rounding a price to the nearest cent is appropriate; rounding it to the nearest hundred dollars usually is not. Students learn to read context clues to decide how many decimal places make sense.",
    },
    {
      q: "How is estimation different from rounding in Year 7?",
      a: "Rounding adjusts a single number to a convenient value. Estimation uses rounded numbers to quickly calculate an approximate answer, which you then compare with your exact result to check it is reasonable.",
    },
    {
      q: "Why does the curriculum ask students to check the reasonableness of computations?",
      a: "A quick estimate catches errors like a misplaced decimal point or a wrong operation before they become a problem. It is a practical habit that applies well beyond the classroom, from grocery shopping to interpreting data.",
    },
  ],
  "year-7-fraction-operations": [
    {
      q: "Why do you need a common denominator for adding and subtracting fractions but not for multiplying?",
      a: "When adding or subtracting, you are combining parts of the same whole, so the parts must be the same size first. When multiplying, you are finding a fraction of a fraction, so you simply multiply the numerators and denominators straight across.",
    },
    {
      q: "What is the 'keep, change, flip' method for dividing fractions?",
      a: "Keep the first fraction as it is, change the division sign to multiplication, then flip the second fraction upside down (its reciprocal). For example, 3/4 ÷ 2/5 becomes 3/4 × 5/2, which equals 15/8 or 1 and 7/8.",
    },
    {
      q: "How do mixed numbers fit into Year 7 fraction work?",
      a: "Students are expected to convert mixed numbers to improper fractions before adding, subtracting, multiplying or dividing, then convert the answer back. It is a key step and a common place for errors to creep in.",
    },
  ],
  "year-7-expressions": [
    {
      q: "What does the distributive law actually mean in Year 7 maths?",
      a: "The distributive law says you can multiply a term outside a bracket by every term inside it. For example, 3(x + 4) becomes 3x + 12. It works for numbers too, so 6 × 23 can be calculated as 6 × 20 + 6 × 3.",
    },
    {
      q: "What is the difference between an expression and an equation at this level?",
      a: "An expression is a maths phrase with no equals sign, such as 2x + 5. An equation sets two expressions equal to each other, like 2x + 5 = 11. Year 7 students learn to write and simplify expressions before they start solving equations.",
    },
    {
      q: "Why do students lose marks when expanding brackets?",
      a: "The most common mistake is only multiplying the first term inside the bracket, forgetting the second. Another frequent error is dropping a negative sign when the term outside the bracket is negative. Worked solutions help students spot exactly where their working goes wrong.",
    },
  ],
  "year-7-tables-of-values": [
    {
      q: "What is a table of values in Year 7 maths?",
      a: "A table of values lists inputs (x) and their matching outputs (y) for a rule or pattern. For example, the rule y = 2x + 1 gives the pairs (0, 1), (1, 3), (2, 5) and so on. Building the table is the first step before drawing a graph.",
    },
    {
      q: "How do I help my child plot points on the Cartesian plane?",
      a: "Remind them to always go along the x-axis first, then up or down the y-axis. A common saying is 'along the corridor, then up the stairs'. Checking that the plotted points form a straight line or a clear pattern is a good way to catch any errors.",
    },
    {
      q: "What kinds of patterns appear in the Year 7 curriculum for this topic?",
      a: "Students work with both visual patterns (like growing dot or tile arrangements) and function rules written with variables. They describe how the output changes as the input increases, and they connect that description to the shape of the graph.",
    },
  ],
  "year-7-angles-in-triangles": [
    {
      q: "Why do the angles in a triangle always add up to 180°?",
      a: "If you tear off the three corners of any triangle and place them side by side, they always form a straight line, which is 180°. This works for every triangle, no matter its shape or size.",
    },
    {
      q: "How do you find the angle sum of a quadrilateral from the triangle rule?",
      a: "Any quadrilateral can be split into two triangles by drawing one diagonal. Each triangle has an angle sum of 180°, so the quadrilateral has an angle sum of 2 × 180° = 360°.",
    },
    {
      q: "Does the interior angle sum rule work for all polygons, not just triangles and quadrilaterals?",
      a: "Yes. A polygon with n sides can be split into (n - 2) triangles, giving an interior angle sum of (n - 2) × 180°. For a pentagon that is 3 × 180° = 540°, for a hexagon it is 4 × 180° = 720°.",
    },
  ],
  "year-7-transformations": [
    {
      q: "What are the three transformations Year 7 students need to know on the Cartesian plane?",
      a: "The three main transformations are translation (sliding a shape), reflection (flipping it across an axis) and rotation (turning it about a point). At Year 7 the focus is on describing how each one changes the coordinates of every point in the shape.",
    },
    {
      q: "How do I find the new coordinates after a reflection across the y-axis?",
      a: "When you reflect a point across the y-axis, the y-coordinate stays the same and the x-coordinate changes sign. So the point (3, 5) becomes (−3, 5). Reflecting across the x-axis works the same way but the x-coordinate stays and the y-coordinate changes sign.",
    },
    {
      q: "What does rotating a point 90° about the origin do to its coordinates?",
      a: "A 90° anticlockwise rotation turns the point (x, y) into (−y, x). A 90° clockwise rotation gives (y, −x). Practising these rules with specific coordinates is one of the most common worksheet activities at this level.",
    },
  ],
  "year-7-dot-plots-stem-and-leaf": [
    {
      q: "What is the difference between a dot plot and a stem-and-leaf plot?",
      a: "A dot plot places one dot above a number line for each data value, making it easy to see clusters and gaps. A stem-and-leaf plot splits each value into a stem (the leading digit) and a leaf (the last digit), so you keep the exact values while still seeing the shape of the data.",
    },
    {
      q: "How do you draw a stem-and-leaf plot in Year 7?",
      a: "List the tens digits (or hundreds, depending on your data) in order down the middle as the stems. Then write each units digit on the correct row as a leaf. Leaves are usually written in order from smallest to largest, and you always include a key showing what one entry means.",
    },
    {
      q: "What does 'describing a distribution' mean at Year 7?",
      a: "It means commenting on the shape (is it spread out or bunched up?), the centre (where most values sit) and any outliers (values that stand apart from the rest). At Year 7 this is mostly done in plain language rather than with formal statistics.",
    },
  ],
  "year-7-interpreting-graphs": [
    {
      q: "How do you read a value from a line graph?",
      a: "First work out the scale: how much each grid line is worth on each axis, since it is often 2, 5 or 10 rather than 1. Find the value you know on one axis, go straight across or up to the line, then straight to the other axis and read it off. If the point is between grid lines, estimate using the scale.",
    },
    {
      q: "How can you tell from a graph where something changes fastest?",
      a: "Look for the steepest section. A steep line means a big change for a small step along the horizontal axis. The highest point is not always the fastest change: a section can be high up but flat. With values in a table, compare the change between each pair of readings over the same time gap.",
    },
    {
      q: "What does a flat section of a line graph mean?",
      a: "A horizontal section means the quantity is not changing during that time. It stays at whatever value the flat line sits at, which is usually not zero. For example, a phone battery graph that is flat at 70% from 12 pm to 1 pm means the battery stayed at 70% for that hour.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Algebra, VC2M7A04: investigate, interpret and describe relationships between variables represented in graphs of functions developed from authentic data. It builds on plotting points from Year 7 (VC2M7A05) and leads into graphing linear relations in Year 8.",
    },
  ],
  "year-7-number-patterns": [
    {
      q: "How do you find the next number in a pattern?",
      a: "Work out the gap between each pair of neighbours. If the gaps match, add (or subtract) that amount again. If they don't, divide each term by the one before to see if the pattern multiplies. Still stuck? Write the gaps in their own row and look for a pattern there. For 2, 3, 5, 8, 12 the gaps are 1, 2, 3, 4, so the next gap is 5 and the next term is 17.",
    },
    {
      q: "What is the difference between a term-to-term rule and a rule for the nth term?",
      a: "A term-to-term rule tells you how to get from one term to the next, such as \"start at 10 and add 6\". A rule for the nth term gives any term from its position. For 10, 16, 22, 28 that rule is 6n + 4, so the 40th term is 6 × 40 + 4 = 244, with no need to list the first 39.",
    },
    {
      q: "How do you write a rule when the pattern goes down?",
      a: "Multiply n by a negative gap, or think of it as subtracting. The pattern 50, 47, 44, 41 drops by 3 each time, so it starts with −3n. When n = 1 that gives −3, and you need 50, so add 53. The rule is 53 − 3n. Check with n = 4: 53 − 12 = 41.",
    },
    {
      q: "How can you tell if a number is in a pattern?",
      a: "Set the rule equal to the number and solve. The position has to be a whole number that is 1 or more. For the rule 5n + 2, is 87 in the pattern? 5n = 85, so n = 17 and 87 is the 17th term. Is 90? 5n = 88 gives n = 17.6, so it is not.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Algebra, VC2M7A05: generating tables of values from visually changing patterns or the rule of a function, and describing those relationships. It builds on rules for growing patterns and number patterns in Year 6 (VC2M6A01) and leads into linear relations in Year 8.",
    },
  ],
  "year-8-exchange-rates": [
    {
      q: "Do you multiply or divide when converting currency?",
      a: "With a rate written as A$1 = (amount of the other currency), multiply to change Australian dollars into the other currency and divide to change back. If A$1 = US$0.65, then A$200 is 200 × 0.65 = US$130, and US$130 is 130 ÷ 0.65 = A$200.",
    },
    {
      q: "How do you find an exchange rate from what someone paid?",
      a: "Divide the amount of the other currency by the number of Australian dollars. If A$750 bought NZ$810, the rate is 810 ÷ 750 = 1.08, so A$1 = NZ$1.08. The reverse rate is 750 ÷ 810, so NZ$1 is worth about A$0.93.",
    },
    {
      q: "How do you check a currency answer makes sense?",
      a: "Look at whether one Australian dollar buys more or less than one unit of the other currency. If A$1 = €0.60, each Australian dollar buys less than a euro, so a price in euros needs more Australian dollars: €810 should be more than A$810. It is A$1350.",
    },
    {
      q: "How do commissions work when changing money?",
      a: "A commission is a fee, often a percentage, taken by the business that changes the money. If the booth takes 2% of A$1500, that is A$30, and only A$1470 is changed into the other currency. Keep the fee in Australian dollars, then convert what is left.",
    },
    {
      q: "How should currency answers be rounded?",
      a: "Round money to the smallest unit the currency uses, usually the nearest cent (2 decimal places). Some currencies, such as Japanese yen, have no smaller unit in use, so give those as whole numbers. Keep the full rate in your calculator and round only the final amount.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 8 Measurement, VC2M8M05: recognising and using rates to solve problems that compare two related quantities in different units. It links to VC2M8M07, using ratios and rates to model practical problems, including financial contexts.",
    },
  ],
  "year-10-approximations-and-rounding-errors": [
    {
      q: "What is the difference between an exact value and an approximation?",
      a: "An exact value is written so that nothing has been rounded off, such as 400π, √106 or 15√3. An approximation is a rounded decimal, such as 1256.64 or 25.98. Approximations are useful for measuring and comparing, but each one is slightly wrong, so in a long calculation it is better to keep the exact value and round once at the end.",
    },
    {
      q: "Why shouldn't I round in the middle of a calculation?",
      a: "Because the next step uses the rounded number, so its error is carried forward, and multiplying, squaring or raising it to a power makes the error bigger. For a right-angled triangle with shorter sides 5 cm and 9 cm, the hypotenuse squared is exactly 106. Rounding the hypotenuse to 10 cm first gives 100, which is 6 out.",
    },
    {
      q: "Is 22/7 or 3.14 closer to π?",
      a: "22/7 is slightly closer. π is 3.14159..., 3.14 is about 0.0016 too small and 22/7 = 3.142857... is about 0.0013 too big. Their percentage errors are about 0.051% and 0.040%. Neither is exactly π, so use the π key on a calculator unless the question tells you which value to use.",
    },
    {
      q: "Why do errors grow in repeated calculations like compound interest?",
      a: "In compound interest the growth factor is multiplied in once for every period, so any rounding in it is multiplied in too. Rounding 1.0375 to 1.04 seems tiny, but 8000 × 1.0375¹² ≈ $12,443.63 while 8000 × 1.04¹² ≈ $12,808.26, a difference of about $364.62.",
    },
    {
      q: "How do I work out the percentage error of an approximation?",
      a: "Subtract to find the difference between the approximate and exact values, divide by the exact value, then multiply by 100%. Using π ≈ 3 for a tank of volume 4.5π m³ gives 13.5 m³ instead of 14.137... m³, a difference of about 0.637 m³, and 0.637... ÷ 14.137... × 100% ≈ 4.5%.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 10 Number, VC2M10N01: recognise the effect of using approximations of real numbers in repeated calculations and compare the results when using exact representations. It links to Year 9 measurement error (VC2M9M04) and Year 10 compound interest (VC2M10A15). Schools sequence topics differently, so check your course.",
    },
  ],
  "year-10-time-series": [
    {
      q: "What is the difference between a trend and a seasonal pattern?",
      a: "The trend is the overall direction of the data over a long time: up, down or roughly flat. A seasonal pattern is a rise and fall that repeats at the same time every year, like higher pool entry numbers every summer. A series can have both, so compare the same season from one year to the next to see the trend.",
    },
    {
      q: "Why does time always go on the horizontal axis?",
      a: "Time is the independent variable. It moves forward on its own, and the thing being measured depends on when you measure it. Putting time across the bottom, with equal spacing for equal time gaps, lets you read the graph from left to right as a story.",
    },
    {
      q: "How do you calculate the average rate of change over time?",
      a: "Divide the change in the value by the change in time. If a club grew from 240 members in 2018 to 372 in 2024, that is 132 more members over 6 years, so 132 ÷ 6 = 22 members per year. Count the years between the dates, not the number of data points.",
    },
    {
      q: "What is a moving mean?",
      a: "It is a way of smoothing a bumpy series. For a three-point moving mean, average the first three values, then slide along one place and average the next three, and so on. Each mean is plotted at the middle time of its three values. The smoothed line makes the trend easier to see.",
    },
    {
      q: "Can you use a trend line to predict the future?",
      a: "You can make an estimate, but predicting beyond the last time in the data is extrapolation. It assumes the trend carries on unchanged, which gets less likely the further ahead you go. Say how far outside the data your prediction is, and treat it as a rough estimate.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 10 Statistics, VC2M10ST05: planning and conducting statistical investigations of bivariate data, including where the independent variable is time. It builds on interpreting line graphs of change over time in earlier years and sits alongside scatterplots and lines of good fit (VC2M10ST02).",
    },
  ],
  "year-9-wages-and-overtime": [
    {
      q: "What does time and a half mean?",
      a: "You are paid your normal hourly rate plus half of it again for each overtime hour, so multiply the rate by 1.5. On $22 an hour, time and a half is $33 an hour. Double time is 2 times the rate, or $44. In a question, use the overtime rates it gives you, because real jobs have different rules about when each one applies.",
    },
    {
      q: "What is the difference between a wage, a salary and commission?",
      a: "A wage is paid by the hour, so working more hours means more pay. A salary is a fixed amount for the year, paid in equal weekly, fortnightly or monthly amounts. Commission is a percentage of what you sell. Some sales jobs pay a retainer, which is a fixed amount each week, with commission on top.",
    },
    {
      q: "How do you work out fortnightly pay from a yearly salary?",
      a: "Divide by 26, because there are 26 fortnights in 52 weeks. A salary of $65,000 is $65,000 ÷ 26 = $2,500 a fortnight. For weekly pay divide by 52, and for monthly pay divide by 12. Don't double a fortnight to get a month, since most months are a little longer than 4 weeks.",
    },
    {
      q: "What is the difference between gross pay and net pay?",
      a: "Gross pay is everything you earn before anything is taken out. Net pay is what lands in your bank account after deductions such as income tax and union fees. If gross pay is $950 and the deductions add to $138, net pay is $950 − $138 = $812.",
    },
    {
      q: "What is annual leave loading?",
      a: "It is an extra payment some Australian workers receive on top of their normal pay while they are on annual leave. School questions usually use 17.5%. For 4 weeks of leave at $1,000 a week, the loading is 17.5% of $4,000, which is $700, so the holiday pay is $4,700.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Measurement, VC2M9M05: using mathematical modelling to solve practical problems involving direct proportion, rates, ratio and scale. Pay is a rate used in a financial context. It builds on rates and percentages from Year 8 and sits alongside simple interest in Year 9 (VC2M9A06).",
    },
  ],
  "year-9-pie-charts-and-column-graphs": [
    {
      q: "How do you calculate the angles for a pie chart?",
      a: "Divide each frequency by the total and multiply by 360°, because a pie chart is a full circle. If 21 of 60 students catch the bus, the bus sector is 21 ÷ 60 × 360° = 126°. A quick way is to find the angle for one person first: 360° ÷ 60 = 6° each, so 21 students get 21 × 6° = 126°. The sector angles should always add to 360°.",
    },
    {
      q: "How do you turn a percentage into a pie chart angle?",
      a: "Multiply the percentage, as a decimal, by 360°. A category that is 35% of the whole gets 0.35 × 360° = 126°. Going the other way, divide the angle by 360° and multiply by 100%: a 90° sector is 25% of the whole.",
    },
    {
      q: "How do you find the number of people from a pie chart?",
      a: "Divide the sector angle by 360° and multiply by the total surveyed. A 105° sector in a survey of 480 people stands for 105 ÷ 360 × 480 = 140 people. If the total isn't given but one sector is labelled, find the degrees per person first: a 48° sector for 32 students is 1.5° each, so the whole survey is 360 ÷ 1.5 = 240 students.",
    },
    {
      q: "When should you use a pie chart instead of a column graph?",
      a: "Use a pie chart when the categories are parts of one whole and you want to show each share, such as how a budget is split. Use a column graph when you want to compare the size of the groups, when there are many categories, or when people could be counted in more than one category. Column graphs also make small differences easier to see than slices of similar size.",
    },
    {
      q: "What is the difference between categorical and numerical data?",
      a: "Categorical data puts things into named groups, such as favourite sport or type of pet. Numerical data is a count or a measurement, such as the number of siblings or height in centimetres. Categorical data suits pie charts and column graphs. Numerical data suits dot plots, stem-and-leaf plots, histograms and box plots, and data collected over time suits a line graph.",
    },
    {
      q: "Why are there gaps between the columns in a column graph?",
      a: "The categories are separate groups with no order between them, so the columns are drawn with equal gaps. In a histogram the bars touch, because the class intervals of numerical data follow straight on from each other, such as 150 to less than 155 cm and then 155 to less than 160 cm.",
    },
    {
      q: "How do you compare two groups of different sizes?",
      a: "Change each count to a percentage of its own group before comparing. If 10 of 25 students in one class choose swimming and 12 of 32 in another do, the percentages are 40% and 37.5%, so swimming is more popular in the first class even though fewer students chose it. A side-by-side column graph of percentages shows the comparison fairly.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Statistics, VC2M9ST04: choosing appropriate forms of display or visualisation for a given type of data, justifying the choice and interpreting displays. It builds on column graphs and pie charts for categorical data from earlier years, and sits alongside histograms and comparative displays in Year 9 statistics.",
    },
  ],
  "year-9-budgeting": [
    {
      q: "What is a budget in maths?",
      a: "A budget lists the money coming in (income) and the money going out (expenses) over the same period, such as a week or a month. The difference tells you whether there is money left over. If take-home pay is $1240 a week and expenses are $765, there is $475 left each week.",
    },
    {
      q: "What is the difference between fixed and variable expenses?",
      a: "Fixed expenses stay the same each time, such as rent, a phone plan, insurance or a loan repayment. Variable expenses change from week to week, such as groceries, fuel, electricity use and entertainment. Fixed costs are easy to plan for, while variable costs are usually estimated from what was spent before.",
    },
    {
      q: "How do you convert a monthly bill to a weekly amount?",
      a: "Go through the year: multiply by 12 to get the yearly amount, then divide by 52. A $65 monthly phone bill is $65 × 12 = $780 a year, and $780 ÷ 52 = $15 a week. Dividing by 4 gives $16.25, which is too much, because 12 months of 4 weeks is only 48 weeks.",
    },
    {
      q: "Should a budget use gross or net income?",
      a: "Use net income, which is the take-home pay after tax and other deductions. That is the money that actually arrives to pay the bills. Gross pay is the amount before anything is taken out, so a budget built on gross pay will look better than it really is.",
    },
    {
      q: "What do surplus and deficit mean?",
      a: "A surplus is money left over when income is more than expenses. A deficit is a shortfall when expenses are more than income, so the budget doesn't balance. Income of $980 a week with expenses of $1015 is a deficit of $35 a week, or $35 × 52 = $1820 over a year.",
    },
    {
      q: "How do you work out how long it takes to save for something?",
      a: "Subtract anything already saved from the price, then divide by the amount saved each week or month. Round up, not to the nearest whole number. Needing $1140 and saving $90 a week gives 1140 ÷ 90 = 12.67, so it takes 13 weeks. After 12 weeks there would only be $1080.",
    },
    {
      q: "What is the 50/30/20 budget?",
      a: "It is one common way to split take-home pay: 50% on needs such as rent and food, 30% on wants, and 20% on savings or paying off debt. It is a guideline, not a rule. With take-home pay of $4850 a month, it gives $2425 for needs, $1455 for wants and $970 for savings.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Budgeting is not a separate content description in the Victorian Curriculum 2.0. It uses the Year 9 Algebra content VC2M9A06, using mathematical modelling to solve applied problems in financial contexts, together with rates and percentages from Years 7 and 8. It sits alongside wages and simple interest in Year 9 financial maths.",
    },
  ],
  "year-9-metric-prefixes": [
    {
      q: "What are the metric prefixes in order?",
      a: "From largest to smallest, the common ones are tera (T, 10¹²), giga (G, 10⁹), mega (M, 10⁶), kilo (k, 10³), then the base unit, then centi (c, 10⁻²), milli (m, 10⁻³), micro (μ, 10⁻⁶) and nano (n, 10⁻⁹). Apart from centi, each one is 1000 times the next.",
    },
    {
      q: "How do you convert between two metric prefixes?",
      a: "Divide the two powers of 10 to find how many of the smaller unit fit in the bigger one. From mm (10⁻³) to μm (10⁻⁶) that is 10⁻³ ÷ 10⁻⁶ = 10³, so 1 mm = 1000 μm. Going to a smaller unit, multiply by that factor. Going to a bigger unit, divide. So 0.6 mm = 600 μm and 4500 MB = 4.5 GB.",
    },
    {
      q: "What is the difference between m and M in a unit?",
      a: "Lower-case m means milli (10⁻³) and capital M means mega (10⁶), so the case of the letter changes the size by a factor of a billion. 5 ms is 5 milliseconds (0.005 s), while 5 MW is 5 megawatts (5 000 000 W). On its own, m is also the symbol for metres, so mm is millimetres and Mm is megametres.",
    },
    {
      q: "Is a gigabyte 1000 or 1024 megabytes?",
      a: "With metric prefixes, giga means 10⁹, so 1 GB = 1000 MB, and that is what school questions use unless they say otherwise. Some computer software counts in powers of 2 instead, using 1024. If a question gives you a conversion such as 1 GB = 1024 MB, use the one in the question.",
    },
    {
      q: "How do metric prefixes connect to scientific notation?",
      a: "Swapping a prefix for its power of 10 turns a measurement into scientific notation straight away. 250 μm = 250 × 10⁻⁶ m = 2.5 × 10⁻⁴ m. Dividing measurements then uses the index laws: (3 × 10⁻⁶) ÷ (1.2 × 10⁻⁷) = 2.5 × 10¹ = 25.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Measurement, VC2M9M02: solve problems involving very small and very large measurements, timescales and intervals expressed in scientific notation. It uses the exponent laws from Year 9 Algebra (VC2M9A01) and the unit conversions from earlier years. Schools sequence topics differently, so check your course.",
    },
  ],
  "year-8-equations-with-pronumerals-on-both-sides": [
    {
      q: "How do you solve an equation with the pronumeral on both sides?",
      a: "Get all the pronumeral terms on one side first, by adding or subtracting the same term on both sides. Then solve the two-step equation that is left. For 5x + 3 = 2x + 15, subtract 2x from both sides to get 3x + 3 = 15, then 3x = 12, so x = 4.",
    },
    {
      q: "Which side should I collect the pronumerals on?",
      a: "Either side works, but collecting them on the side with the larger coefficient keeps the pronumeral term positive. In 7 − 2x = 3x − 8, adding 2x to both sides gives 7 = 5x − 8, which avoids dividing by a negative. It is fine for the pronumeral to end up on the right: 15 = 5x means the same as 5x = 15.",
    },
    {
      q: "What do I do with brackets?",
      a: "Expand every bracket before you collect terms, multiplying each term inside by the number in front. Watch for a negative in front: −2(a − 3) = −2a + 6, because a negative times a negative is positive. Then simplify each side before moving terms across.",
    },
    {
      q: "Can the answer be negative or a fraction?",
      a: "Yes. 4m − 5 = 9m + 10 gives −15 = 5m, so m = −3, and 3x + 4 = x + 9 gives 2x = 5, so x = 5/2 or 2.5. Leave a fraction answer as a fraction or exact decimal rather than rounding it.",
    },
    {
      q: "How do I check my answer?",
      a: "Substitute it into both sides of the original equation, not into a later line of working. Both sides must come out equal. For 3(x + 4) = 2(x + 9) with x = 6, the left is 3 × 10 = 30 and the right is 2 × 15 = 30, so x = 6 is correct.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 8 Algebra, VC2M8A02: graph linear relations on the Cartesian plane and solve linear equations and one-variable inequalities using graphical and algebraic techniques. Equations with the pronumeral on both sides are the algebraic part of that, and they lead into the simultaneous equations of Year 10. Schools sequence topics differently, so check your course.",
    },
  ],
  "year-9-factorising-by-grouping": [
    {
      q: "How do you factorise by grouping?",
      a: "Split the four terms into two pairs, factorise each pair by taking out its common factor, then take out the bracket the two pairs share. For xy + 3x + 2y + 6: x(y + 3) + 2(y + 3) = (y + 3)(x + 2). Expand your answer to check it gives the four terms you started with.",
    },
    {
      q: "When should you use factorising by grouping?",
      a: "Use it when an expression has four terms and there is no factor common to all of them, such as ab − 4a − 5b + 20. Always look for a common factor of all four terms first and take it out. Grouping is also how you finish a quadratic after splitting the middle term into two parts.",
    },
    {
      q: "What if the two brackets don't match?",
      a: "Check the signs first. If the second pair starts with a minus, take out a negative factor: −5b + 20 = −5(b − 4), not −5(b + 4). If the brackets still don't match, rearrange the terms and pair them a different way. x² + 6y + 3x + 2xy doesn't group as written, but x² + 3x + 2xy + 6y gives x(x + 3) + 2y(x + 3) = (x + 3)(x + 2y).",
    },
    {
      q: "Why do some answers have a 1 in the bracket?",
      a: "When one pair is already the common bracket, its factor is 1. In 3xy + 12x + y + 4, the second pair is y + 4 = 1(y + 4), so the answer is (y + 4)(3x + 1). Leaving the 1 out gives 3x(y + 4), which only expands to two of the four terms.",
    },
    {
      q: "Does it matter which bracket comes first?",
      a: "No. Multiplication can be done in either order, so (y + 3)(x + 2) and (x + 2)(y + 3) are the same answer. Pairing the terms differently can also change the order you find the brackets in, but a correct method always ends with the same two factors.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Algebra, VC2M9A02: simplify algebraic expressions, apply the distributive law to expand binomial products, and factorise monic quadratic expressions. Grouping in pairs is one of the factorising strategies taught in Year 9 algebraic techniques, and Year 10A uses it to factorise non-monic quadratics. Schools sequence topics differently, so check your course.",
    },
  ],
  "year-9-graph-transformations": [
    {
      q: "What does changing c do to the graph of y = mx + c?",
      a: "It moves the line up or down without changing its steepness. The new line is parallel to the old one and crosses the y-axis at the new value of c. For example, y = 2x − 3 is y = 2x + 1 moved down 4 units.",
    },
    {
      q: "How does a change the graph of y = ax²?",
      a: "Every y-value is multiplied by a. If a is bigger than 1 the parabola climbs faster and looks narrower, and if a is between 0 and 1 it looks wider. A negative a reflects the parabola in the x-axis, so it opens downwards. The turning point stays at (0, 0) either way.",
    },
    {
      q: "Why does y = (x − 3)² move to the right and not the left?",
      a: "The lowest point of a square is where the bracket equals 0. For (x − 3)² that happens at x = 3, so the turning point is (3, 0), 3 units to the right of y = x². In the same way y = (x + 2)² has its turning point at (−2, 0), 2 units to the left.",
    },
    {
      q: "What is the difference between y = x² + 4 and y = (x + 4)²?",
      a: "A number outside the square adds to every y-value, so y = x² + 4 moves up 4 units, with turning point (0, 4). A number inside the bracket shifts the graph sideways, so y = (x + 4)² moves 4 units left, with turning point (−4, 0).",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Algebra, VC2M9A07: experiment with the effects of the variation of parameters on graphs of related functions, using digital tools. It builds on graphing lines and parabolas (VC2M9A03 and VC2M9A05) and leads into turning point form, y = a(x − h)² + k, and sketching parabolas, circles and hyperbolas in Year 10.",
    },
  ],
  "year-9-converting-rates": [
    {
      q: "How do you convert km/h to m/s?",
      a: "Multiply by 1000 to change kilometres to metres, then divide by 3600 to change hours to seconds. Together that is the same as dividing by 3.6. For example, 100 km/h = 100 ÷ 3.6 ≈ 27.8 m/s. To go back from m/s to km/h, multiply by 3.6.",
    },
    {
      q: "Where does the 3.6 come from?",
      a: "There are 3600 seconds in an hour and 1000 metres in a kilometre, and 3600 ÷ 1000 = 3.6. Something moving at 1 m/s travels 3600 m in an hour, which is 3.6 km, so 1 m/s = 3.6 km/h. If you forget which way to go, remember that the km/h number is always the bigger one.",
    },
    {
      q: "How do you convert L/min to mL/s?",
      a: "Multiply by 1000 to change litres to millilitres, then divide by 60 to change per minute to per second. A shower using 9 L/min uses 9000 mL each minute, and 9000 ÷ 60 = 150 mL/s.",
    },
    {
      q: "How do I know whether to multiply or divide?",
      a: "Think about the size of the answer. More happens in a longer time, so going from per minute to per hour makes the number bigger (multiply by 60). Less happens in a shorter time, so per minute to per second makes it smaller (divide by 60). For the other unit, a smaller unit needs a bigger number: 2 L is 2000 mL.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Measurement, VC2M9M05: using mathematical modelling to solve practical problems involving direct proportion, rates, ratio and scale. It builds on Year 8 work with rates (VC2M8M05), where students first compare two quantities measured in different units.",
    },
  ],
  "year-8-frequency-tables": [
    {
      q: "How do you find the mean from a frequency table?",
      a: "Add a column for f × x (each value multiplied by its frequency) and total it. Then divide that total by the total frequency, which is the number of data values. For values 1, 2 and 3 with frequencies 2, 5 and 3, the f × x total is 2 + 10 + 9 = 21 and the total frequency is 10, so the mean is 21 ÷ 10 = 2.1.",
    },
    {
      q: "How do you find the median from a frequency table?",
      a: "Add the frequencies to find how many data values there are, then work out the middle position: (n + 1) ÷ 2. Add a cumulative frequency column (a running total) to see which value sits in that position. If n is even, the median is halfway between the two middle values, so with 20 values you average the 10th and 11th.",
    },
    {
      q: "How do you find the mode and range from a frequency table?",
      a: "The mode is the value with the highest frequency, not the highest frequency itself. The range is the largest value minus the smallest value, using only values whose frequency is more than 0. Don't subtract the frequencies.",
    },
    {
      q: "What is cumulative frequency?",
      a: "Cumulative frequency is a running total of the frequencies down the table. If the frequencies are 3, 7, 5 and 4, the cumulative frequencies are 3, 10, 15 and 19. The last one always equals the total frequency, and the column shows which value sits at each position when the data is put in order, which is what you need for the median.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 8 Statistics, VC2M8ST02: analyse and report on the distribution of data from primary and secondary sources. Reporting on a data set means describing its centre and spread with the mean, median, mode and range, which builds on calculating these from raw data in Year 7 (VC2M7ST01) and leads into grouped data and histograms in Year 9.",
    },
  ],
  "year-9-area-and-volume-scale-factors": [
    {
      q: "What is the area scale factor?",
      a: "It is the number every area is multiplied by when a shape is enlarged. If the length scale factor is k, the area scale factor is k². So if each side of a triangle is 3 times as long, its area is 3² = 9 times as big. This applies to any area, including the surface area of a solid.",
    },
    {
      q: "What is the volume scale factor?",
      a: "If every length of a solid is multiplied by k, its volume and its capacity are multiplied by k³. A can that is 1.5 times as tall and 1.5 times as wide holds 1.5³ = 3.375 times as much. Square for area, cube for volume.",
    },
    {
      q: "How do you find the length scale factor from the areas?",
      a: "Divide the matching areas to get the area scale factor, then take the square root. If two similar frames have areas of 48 cm² and 108 cm², the area scale factor is 108 ÷ 48 = 2.25, so the length scale factor is √2.25 = 1.5. From two volumes, divide and take the cube root instead.",
    },
    {
      q: "Do the shapes have to be similar?",
      a: "Yes. The k² and k³ rules only work when every length is multiplied by the same scale factor, which is what similar means. Two rectangles of 2 cm by 3 cm and 4 cm by 9 cm are not similar, so you can't use the rule on them. All circles, squares, cubes and spheres are similar to each other.",
    },
    {
      q: "If a model is built at 1 : 50, what is the volume ratio?",
      a: "A scale such as 1 : 50 compares lengths, so the length scale factor is 50. Areas on the real object are 50² = 2500 times those on the model, and volumes and capacities are 50³ = 125 000 times as big. So a model that holds 0.2 L stands for a real container holding 25 000 L.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Space, VC2M9SP02: apply the enlargement transformation to shapes and objects and identify aspects that remain the same and those that change. Angles stay the same, lengths change by k, areas by k² and volumes by k³. It builds on ratios of lengths, areas and volumes in Year 7 (VC2M7M06) and similar figures in Year 8.",
    },
  ],
  "year-7-statistical-investigations": [
    {
      q: "What are the steps of a statistical investigation?",
      a: "There are four. Pose a question about a numerical variable for a clear group of people or things. Plan and collect the data, choosing a fair sample and measuring everyone the same way. Analyse it with a display, such as a dot plot or stem-and-leaf plot, and statistics such as the mean, median and range. Then interpret and report: write a conclusion that answers the question and says how far the data can be trusted.",
    },
    {
      q: "What is the difference between discrete and continuous data?",
      a: "Discrete data is counted, so it only takes separate values: the number of siblings, books read or goals scored. Continuous data is measured, so it can take any value in a range: height, mass, time or distance. A measurement such as 14.27 seconds is still continuous, because a more accurate timer could give more digits.",
    },
    {
      q: "What makes a good statistical question?",
      a: "It names the group it is about and asks for numerical data that varies. \"Do students like walking to school?\" only gives yes or no. \"How many minutes do Year 7 students at our school take to travel to school?\" gives numbers you can display and summarise, and it is clear who should be asked.",
    },
    {
      q: "How do you avoid a biased sample?",
      a: "Choose the sample so every member of the group has a fair chance of being picked, for example every 5th name on an alphabetical roll. Surveying only your friends, one sport team or the students who stay late gives a biased sample, because those students may be different from the whole group in the thing you are measuring.",
    },
    {
      q: "How do you write a conclusion for a statistics investigation?",
      a: "Answer the question you posed, using the statistics: say which group had the higher mean or median and by how much, and compare the spread using the range. Mention any outlier. Then say how confident you are, for example that only 8 plants per group were measured, and stick to the group you actually investigated.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Statistics, VC2M7ST03: plan and conduct statistical investigations for issues involving discrete and continuous numerical data. It brings together calculating the mean, median, mode and range (VC2M7ST01) and creating dot plots and stem-and-leaf plots (VC2M7ST02), and leads into populations, samples and investigations in Year 8.",
    },
  ],
  "year-8-sample-variation": [
    {
      q: "Why do random samples give different results?",
      a: "Each random sample contains different members of the population, so by chance one sample might include a few more bike riders or a few longer travel times than another. That natural spread is called sample variation. It doesn't mean a sample was done wrong, as long as each one was chosen randomly and is the same size.",
    },
    {
      q: "How do you compare samples of the same size?",
      a: "Work out the same statistic for each sample, such as the proportion who answered yes or the mean. Then look at how spread out the results are, for example with the range: if five sample proportions go from 0.175 to 0.3, the range is 0.125. Combining all the samples gives a single estimate that uses every piece of data.",
    },
    {
      q: "Do bigger samples give better estimates?",
      a: "Usually, yes. With a small sample, a few unusual picks can move the result a lot, so small samples vary widely. Larger random samples from the same population cluster more closely around the true value. In a bag where 12% of counters are red, samples of 20 might give anywhere from 5% to 25% red, while samples of 100 stay much closer to 12%.",
    },
    {
      q: "How do you use a sample to estimate a population?",
      a: "Find the proportion in the sample, then multiply it by the size of the population. If 50 out of 200 students surveyed ride a bike, the proportion is 0.25, and for a school of 600 students the estimate is 0.25 × 600 = 150. Multiply by the population size, not the sample size, and say it is an estimate.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 8 Statistics, VC2M8ST03: comparing variations in distributions and proportions obtained from random samples of the same size drawn from a population. It builds on populations, samples and sampling techniques (VC2M8ST01 and VC2M8ST02) and leads into planning statistical investigations (VC2M8ST04).",
    },
  ],
  "year-8-probability-simulations": [
    {
      q: "What is a simulation in probability?",
      a: "A simulation acts out a chance situation using something with the same probabilities, such as a coin, a die, a spinner or a random number generator, and repeats it many times. Counting how often an event happens across all the trials gives an estimate of its probability. It's useful when the real experiment is slow, expensive or hard to calculate.",
    },
    {
      q: "How do you choose what to use for a simulation?",
      a: "Match the device to the real chances. A coin suits a 1 in 2 chance. A die suits sixths, and you can group faces: 1 to 4 for a 2 in 3 chance, because 4 out of 6 equals 2 out of 3. For other probabilities, a spreadsheet's =RANDBETWEEN(1,10) gives tenths, so 1 to 3 could stand for a 30% chance of rain.",
    },
    {
      q: "How do you calculate a probability from simulation results?",
      a: "Divide the number of trials where the event happened by the total number of trials. If a two-shot simulation ran 30 times and both shots scored in 13, the estimate is 13 out of 30, about 0.43. One trial is the whole event, so for three coins tossed together, divide by the number of tosses of the three coins, not by the number of coins.",
    },
    {
      q: "Why doesn't my simulation match the theoretical probability?",
      a: "A simulation is random, so its result varies each time you run it, especially with only a few trials. Twenty trials can easily be off by 0.1 or more. As the number of trials grows, the relative frequency usually settles close to the theoretical probability, which is why a spreadsheet with hundreds of rows gives a more reliable estimate.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 8 Probability, VC2M8P03: conduct repeated chance experiments and simulations using digital tools to determine probabilities for compound events. It builds on relative frequency from Year 7 (VC2M7P01) and leads into two-step experiments with and without replacement in Year 9.",
    },
  ],
  "year-7-scale-drawings": [
    {
      q: "What does a map scale of 1 : 25 000 mean?",
      a: "It means 1 cm on the map stands for 25 000 cm on the ground. Since 25 000 cm is 250 m, every centimetre on the map is 250 m in real life, and 4 cm on the map is 1 km. The two numbers in a scale are always in the same unit, so the same scale also means 1 mm on the map is 25 000 mm on the ground.",
    },
    {
      q: "How do you work out the scale of a drawing?",
      a: "Measure one length on the drawing and find the matching real length. Convert both to the same unit, write them as drawing : real, then divide both parts by the drawing length to get 1 : n. For example, a 12 m bus drawn 8 cm long gives 8 : 1200, which is 1 : 150.",
    },
    {
      q: "Do you multiply or divide when using a scale?",
      a: "Multiply to go from the drawing to real life, because real objects are bigger. Divide to go from real life to the drawing. A quick check: a real distance should come out larger than the map measurement, and a length on a plan should fit on the page.",
    },
    {
      q: "How does a scale change area and volume?",
      a: "A scale is a ratio of lengths. If lengths are multiplied by k, areas are multiplied by k × k and volumes by k × k × k. So a 1 : 10 model has one hundredth of the real surface area and one thousandth of the real volume. The safest method is to scale each length first, then calculate the area or volume.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Measurement, VC2M7M06: use mathematical modelling to solve practical problems involving ratios of lengths, areas and volumes. It builds on Year 7 ratios (VC2M7N09) and leads into scale and similarity in Year 9 (VC2M9M03).",
    },
  ],
  "year-7-fractions-on-a-number-line": [
    {
      q: "How do you put a fraction on a number line?",
      a: "Split the space between each pair of whole numbers into as many equal gaps as the denominator, then count along as many gaps as the numerator. For 3/5, split 0 to 1 into five gaps and count three from 0. For an improper fraction like 11/4, either count eleven quarters from 0 or change it to 2 3/4 and count three quarters past 2.",
    },
    {
      q: "How do you place a negative mixed number such as -1 2/3?",
      a: "Start at 0 and move left. The whole number part takes you to -1, and the fraction part takes you another 2/3 further left, so -1 2/3 sits between -1 and -2, two thirds of the way to -2. A common slip is to start at -1 and move right, which lands on -1/3 instead.",
    },
    {
      q: "How do you work out what each mark on a number line is worth?",
      a: "Count the gaps between two labelled numbers, not the tick marks, then divide the difference between the labels by the number of gaps. If 0 and 1 are 5 gaps apart, each gap is 1/5 or 0.2. If 0 and 2 are 8 gaps apart, each gap is 2/8, which is 1/4 or 0.25.",
    },
    {
      q: "Is -1/4 bigger or smaller than -1/2?",
      a: "-1/4 is bigger. On a number line, -1/4 is closer to 0 and -1/2 is further left, and numbers get smaller as you move left. For negative numbers, the one that is further from 0 is the smaller one, which is the opposite of what happens with positive fractions.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Number, VC2M7N03: find equivalent representations of rational numbers and represent positive and negative rational numbers and mixed numbers on a number line. It builds on ordering fractions on a number line (VC2M6N03) and integers (VC2M6N01) in Year 6, and leads into converting between fractions and recurring decimals in Year 8 (VC2M8N03).",
    },
  ],
  "year-7-divisibility-rules": [
    {
      q: "What are the divisibility rules from 2 to 10?",
      a: "Divisible by 2: the last digit is even. By 3: the digits add to a multiple of 3. By 4: the last two digits make a multiple of 4. By 5: the last digit is 0 or 5. By 6: it passes the tests for 2 and 3. By 8: the last three digits make a multiple of 8. By 9: the digits add to a multiple of 9. By 10: the last digit is 0. There is no quick test for 7 that is simpler than dividing.",
    },
    {
      q: "Why does adding the digits work for 3 and 9?",
      a: "10 is one more than 9, 100 is one more than 99, and so on, so every place value is a multiple of 9 plus 1. That means a number like 4716 is a multiple of 9 plus 4 + 7 + 1 + 6. If the digit sum divides by 9 (or by 3), so does the whole number. It doesn't work for 4 or 8, because 10 is not one more than a multiple of 4 or 8.",
    },
    {
      q: "Why do you only need the last two digits to test for 4?",
      a: "100 is a multiple of 4, so every hundred, thousand and so on is too. Only the last two digits can leave anything over. For 8 you need the last three digits, because 1000 is the first place value that is a multiple of 8. For example, 13 528 is divisible by 8 because 528 ÷ 8 = 66.",
    },
    {
      q: "How do you test whether a number is divisible by 12?",
      a: "Check that it passes the tests for 3 and 4, which share no common factor and multiply to 12. For 1 716, the digit sum is 15 (a multiple of 3) and the last two digits make 16 (a multiple of 4), so 1 716 ÷ 12 = 143. Testing for 2 and 6 does not work, because 2 and 6 share a factor of 2: 18 passes both but 18 ÷ 12 = 1.5.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Number, VC2M7N02: represent natural numbers as products of powers of prime numbers, which the divisibility tests make much quicker. It builds on determining whether one number is divisible by another in Year 5 (VC2M5N02) and prime and composite numbers in Year 6 (VC2M6N02).",
    },
  ],
  "year-7-decimal-operations": [
    {
      q: "How do you add and subtract decimals?",
      a: "Write the numbers in columns with the decimal points lined up, one under the other. Fill any gaps with zeros so every number has the same number of decimal places, then add or subtract as you would with whole numbers and bring the decimal point straight down. For 5.3 + 2.45, write 5.30 + 2.45 = 7.75.",
    },
    {
      q: "How do you multiply decimals?",
      a: "Ignore the decimal points and multiply the numbers as whole numbers. Then count the total number of decimal places in the two numbers you multiplied, and give the answer that many decimal places. For 4.2 × 0.36, work out 42 × 36 = 1512. There are 1 + 2 = 3 decimal places, so the answer is 1.512.",
    },
    {
      q: "How do you divide by a decimal?",
      a: "Multiply both numbers by the same power of 10 so that you are dividing by a whole number. This doesn't change the answer. For 7.56 ÷ 0.3, multiply both by 10 to get 75.6 ÷ 3, then use short division: 75.6 ÷ 3 = 25.2.",
    },
    {
      q: "Why does multiplying by a decimal sometimes make a number smaller?",
      a: "Multiplying by a number less than 1 means taking part of the number. 0.5 × 8 is half of 8, which is 4. In the same way, dividing by a number less than 1 makes the answer bigger: 6 ÷ 0.5 asks how many halves fit into 6, and the answer is 12.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Number, VC2M7N06: use the 4 operations with positive rational numbers, including fractions and decimals, to solve problems using efficient mental and written calculation strategies. It sits alongside multiplying and dividing fractions and decimals (VC2M7N05) and rounding decimals (VC2M7N04), and builds on the decimal work from primary school.",
    },
  ],
  "year-7-line-and-rotational-symmetry": [
    {
      q: "What is the difference between line symmetry and rotational symmetry?",
      a: "A shape has line symmetry if you can fold it along a line so the two halves match exactly. It has rotational symmetry if you can turn it less than a full turn about its centre and it looks exactly the same. A rectangle has both. A parallelogram has rotational symmetry but no line symmetry, and a kite has line symmetry but no rotational symmetry.",
    },
    {
      q: "What does order of rotational symmetry mean?",
      a: "It is the number of times a shape matches its starting position during one full turn of 360°. A square matches 4 times (after 90°, 180°, 270° and 360°), so its order is 4. A shape that only matches after the full turn has order 1, which means it has no rotational symmetry. The order is never 0.",
    },
    {
      q: "How do you find the angle of rotational symmetry?",
      a: "Divide 360° by the order of rotational symmetry. A regular pentagon has order 5, so it fits onto itself every 360° ÷ 5 = 72°. Working backwards, a shape that fits onto itself every 40° has order 360 ÷ 40 = 9.",
    },
    {
      q: "Does a rectangle have 4 lines of symmetry?",
      a: "No, a rectangle that isn't a square has 2 lines of symmetry: the lines through the midpoints of opposite sides. The diagonals are not lines of symmetry, because folding along a diagonal doesn't make the halves match. A square has 4, because its diagonals are lines of symmetry too.",
    },
    {
      q: "How many lines of symmetry does a regular polygon have?",
      a: "A regular polygon with n sides has n lines of symmetry and rotational symmetry of order n. A regular hexagon has 6 lines of symmetry and order 6, and an equilateral triangle has 3 of each. This pattern only works for regular polygons, where all sides and all angles are equal.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 7 Space, VC2M7SP02: classify triangles, quadrilaterals and other polygons according to their side and angle properties, where symmetry is one of the properties used. Line and rotational symmetry are first met in primary school (VC2M4SP04 and VC2M5SP03), and Year 7 links them to transformations on the Cartesian plane (VC2M7SP03). Schools sequence topics differently, so check your course.",
    },
  ],
  "year-8-recurring-decimals": [
    {
      q: "What is the difference between a terminating and a recurring decimal?",
      a: "A terminating decimal has a finite number of digits after the decimal point, like 0.75. A recurring decimal has one or more digits that repeat forever, like 0.333... Written with a dot or bar above the repeating part.",
    },
    {
      q: "How do I know if a fraction will terminate or recur before I divide?",
      a: "Write the fraction in simplest form and look at the denominator. If its only prime factors are 2s and 5s, the decimal terminates. Any other prime factor, like 3 or 7, means the decimal will recur.",
    },
    {
      q: "How do you convert a recurring decimal back to a fraction?",
      a: "Let x equal the recurring decimal, then multiply both sides by a power of 10 to shift one full repeating block. Subtracting the original equation cancels the repeating part, leaving a whole number you can divide to find the fraction.",
    },
  ],
  "year-8-integer-operations": [
    {
      q: "Why do two negatives make a positive when multiplying?",
      a: "It comes down to the sign rules for multiplication. A negative times a negative gives a positive because each negative reverses the direction on the number line, and two reversals bring you back to positive. Students often confuse this with addition, where two negatives simply give a larger negative.",
    },
    {
      q: "What is the most common mistake Year 8 students make with integer operations?",
      a: "Mixing up the rules for addition and multiplication is very common. For example, treating negative × negative as negative instead of positive. Working through the sign rules step by step, rather than trying to remember shortcuts, helps students avoid this error consistently.",
    },
    {
      q: "How does this topic connect to the rest of Year 8 maths?",
      a: "Integer operations underpin nearly everything in Year 8, including algebra, substitution into formulas and working with rational numbers. A solid understanding here makes topics like linear equations and graphing on the Cartesian plane much more manageable.",
    },
  ],
  "year-8-profit-and-loss": [
    {
      q: "What is the difference between profit and percentage profit?",
      a: "Profit is the dollar amount gained: selling price minus cost price. Percentage profit expresses that gain as a percentage of the cost price, so it lets you compare how good a deal was regardless of the original price.",
    },
    {
      q: "How do students find the original price before a discount?",
      a: "If a price after a 20% discount is $80, then $80 represents 80% of the original. Dividing $80 by 0.8 (or by 80 then multiplying by 100) gives the original price of $100. This reverse-percentage step is a common sticking point in Year 8.",
    },
    {
      q: "Why do Year 8 students use mathematical modelling for these problems?",
      a: "Mathematical modelling means setting up a clear representation of a real situation before calculating. For financial problems it helps students identify what is known, choose the right formula and check whether their answer makes sense in context.",
    },
  ],
  "year-8-linear-problems": [
    {
      q: "What kinds of real-life problems use linear relations in Year 8?",
      a: "Common contexts include mobile phone plans, hourly wages, taxi fares, savings accounts and distance-time problems. Students write an equation, solve it, and interpret the answer in plain language.",
    },
    {
      q: "How is this different from just solving linear equations?",
      a: "Solving equations is one step in the process. In real-life problems students also need to define variables, build the equation from a description, and explain what the answer means in context. That full cycle is what these worksheets practise.",
    },
    {
      q: "What does it mean to compare two linear models?",
      a: "Students might compare two phone plans, say Plan A costs $20 plus $0.10 per text and Plan B costs $5 plus $0.30 per text. They find the number of texts where both plans cost the same, then decide which is cheaper above or below that point.",
    },
  ],
  "year-8-speed-distance-time": [
    {
      q: "What formula do Year 8 students need to know for speed, distance and time?",
      a: "Students need to know speed = distance ÷ time, and be able to rearrange it to find distance = speed × time or time = distance ÷ speed. A formula triangle is a handy memory aid for the rearrangements.",
    },
    {
      q: "How do you convert between km/h and m/s in Year 8?",
      a: "To convert km/h to m/s, divide by 3.6. To go from m/s to km/h, multiply by 3.6. Knowing why this works (1 km = 1000 m, 1 hour = 3600 s) helps students apply it confidently rather than just memorising the rule.",
    },
    {
      q: "What kinds of word problems come up in Year 8 speed, distance and time?",
      a: "Common problems include finding travel time for a road trip, calculating average speed from a race result, and two-stage journeys where speed or direction changes partway. Distance-time graphs are also covered at this level.",
    },
  ],
  "year-8-quadrilaterals": [
    {
      q: "Why do Year 8 students use congruent triangles to study quadrilaterals?",
      a: "Drawing a diagonal splits any quadrilateral into two triangles. If those triangles are congruent, their matching sides and angles must be equal, which is exactly how we prove that opposite sides or angles of a parallelogram are always equal.",
    },
    {
      q: "What is the difference between a rhombus and a square in Year 8 geometry?",
      a: "Both have four equal sides and diagonals that bisect each other at right angles. A square also has four right angles, so it is a special type of rhombus. Students practise identifying which extra property makes the difference.",
    },
    {
      q: "How do students find unknown angles in quadrilateral problems?",
      a: "The interior angles of any quadrilateral add to 360 degrees. For special quadrilaterals like parallelograms or kites, extra properties such as equal opposite angles or a line of symmetry let students set up simple equations to solve for the unknown angle.",
    },
  ],
  "year-8-venn-diagrams": [
    {
      q: "How do you fill in a Venn diagram from totals?",
      a: "Start with the overlap, then subtract it from each total. If 28 students have a dog, 19 have a cat and 8 have both, put 8 in the overlap, 28 − 8 = 20 in dog only and 19 − 8 = 11 in cat only. Whatever is left of the total goes outside both circles: 50 − 39 = 11 have neither.",
    },
    {
      q: "How do you find the overlap in a Venn diagram if it isn't given?",
      a: "Add the two circle totals and compare with the number of people in at least one circle. If 20 chose art, 17 chose drama and 28 of the class chose at least one, then 20 + 17 = 37 is 9 more than 28, so 9 people were counted twice. That's the overlap.",
    },
    {
      q: "What is the difference between 'and' and 'or' in a Venn diagram?",
      a: "'A and B' is only the overlap, where both are true. 'A or B' is everything inside either circle, counting the overlap once. 'Not A' is everything outside circle A, including the region outside both circles.",
    },
    {
      q: "How is a two-way table related to a Venn diagram?",
      a: "They show the same four groups. The overlap, A only, B only and neither in a Venn diagram are the four inside cells of a two-way table. The table also shows row and column totals, which makes it easier to fill in missing values and to check that everything adds to the grand total.",
    },
  ],
  "year-8-complementary-events": [
    {
      q: "What is a complementary event in Year 8 maths?",
      a: "A complementary event is everything that can happen apart from the event you are looking at. For example, if the probability of rolling a 6 is 1/6, the complementary event is not rolling a 6, which has a probability of 5/6. The two probabilities always add to 1.",
    },
    {
      q: "How do students use the complement rule to solve problems?",
      a: "Students rearrange the rule P(not A) = 1 minus P(A). If a problem gives the probability of an event happening, they subtract it from 1 to find the probability of it not happening. This is often quicker than listing every other outcome.",
    },
    {
      q: "Why do complementary events add to 1 and not 100?",
      a: "Probability is measured on a scale from 0 to 1, where 1 means certain. When you write probability as a percentage it adds to 100%, but as a decimal or fraction it adds to 1. Both are correct, just different ways of expressing the same idea.",
    },
  ],
  "year-9-measurement-error": [
    {
      q: "What is the difference between absolute error and percentage error?",
      a: "Absolute error is the raw difference between the measured value and the true value, in the original units. Percentage error expresses that gap as a percentage of the true value, making it easier to judge how significant the error actually is.",
    },
    {
      q: "Why do we use relative error instead of just absolute error?",
      a: "An absolute error of 2 cm sounds small when measuring a room but huge when measuring a bolt. Relative error divides the absolute error by the true value, giving a sense of the error in proportion to what is being measured.",
    },
    {
      q: "How do I calculate percentage error in Year 9 maths?",
      a: "Divide the absolute error by the true value, then multiply by 100. For example, if the true length is 50 cm and the measured length is 53 cm, the absolute error is 3 cm, and the percentage error is 3 ÷ 50 × 100 = 6%.",
    },
  ],
  "year-9-direct-proportion": [
    {
      q: "What is direct proportion and how is it taught in Year 9?",
      a: "Two quantities are in direct proportion when they increase or decrease at the same rate, written as y = kx where k is the constant of proportionality. In Year 9, students move beyond simple ratio to set up and solve these equations in practical contexts like speed, fuel consumption and ingredient scaling.",
    },
    {
      q: "How are rates different from ratios at Year 9 level?",
      a: "A ratio compares two quantities of the same kind, such as 3 : 1. A rate compares quantities of different kinds, such as 60 km per hour or $4.50 per kilogram. Year 9 students work with both, including converting between units and choosing the most useful form for a given problem.",
    },
    {
      q: "What kinds of scale problems appear in Year 9 maths?",
      a: "Students read and apply scale ratios on maps and technical drawings, calculate real distances or dimensions from scaled measurements, and work backwards to find what scale was used. Problems often involve unit conversion as an extra step.",
    },
  ],
  "year-9-enlargements": [
    {
      q: "What stays the same and what changes when you enlarge a shape?",
      a: "Angles and the overall shape (similarity) are preserved under an enlargement. Side lengths change by the scale factor, and area changes by the square of the scale factor, so a scale factor of 3 makes the area 9 times larger.",
    },
    {
      q: "What is a scale factor less than 1 called, and how does it work?",
      a: "A scale factor between 0 and 1 produces a reduction: the image is smaller than the original but still similar. For example, a scale factor of 0.5 halves every side length and reduces the area to one quarter of the original.",
    },
    {
      q: "How do students find the centre of enlargement from a diagram?",
      a: "Draw straight lines through each pair of matching vertices on the original and image shapes. The lines all meet at a single point, which is the centre of enlargement. If the image is on the same side as the original, the scale factor is positive.",
    },
  ],
  "year-9-comparing-data": [
    {
      q: "What does it mean for a distribution to be skewed or symmetric?",
      a: "A symmetric distribution has data spread roughly evenly around the centre, like a hill. A skewed distribution has a longer tail on one side, pulling the mean away from the median. Students need to spot this from stem-and-leaf plots and box plots.",
    },
    {
      q: "What is a bi-modal distribution and how do students identify one?",
      a: "Bi-modal means the data has two distinct peaks or clusters rather than one. On a dot plot or histogram it looks like two humps. Students learn to recognise this pattern and explain what it might mean in context.",
    },
    {
      q: "How are back-to-back stem-and-leaf plots different from ordinary ones?",
      a: "A back-to-back plot shares one central stem column, with one data set reading left and the other reading right. This layout makes it easy to compare two groups at a glance, and Year 9 students are expected to draw and interpret them.",
    },
  ],
  "year-8-factorising": [
    {
      q: "What kind of factorising is in Year 8?",
      a: "Year 8 factorising is taking out a common factor from linear expressions, like 12x + 18 = 6(2x + 3). Factorising quadratics such as x² + 5x + 6 comes later, in Year 9 and Year 10.",
    },
    {
      q: "What does 'factorise fully' mean?",
      a: "It means taking out the highest common factor, so nothing inside the brackets shares a factor any more. 24n + 36 = 6(4n + 6) is factorised, but not fully, because 4n and 6 still share 2. Fully factorised, it is 12(2n + 3).",
    },
    {
      q: "How can my child check a factorising answer at home?",
      a: "Expand the brackets. Multiplying the outside term by each term inside should give back the original expression exactly. If it does, and the bracket has no common factor left, the answer is right.",
    },
  ],
  "year-10-quadratic-formula": [
    {
      q: "When should you use the quadratic formula instead of factorising?",
      a: "Use it when the quadratic doesn't factorise neatly, or when the question asks for exact surd answers or answers to 2 decimal places. A quick test is the discriminant b² − 4ac: if it's a perfect square (like 49), the quadratic factorises; if it isn't (like 28), use the formula.",
    },
    {
      q: "What does the discriminant tell you?",
      a: "The discriminant is b² − 4ac, the part under the square root. If it's positive there are two solutions, if it's zero there is one, and if it's negative there are no real solutions because you can't take the square root of a negative number. For 3x² − 2x + 5 = 0 it is −56, so there are no solutions.",
    },
    {
      q: "Why does my child get the right method but the wrong answer?",
      a: "Usually it's the signs. When b is negative, −b becomes positive, and b² is always positive, so (−5)² is 25, not −25. Writing a, b and c in brackets when substituting, and working out the discriminant as a separate step, fixes most of these errors.",
    },
  ],
  "year-8-gradient": [
    {
      q: "How do you find the gradient of a line in Year 8?",
      a: "Pick two points on the line and work out rise ÷ run. The rise is how far the line goes up (or down) between the points, and the run is how far it goes across. For a line through (0, −2) and (3, 4), the rise is 6 and the run is 3, so the gradient is 6 ÷ 3 = 2.",
    },
    {
      q: "How can you tell if a gradient is positive or negative?",
      a: "Read the graph from left to right, like reading a sentence. If the line goes uphill, the gradient is positive. If it goes downhill, the gradient is negative. A flat line has gradient 0, and a vertical line's gradient is undefined because the run is 0.",
    },
    {
      q: "Why does my child keep getting the sign of the gradient wrong?",
      a: "Usually the subtraction is done in a different order on the top and the bottom. For (2, 7) and (6, 3), the rise is 3 − 7 = −4 and the run is 6 − 2 = 4, giving −1. Writing the change in y and the change in x on separate lines, then checking whether the line goes up or down, catches most of these.",
    },
  ],
  "year-7-order-of-operations": [
    {
      q: "What is the order of operations in Year 7?",
      a: "Brackets first, then powers (like 3²), then multiplication and division working left to right, then addition and subtraction working left to right. Many schools call it BODMAS or BIDMAS. For 4 + 6 × (9 − 5), the bracket gives 4, then 6 × 4 = 24, then 4 + 24 = 28.",
    },
    {
      q: "Do you always multiply before you divide?",
      a: "No. Multiplication and division have the same priority, so you do whichever comes first reading left to right. 24 ÷ 4 × 2 is 6 × 2 = 12. Multiplying first gives 24 ÷ 8 = 3, which is wrong. Addition and subtraction work the same way: 15 − 5 + 3 is 13, not 7.",
    },
    {
      q: "Why does my child get a different answer from the calculator?",
      a: "Scientific calculators follow the order of operations, so the usual cause is a missing bracket when typing. For (6 + 18) ÷ (11 − 3), typing 6 + 18 ÷ 11 − 3 gives about 4.64 instead of 3. Writing each step on a new line, then checking with brackets on the calculator, catches this.",
    },
  ],
  "year-9-surds": [
    {
      q: "What is a surd in Year 9 maths?",
      a: "A surd is a square root (or other root) that can't be simplified to a whole number or fraction, so its decimal goes on forever without repeating. √2, √20 and √51 are surds. √49 is not, because it equals 7, and √(9/16) is not, because it equals 3/4.",
    },
    {
      q: "How do you simplify a surd?",
      a: "Find the largest perfect square that divides the number under the root, split the root into two, and take the square root of the perfect square. For √72, the largest square factor is 36, so √72 = √36 × √2 = 6√2. If the number left under the root still has a square factor, keep going.",
    },
    {
      q: "Is a recurring decimal rational or irrational?",
      a: "Rational. Any decimal that repeats can be written as a fraction, for example 0.363636... = 36/99 = 4/11. Irrational numbers are the decimals that never end and never settle into a repeating pattern, like π and √2.",
    },
  ],
  "year-9-similar-triangles": [
    {
      q: "How do you know if two triangles are similar?",
      a: "Two triangles are similar if their matching angles are equal (AAA, and two equal angles are enough because the third must match too), or if all three pairs of matching sides are in the same ratio (SSS). Sides 5, 8, 10 and 7.5, 12, 15 are similar, because every ratio is 1.5.",
    },
    {
      q: "What is the difference between similar and congruent triangles?",
      a: "Congruent triangles are exactly the same shape and size. Similar triangles are the same shape but can be a different size: the angles are equal and every side is multiplied by the same scale factor. Congruent triangles are similar triangles with a scale factor of 1.",
    },
    {
      q: "Why does my child keep getting similar triangle questions wrong?",
      a: "Usually the sides are matched wrongly. Redrawing both triangles the same way round, then labelling the sides opposite each equal angle, fixes most errors. The other common slip is adding the difference between two sides instead of multiplying by the scale factor.",
    },
  ],
  "year-9-venn-diagrams-probability": [
    {
      q: "What is the difference between inclusive or and exclusive or in probability?",
      a: "Inclusive or means at least one of the events occurs, including both at once. Exclusive or means exactly one of the two events occurs, not both. Year 9 students need to recognise which version a question is asking about before they calculate.",
    },
    {
      q: "How do Venn diagrams and two-way tables show the same information differently?",
      a: "A two-way table arranges counts into rows and columns by category, making totals easy to read. A Venn diagram shows the same counts as overlapping circles, which makes the and region (the intersection) very visible. Students often find it helpful to convert between the two.",
    },
    {
      q: "What does relative frequency mean and why is it used to estimate probability?",
      a: "Relative frequency is the number of times an outcome occurs divided by the total number of trials or observations. Because we rarely know true theoretical probabilities from real data, relative frequency gives a practical estimate based on what was actually collected.",
    },
  ],
  "year-9-sampling-methods": [
    {
      q: "What are the main sampling methods in Year 9 maths?",
      a: "Simple random sampling gives everyone the same chance of being chosen. Systematic sampling picks every kth person from a list after a random start. Stratified sampling splits the population into groups, such as year levels, and samples each group in proportion to its size. Convenience sampling asks whoever is easiest to reach, which is quick but often biased.",
    },
    {
      q: "How do you work out a stratified sample?",
      a: "Divide each group's size by the population size and multiply by the sample size, then round. For a club with 120 juniors, 200 seniors and 80 veterans (400 members) and a sample of 30, take 120 ÷ 400 × 30 = 9 juniors, 15 seniors and 6 veterans. Check the numbers add to the sample size, then choose people at random within each group.",
    },
    {
      q: "Does a bigger sample remove bias?",
      a: "No. A bigger random sample gives a more reliable estimate because it varies less from sample to sample, but if the method is biased, such as surveying gym members about exercise, asking more of them just repeats the same bias. Fix the method first by sampling randomly from the whole population, then make the sample as large as is practical.",
    },
  ],
  "year-9-relative-frequency": [
    {
      q: "How do you calculate relative frequency?",
      a: "Divide the number of times the outcome happened by the total number of trials. If a drawing pin lands point up 95 times in 250 drops, the relative frequency of point up is 95 ÷ 250 = 0.38. Relative frequencies are always between 0 and 1, and the relative frequencies of all the possible outcomes add to 1.",
    },
    {
      q: "What is the difference between relative frequency and probability?",
      a: "Theoretical probability is worked out from equally likely outcomes, like 1/6 for a six on a fair die. Relative frequency comes from what actually happened in an experiment or survey, so it is an estimate of the probability. With more trials the relative frequency usually gets closer to the true probability, but in a small experiment the two are rarely exactly equal.",
    },
    {
      q: "How do you use relative frequency to predict how many times something will happen?",
      a: "Multiply the relative frequency by the number of trials. If a player scores 124 of 160 free throws, the relative frequency is 0.775, so in 75 free throws you would expect about 0.775 × 75 ≈ 58 to go in. It is an estimate, so the real number will usually be a little different.",
    },
  ],
  "year-9-distance-time-graphs": [
    {
      q: "How do you find speed from a distance-time graph?",
      a: "Speed is the gradient of the line: the distance travelled (rise) divided by the time taken (run). If a section goes from 0 km at 0 hours to 30 km at 2 hours, the speed is 30 ÷ 2 = 15 km/h. If the time axis is in minutes, convert to hours first so the answer comes out in km/h.",
    },
    {
      q: "What does a horizontal line on a distance-time graph mean?",
      a: "A horizontal (flat) line means the distance from the start isn't changing, so the person or vehicle has stopped. The length of the flat section along the time axis tells you how long they rested. It does not mean they are travelling at a steady speed.",
    },
    {
      q: "How do you work out average speed from a distance-time graph?",
      a: "Divide the total distance travelled by the total time, including any stops. Don't average the speeds of the separate stages, because the stages usually take different amounts of time. A trip of 60 km that takes 2.5 hours altogether has an average speed of 60 ÷ 2.5 = 24 km/h.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 9 Measurement, VC2M9M05: using mathematical modelling to solve practical problems involving direct proportion, rates, ratio and scale. Distance-time graphs also draw on gradient work from Year 9 Algebra (VC2M9A04) and the Year 8 speed, distance and time content.",
    },
  ],
  "year-8-irrational-numbers": [
    {
      q: "What is an irrational number?",
      a: "An irrational number is a number that can't be written as a fraction of two integers. Its decimal goes on forever without settling into a repeating pattern. π = 3.14159... and √2 = 1.41421... are the best-known examples. Numbers like 0.75, −5 and 0.333... are rational, because they equal 3/4, −5/1 and 1/3.",
    },
    {
      q: "Is the square root of every number irrational?",
      a: "No. The square root of a perfect square is a whole number, so it's rational: √49 = 7 and √144 = 12. Some decimals have rational roots too, like √0.25 = 0.5. The square root of a whole number that isn't a perfect square, such as √2, √12 or √50, is irrational.",
    },
    {
      q: "Is π equal to 22/7?",
      a: "No. 22/7 = 3.142857... is a little bigger than π = 3.141592..., and 3.14 is a little smaller. Both are handy approximations, but π is irrational, so no fraction or terminating decimal is exactly equal to it. That's why an exact answer leaves π in, like a circumference of 14π m.",
    },
    {
      q: "How do you estimate a square root without a calculator?",
      a: "Find the perfect squares on either side. For √20, 16 < 20 < 25, so √20 is between 4 and 5. Then square decimals to narrow it down: 4.4² = 19.36 and 4.5² = 20.25, so √20 is between 4.4 and 4.5. Squaring the halfway value 4.45 gives 19.8025, which is under 20, so √20 rounds to 4.5.",
    },
  ],
  "year-7-nets-3d-objects": [
    {
      q: "What is a net in maths?",
      a: "A net is a flat 2D shape that can be folded along its edges to make a 3D object, like a cereal box cut open and laid flat. The net of a cube is 6 squares, the net of a triangular prism is 2 triangles and 3 rectangles, and the net of a cylinder is 2 circles and a rectangle.",
    },
    {
      q: "How many nets does a cube have?",
      a: "A cube has 11 different nets, not counting ones that are just rotations or reflections of each other. Not every arrangement of 6 squares works: a 2 by 3 rectangle of squares, for example, won't fold into a cube. To test a net, imagine folding it and check that every face is covered exactly once.",
    },
    {
      q: "What is Euler's formula for 3D shapes?",
      a: "For any polyhedron (a solid with flat faces and straight edges), faces + vertices − edges = 2, written F + V − E = 2. A cube has 6 faces, 8 vertices and 12 edges, and 6 + 8 − 12 = 2. It's a quick way to check your counting, or to find a missing count.",
    },
    {
      q: "What is the difference between a prism and a pyramid?",
      a: "A prism has two identical, parallel ends joined by rectangles, so it has the same cross-section all the way through. A pyramid has one base and triangular faces that meet at a single point, the apex. Both are named after their base or cross-section, such as a hexagonal prism or a square-based pyramid.",
    },
  ],
  "year-10-common-factors": [
    {
      q: "What does 'taking out a common factor' actually mean?",
      a: "It means rewriting an expression as a product by dividing every term by the highest common factor and placing that factor outside a pair of brackets. For example, 6x² + 9x becomes 3x(2x + 3).",
    },
    {
      q: "How do students find the highest common factor of algebraic terms?",
      a: "Find the HCF of the coefficients first, then include any variables that appear in every term, using the lowest power of each. For 4x³ and 6x², the HCF is 2x².",
    },
    {
      q: "Why do teachers ask students to 'check by expanding'?",
      a: "Expanding the brackets after factorising multiplies everything back out, so the result should match the original expression exactly. It is a quick, reliable way to catch errors in the factorised form.",
    },
  ],
  "year-10-index-laws": [
    {
      q: "What index laws do Year 10 students need to know for algebra?",
      a: "Students work with the product law, quotient law, power of a power law, zero index and negative index rules. They apply these to algebraic terms with pronumerals and coefficients, not just numbers.",
    },
    {
      q: "What is the difference between the product law and the power law?",
      a: "The product law applies when multiplying two terms with the same base: you add the indices. The power law applies when a power is raised to another power: you multiply the indices. Mixing these up is one of the most common errors at Year 10.",
    },
    {
      q: "Why do students lose marks simplifying index expressions in algebra?",
      a: "The most frequent mistakes are forgetting to apply the index law to the coefficient as well as the pronumeral, and subtracting indices in the wrong order when dividing. Worked solutions make these slip-ups easy to catch and correct.",
    },
  ],
  "year-10-rearranging-formulas": [
    {
      q: "What is the difference between substituting into a formula and rearranging it?",
      a: "Substituting means replacing variables with known numbers to calculate one remaining unknown. Rearranging means using algebraic steps to rewrite the formula so a different variable is by itself on one side, before any numbers are plugged in.",
    },
    {
      q: "Why does Year 10 maths use formulas from science and other subjects?",
      a: "The Australian Curriculum expects students to apply algebra in real contexts, not just abstract exercises. Formulas from physics, geometry and finance give purpose to rearrangement and help students see why the skill matters beyond the maths classroom.",
    },
    {
      q: "My child can substitute numbers fine but freezes when asked to rearrange. What usually helps?",
      a: "The most common fix is treating rearrangement like a balance scale: whatever operation undoes a term on one side must be applied to the other. Practising with simple formulas first, then checking by substituting back in, builds that instinct steadily.",
    },
  ],
  "year-10-equations-with-fractions": [
    {
      q: "What does 'clearing the fractions' mean and why do we do it?",
      a: "Clearing the fractions means multiplying every term on both sides by the lowest common denominator so no fraction signs remain. It turns a harder-looking equation into a straightforward linear one that is much easier to solve.",
    },
    {
      q: "What mistakes do Year 10 students commonly make with algebraic fraction equations?",
      a: "The most common errors are forgetting to multiply every term (not just the fraction terms) by the LCD, and making sign errors when the numerator contains more than one term. Checking the answer by substituting it back in catches both mistakes quickly.",
    },
    {
      q: "Are algebraic fraction equations in the Year 10 curriculum?",
      a: "Yes, solving linear equations involving simple algebraic fractions is part of Year 10 in the Australian Curriculum, so it is fair game in school assessments and end-of-year exams. In WA it sits in the optional Year 10 content.",
    },
  ],
  "year-10-parabolas-circles-exponentials": [
    {
      q: "What are the four curve types students need to know in Year 10?",
      a: "Students study parabolas (y = ax² + bx + c), circles (x² + y² = r²), hyperbolas (y = k/x) and exponentials (y = aˣ). Each has a distinct shape and set of key features to identify and sketch.",
    },
    {
      q: "What key features should my child be able to identify for each curve?",
      a: "For parabolas: turning point, axis of symmetry and intercepts. For circles: centre and radius. For hyperbolas: asymptotes. For exponentials: the horizontal asymptote and whether the curve shows growth or decay.",
    },
    {
      q: "How do students connect the equation of a curve to its graph?",
      a: "They learn to read values directly from the equation, such as the radius from x² + y² = r², and to use those values to plot key points and features. Worked examples on every worksheet show this process in full.",
    },
  ],
  "year-10-inverse-proportion": [
    {
      q: "What is the difference between direct and inverse proportion?",
      a: "In direct proportion, two quantities increase or decrease together at a constant ratio, written as y = kx. In inverse proportion, one quantity increases as the other decreases, written as y = k ÷ x. Both relationships involve a constant k called the constant of proportionality.",
    },
    {
      q: "How does scaling work with area and volume in Year 10?",
      a: "When lengths are scaled by a factor, area scales by the factor squared and volume scales by the factor cubed. For example, doubling the side length of a shape makes its area 4 times larger and its volume 8 times larger. This is a common source of errors, so it gets plenty of practice in these worksheets.",
    },
    {
      q: "What kinds of real-world problems involve proportion at Year 10 level?",
      a: "Typical problems include speed and travel time (inverse), unit pricing and recipe scaling (direct), shadows and similar figures (direct), and pressure or electrical resistance (inverse). The Australian Curriculum emphasises setting up a model first, then solving it.",
    },
  ],
  "year-10-geometric-reasoning": [
    {
      q: "What is deductive reasoning in Year 10 geometry?",
      a: "Deductive reasoning means building a logical argument from known facts and theorems to reach a conclusion that must be true. In Year 10 geometry, students chain together angle rules, congruence tests and side properties in a structured proof rather than just stating an answer.",
    },
    {
      q: "What are the four triangle congruence tests students need to know?",
      a: "The four tests are SSS (three sides equal), SAS (two sides and the included angle equal), AAS (two angles and a corresponding side equal) and RHS (right angle, hypotenuse and one other side equal). Students need to state which test they are using and show that all required conditions are met.",
    },
    {
      q: "How is a geometry proof different from just solving for a missing angle?",
      a: "Solving for an angle gives a numerical answer, while a proof shows that a general statement is always true. A proof lists each step with a reason, such as a theorem or given information, so the argument holds for any figure that satisfies the starting conditions.",
    },
  ],
  "year-10-networks": [
    {
      q: "What does 'connectedness' mean in a Year 10 networks topic?",
      a: "A network is connected if you can travel from any vertex to any other vertex by following edges. If one or more vertices are isolated or unreachable, the network is disconnected. Students are asked to identify and explain this property in real-world diagrams such as road or communication networks.",
    },
    {
      q: "What is the difference between a path, a trail and a walk in a network?",
      a: "A walk is any route through the network where edges and vertices can be repeated. A trail repeats vertices but not edges. A path repeats neither vertices nor edges. Year 10 students need to distinguish these when describing routes through practical networks.",
    },
    {
      q: "Do Year 10 students need to solve shortest-path algorithms like Dijkstra's?",
      a: "The curriculum focus at Year 10 is on interpreting and describing networks rather than applying formal algorithms. Students work with weighted networks to compare path lengths and reason about efficiency, but full algorithmic methods are more typical of further study.",
    },
  ],
  "year-10-scatterplots": [
    {
      q: "What does 'line of good fit' mean in Year 10 maths?",
      a: "A line of good fit (sometimes called a trend line) is a straight line drawn through a scatterplot so that it sits as close as possible to all the data points. In Year 10 students draw this line by eye, balancing the points above and below it roughly equally.",
    },
    {
      q: "How do students describe the association between two variables in a scatterplot?",
      a: "Students comment on three things: direction (positive means both variables increase together, negative means one rises as the other falls), form (whether the pattern looks roughly linear or curved), and strength (how tightly the points cluster around the line).",
    },
    {
      q: "What is the difference between correlation and causation at Year 10 level?",
      a: "Correlation means two variables tend to move together in the data. Causation means one variable actually causes the change in the other. A scatterplot can show correlation, but students need to reason carefully before concluding that one variable causes another.",
    },
  ],
  "year-10-two-way-tables": [
    {
      q: "What is a two-way table in Year 10 maths?",
      a: "A two-way table displays data for two categorical variables at the same time, with one variable across the rows and the other across the columns. Each cell shows how many data values fall into both categories. Students use the totals to spot patterns and discuss possible relationships.",
    },
    {
      q: "How do students decide if two variables are related using a two-way table?",
      a: "They compare percentages across rows or columns. If the percentage breakdown looks similar for every group, the variables are probably not related. If the percentages differ noticeably between groups, that suggests a possible relationship between the two variables.",
    },
    {
      q: "What is the difference between a joint frequency and a marginal frequency?",
      a: "A joint frequency is the count in a single cell inside the table, representing one combination of both categories. A marginal frequency is a row or column total, representing all values for just one category regardless of the other variable.",
    },
  ],
  "year-10-tree-diagrams": [
    {
      q: "What is a tree diagram and why does Year 10 use them?",
      a: "A tree diagram maps every possible outcome of a multi-step experiment as branches, making it easy to list the sample space and read off probabilities. At Year 10, students use them for two- and three-step experiments where tracking outcomes mentally becomes unreliable.",
    },
    {
      q: "How do you find the probability of a combined outcome from a tree diagram?",
      a: "Multiply the probabilities along each branch that leads to the outcome you want. If more than one path gives that outcome, add those products together. This is the foundation of the multiplication and addition rules for probability.",
    },
    {
      q: "How do students show that two events are independent?",
      a: "Two events A and B are independent if P(A and B) equals P(A) × P(B). Students calculate each side separately and compare them. If the values match, the events do not influence each other.",
    },
  ],
  "year-10-logarithmic-scales": [
    {
      q: "What are logarithmic scales and why do Year 10 students study them?",
      a: "A logarithmic scale spaces values by equal multiples rather than equal additions, so each step up represents ten times (or another fixed multiple) the previous value. Year 10 students study them because many real measurements, from earthquake strength to sound loudness, span ranges too wide to show usefully on a normal linear scale.",
    },
    {
      q: "How do I help my child understand the difference between a log scale and a normal scale?",
      a: "A helpful starting point is the Richter scale: a magnitude 6 earthquake is not twice as strong as a magnitude 3, it is one thousand times stronger. Practising with concrete examples like this, then moving to reading values off a printed log scale, builds the intuition quickly.",
    },
    {
      q: "What kinds of real-world contexts appear in Year 10 log scale problems?",
      a: "The Australian Curriculum emphasises applied contexts, so problems typically involve the Richter scale for earthquakes, decibels for sound intensity, pH for acids and bases, and sometimes astronomical distances or population data that spans many orders of magnitude.",
    },
  ],
  "year-10a-surds": [
    {
      q: "What is the difference between a rational and an irrational number?",
      a: "A rational number can be written as a fraction of two integers, such as 3/4 or 2. An irrational number, like √2 or √5, cannot be expressed as an exact fraction and its decimal expansion goes on forever without repeating.",
    },
    {
      q: "How do fractional indices connect to surds?",
      a: "A fractional index is just another way to write a root. For example, x^(1/2) means √x, and x^(1/3) means ³√x. More generally, x^(m/n) means the nth root of x, raised to the power m. Switching fluently between both forms is a key skill for senior maths.",
    },
    {
      q: "Why do students need to learn surds in Year 10A and not just use a calculator?",
      a: "Leaving answers in surd form gives an exact value, which is essential in higher maths where rounding errors accumulate. Year 12 exams regularly require exact surd answers, and the algebraic reasoning practised here underpins work with functions and calculus.",
    },
  ],
  "year-10a-logarithms": [
    {
      q: "What exactly is a logarithm and how is it related to a power?",
      a: "A logarithm answers the question: what power do I raise the base to in order to get this number? For example, log base 2 of 8 equals 3 because 2³ = 8. It is simply another way of writing an index (exponential) statement.",
    },
    {
      q: "How do the three log laws work and when do students need to use them?",
      a: "The product law combines two logs with the same base by adding them, the quotient law subtracts them, and the power law brings a power out to the front as a multiplier. Students use them to simplify expressions, solve log equations and evaluate quantities that would otherwise be awkward to compute.",
    },
    {
      q: "Why do Year 10A students study logarithmic scales like the Richter scale?",
      a: "Logarithmic scales compress very large ranges of values into manageable numbers. The curriculum asks students to see logs in real contexts, and the Richter scale, decibel scale and pH scale are the three most common examples. Understanding why each whole-number step represents a tenfold change is a key skill.",
    },
  ],
  "year-10-graphical-solutions": [
    {
      q: "How do you solve an equation graphically?",
      a: "Draw a graph for each side of the equation on the same axes and find where they meet. The x-coordinate of each meeting point is a solution. To solve x² = x + 2, graph y = x² and y = x + 2: they meet at (−1, 1) and (2, 4), so x = −1 or x = 2.",
    },
    {
      q: "Why are the x-intercepts the solutions of an equation?",
      a: "The x-axis is the line y = 0. So where the graph of y = x² − 2x − 3 crosses the x-axis, x² − 2x − 3 equals 0. That only works when the equation equals zero. For x² − 2x − 3 = 5 you draw the line y = 5 instead and read where it meets the curve.",
    },
    {
      q: "How can a graph tell you how many solutions an equation has?",
      a: "Count the points where the graphs meet. A horizontal line can cross a parabola twice, touch it once at the turning point, or miss it completely. For y = x² − 2x − 3, whose lowest point is (1, −4), the equation x² − 2x − 3 = 5 has two solutions, = −4 has one and = −6 has none.",
    },
    {
      q: "What is guess, check and refine?",
      a: "It is a systematic way to narrow down a solution using a calculator. For 2^x = 10, the graph shows the answer is between 3 and 4. Testing 3.3 (too small) and 3.4 (too big), then 3.32 and 3.33, then 3.325, traps the solution between 3.32 and 3.325, so x ≈ 3.32 to 2 decimal places.",
    },
  ],
  "year-8-3d-coordinates": [
    {
      q: "How do you plot a point with 3D coordinates?",
      a: "Start at the origin and follow the coordinates in order. For (4, 2, 5), move 4 units along the x-axis, then 2 units in the y direction, then 5 units up in the z direction. The order is always (x, y, z), so (4, 2, 5) and (2, 4, 5) are different points.",
    },
    {
      q: "How can you tell which plane a 3D point lies in?",
      a: "Look for a zero coordinate. If z = 0 the point is in the xy-plane, if y = 0 it is in the xz-plane, and if x = 0 it is in the yz-plane. If two coordinates are zero, such as (0, 3, 0), the point lies on an axis, in this case the y-axis.",
    },
    {
      q: "How do you find the midpoint of two points in 3D?",
      a: "Average each coordinate separately: add the two x-coordinates and halve, then do the same for y and z. The midpoint of (−2, 6, 1) and (4, 0, 9) is (1, 3, 5).",
    },
    {
      q: "Where are 3D coordinates used in real life?",
      a: "Anywhere a position needs a height as well as a place on the ground: drone and aircraft flight paths, 3D printing and computer games, architects' models of buildings, and warehouse robots that pick items from high shelves. In each case the z-coordinate usually measures height.",
    },
  ],
  "year-10-angles-of-elevation-depression": [
    {
      q: "What is the difference between an angle of elevation and an angle of depression?",
      a: "Both are measured from the horizontal. An angle of elevation is measured upwards, from the horizontal to something above you, like the top of a tree. An angle of depression is measured downwards, from the horizontal to something below you, like a boat seen from a cliff top.",
    },
    {
      q: "Is the angle of elevation equal to the angle of depression?",
      a: "Yes, when two people look at each other. The horizontal lines at the top and the bottom are parallel, so the angle of depression from the top and the angle of elevation from the bottom are alternate angles and are equal. That is why you can move an angle of depression into the bottom corner of the triangle.",
    },
    {
      q: "How do you know whether to use sin, cos or tan?",
      a: "Label the sides from the angle you are using: opposite, adjacent and hypotenuse. Use tan when the question involves the height and the horizontal distance, sin when it involves the height and a sloping length such as a string or ladder, and cos when it involves the horizontal distance and a sloping length.",
    },
    {
      q: "Why do some questions give the person's eye height?",
      a: "The angle is measured from the observer's eyes, not from the ground, so the right-angled triangle only reaches the part of the object above eye level. Work out that part with trigonometry, then add the eye height to get the full height.",
    },
  ],
  "year-9-histograms": [
    {
      q: "What is the difference between a histogram and a column graph?",
      a: "A histogram displays numerical data grouped into class intervals, such as 10 to less than 20 minutes, so the bars touch with no gaps. A column graph displays categories, such as favourite sports, so the columns are separated by gaps. The horizontal axis of a histogram is a number line; the horizontal axis of a column graph is a list of categories.",
    },
    {
      q: "How do you draw a frequency polygon?",
      a: "Find the centre of each class by averaging its ends (the centre of 10 to less than 20 is 15). Plot the point (class centre, frequency) for every class and join the points with straight lines. Many teachers also close the polygon by joining it to the horizontal axis at the centre of an empty class on each side.",
    },
    {
      q: "How do you estimate the mean from a histogram?",
      a: "Multiply each class centre by its frequency, add these products, then divide by the total frequency. For classes 0 to less than 4, 4 to less than 8, 8 to less than 12 and 12 to less than 16 with frequencies 3, 7, 6 and 4, the products add to 164 and the total frequency is 20, so the mean is about 164 ÷ 20 = 8.2. It is only an estimate because the exact values in each class are unknown.",
    },
    {
      q: "What does skewed mean on a histogram?",
      a: "A skewed histogram has its data bunched up on one side and a long tail on the other. The skew is named after the tail: a tail stretching to the right, towards larger values, is positively skewed; a tail to the left is negatively skewed. Commute times are often positively skewed, because most trips are short and a few are much longer.",
    },
  ],
  "year-10a-rates-of-change": [
    {
      q: "How do you find the average rate of change?",
      a: "Divide the change in the output by the change in the input: (f(b) − f(a)) ÷ (b − a). For f(x) = x² from x = 1 to x = 4, that is (16 − 1) ÷ (4 − 1) = 15 ÷ 3 = 5. Always subtract in the same order on the top and the bottom, and give units if the question has them.",
    },
    {
      q: "Is the average rate of change the same as the gradient?",
      a: "It is the gradient of the straight line (the chord) joining two points on the graph. For a straight-line graph it equals the gradient everywhere. For a curve it depends on which two points you choose, which is why the interval matters.",
    },
    {
      q: "What does a negative rate of change mean?",
      a: "The quantity is decreasing as the input increases. A water tank going from 1200 L to 950 L in 5 minutes has an average rate of change of −50 L per minute: it loses 50 litres each minute on average.",
    },
    {
      q: "What is a limiting value of the average rate of change?",
      a: "It is the number the average rate settles on as the interval gets smaller and smaller. For f(x) = x² starting at x = 3, the average rate over [3, 3 + h] is 6 + h, which gives 7, 6.1, 6.01 and 6.001 for h = 1, 0.1, 0.01 and 0.001. As h shrinks towards 0 the rate approaches 6, the instantaneous rate of change at x = 3.",
    },
  ],
  "year-10a-polynomial-graphs": [
    {
      q: "How do you find the x-intercepts of a polynomial graph?",
      a: "Factorise the polynomial, then set each factor equal to zero. For y = (x + 2)(x − 1)(x − 3), the intercepts are x = −2, x = 1 and x = 3. Notice each intercept has the opposite sign to the number in its bracket. If the polynomial isn't factorised, take out any common factor first, then factorise what is left.",
    },
    {
      q: "How do you know which way the ends of a polynomial graph point?",
      a: "Look at the leading term, the highest power of x with its coefficient. A positive cubic goes from bottom left to top right and a negative cubic from top left to bottom right. Even powers such as x⁴ have both ends pointing the same way: both up when the coefficient is positive, both down when it is negative.",
    },
    {
      q: "What does a squared factor do to a polynomial graph?",
      a: "A squared factor such as (x − 2)² gives a repeated root. The graph touches the x-axis at x = 2 and turns back, instead of crossing. A cubed factor such as (x − 2)³ makes the graph cross the axis with a flat point of inflection, like y = x³ at the origin.",
    },
    {
      q: "How do you find the equation of a cubic from its graph?",
      a: "Write one factor for each x-intercept, squaring it if the graph touches the axis there, and put a in front: for example y = a(x + 1)(x − 3)². Then substitute one more point, usually the y-intercept, to find a. If the graph cuts the y-axis at 18, then 18 = a × 1 × 9, so a = 2.",
    },
  ],
  "year-10a-hyperbolas": [
    {
      q: "How do you find the asymptotes of a hyperbola?",
      a: "Write the equation as y = a/(x − h) + k. The vertical asymptote is x = h, the value that would make the denominator zero, and the horizontal asymptote is y = k. For y = 2/(x − 3) + 1 the asymptotes are x = 3 and y = 1. Watch the sign: y = 1/(x + 2) has its vertical asymptote at x = −2.",
    },
    {
      q: "What does a negative number on top do to a hyperbola?",
      a: "It reflects the graph in an asymptote. y = 4/x has branches in the first and third quadrants, while y = −4/x has them in the second and fourth. After a shift, think of the quadrants made by the two asymptotes rather than by the axes.",
    },
    {
      q: "How do you find the equation of a hyperbola from its graph?",
      a: "Read the asymptotes from the graph to get h and k, write y = a/(x − h) + k, then substitute one point on the curve to find a. With asymptotes x = 1 and y = −2 and the point (3, 0): 0 = a/2 − 2, so a = 4 and the equation is y = 4/(x − 1) − 2.",
    },
    {
      q: "What is the domain and range of a hyperbola?",
      a: "For y = a/(x − h) + k, x can be any real number except h, and y can be any real number except k. So for y = 2/(x − 3) + 1 the domain is all real x with x ≠ 3, and the range is all real y with y ≠ 1. The excluded values are exactly the asymptotes.",
    },
  ],
  "year-10a-polynomials": [
    {
      q: "What is the remainder theorem and why does it matter at Year 10A?",
      a: "The remainder theorem says that when you divide a polynomial P(x) by (x - a), the remainder equals P(a). It lets students check factors and find remainders quickly without working through full polynomial long division, which is a key skill heading into Methods.",
    },
    {
      q: "How does the factor theorem follow from the remainder theorem?",
      a: "The factor theorem is a special case: if P(a) = 0, the remainder is zero, so (x - a) divides evenly into P(x) and is a factor. Students use this to test candidate values and break a cubic or quartic into linear factors they can then solve.",
    },
    {
      q: "What kinds of problems do these worksheets include?",
      a: "Questions range from identifying polynomial degree and evaluating expressions to polynomial long division, applying both theorems, and fully factorising cubics and quartics to find all real solutions. Every question comes with a worked solution.",
    },
  ],
  "year-10a-exponential-log-equations": [
    {
      q: "What is the inverse relationship between exponential and logarithmic functions?",
      a: "If y = aˣ, then x = logₐy. Each function undoes the other, so applying both in sequence returns you to your starting value. This is why logarithms are the key tool for solving exponential equations.",
    },
    {
      q: "How do you solve an exponential equation like 3ˣ = 20?",
      a: "Take the logarithm of both sides: x = log₃20, which equals log10(20) ÷ log10(3) using the change of base rule. Students then evaluate this on a calculator to get an exact decimal answer.",
    },
    {
      q: "Why do logarithmic equations sometimes produce solutions that must be rejected?",
      a: "The argument of a logarithm must be strictly positive, so any solution that makes the argument zero or negative is undefined and must be discarded. Checking solutions back in the original equation is an essential step at this level.",
    },
  ],
  "year-10a-non-monic-quadratics": [
    {
      q: "What makes a quadratic 'non-monic' and why does it matter?",
      a: "A quadratic is non-monic when the coefficient of x² is not 1, for example 3x² + 10x + 8. It matters because the simple factorising shortcuts from Year 9 no longer work directly, so students need a reliable method like the ac approach.",
    },
    {
      q: "What is the ac method and how does it work?",
      a: "For ax² + bx + c, multiply a × c, then find two numbers that multiply to give ac and add to give b. Split the middle term using those two numbers, then factorise by grouping in pairs. For example, 6x² + 11x + 3 has ac = 18; the pair 9 and 2 works, giving (2x + 3)(3x + 1).",
    },
    {
      q: "When should a student use the quadratic formula instead of factorising?",
      a: "If no whole-number pair satisfies the ac condition, the quadratic may not factorise over the integers. The quadratic formula x = (-b ± √(b² - 4ac)) ÷ 2a always works and is the go-to method for Year 10A and senior maths when factorising fails or feels slow.",
    },
  ],
  "year-10a-function-notation": [
    {
      q: "What is function notation and why does my child need it in Year 10A?",
      a: "Function notation is a precise way to write a rule, such as f(x) = 2x + 3, that makes it clear which variable is the input and which is the output. It is the standard language of senior Mathematical Methods (Mathematics Advanced in NSW), so building fluency now means students spend less time decoding notation and more time on the actual maths.",
    },
    {
      q: "What is the difference between f(x) and y?",
      a: "Both f(x) and y describe the output of a rule for a given input, so f(x) = 2x + 3 and y = 2x + 3 convey the same relationship. Function notation is more powerful because it lets you write f(3) to mean 'the output when x = 3' without needing a separate sentence to explain it.",
    },
    {
      q: "How do students find x when they are given f(x) = some number?",
      a: "They replace f(x) with the given number and then solve the resulting equation for x. For example, if f(x) = 2x + 3 and f(x) = 11, they solve 2x + 3 = 11 to get x = 4. Practising this both ways, evaluating and solving, is one of the most useful skills for Methods.",
    },
  ],
  "year-10a-non-linear-simultaneous-equations": [
    {
      q: "What makes non-linear simultaneous equations different from the linear ones students already know?",
      a: "With two linear equations the graphs are straight lines and there is at most one intersection point. When one equation is a parabola or circle, the graphs can cross at two points, one point (tangent), or not at all, so students need to interpret the discriminant or graph to know how many solutions to expect.",
    },
    {
      q: "Does my child need to solve these algebraically, or is using a graphing app enough?",
      a: "The curriculum explicitly allows graphing tools and guess-check-and-refine with digital technology. Algebraic substitution is also expected for standard linear-quadratic pairs, so ideally students practise both and use technology to check their working.",
    },
    {
      q: "Why does substitution work for a line paired with a parabola but elimination usually does not?",
      a: "Elimination relies on adding or subtracting equations to cancel a variable, which works neatly when both equations are linear. When one equation is quadratic, rearranging the linear equation and substituting into the quadratic gives a single quadratic equation in one variable that can then be solved directly.",
    },
  ],
  "year-10a-pyramids-cones-spheres": [
    {
      q: "What formulas does my student need to know for pyramids, cones and spheres in Year 10A?",
      a: "The key formulas are: volume of a pyramid or cone is (1/3) × base area × height; surface area of a cone is πrl + πr², where l is the slant height; and surface area and volume of a sphere are 4πr² and (4/3)πr³. Students also need Pythagoras' theorem to find slant heights.",
    },
    {
      q: "What is a composite solid and how do students approach those problems?",
      a: "A composite solid is a shape made by combining two or more standard solids, for example a cone sitting on top of a cylinder. Students find the volume or surface area of each part separately, then add or subtract as needed. The trickiest part is working out which faces are internal and should not be included in a surface area calculation.",
    },
    {
      q: "Is this topic in the regular Year 10 curriculum or only for extension students?",
      a: "This content is Year 10A, the optional extension level for students heading toward senior Methods or Specialist maths (called Mathematics Advanced and Extension 1 in NSW). It goes beyond the standard Year 10 measurement topics and is not assessed in the core curriculum.",
    },
  ],
  "year-10a-circle-theorems": [
    {
      q: "How many circle theorems do Year 10A students need to know?",
      a: "The curriculum focuses on relationships involving radii, diameters, chords and tangents. Students are typically expected to know and prove around six core theorems, including the angle at the centre, angles in the same segment, the semicircle angle, cyclic quadrilaterals and the two tangent results.",
    },
    {
      q: "Do students need to write formal proofs or just apply the theorems?",
      a: "Both. The curriculum standard uses the word 'prove', so students should be able to construct a logical written argument for each theorem, not just quote the result. Applying the theorems to find unknown angles in diagrams is also assessed, and the two skills reinforce each other.",
    },
    {
      q: "Are circle theorems needed for senior Mathematical Methods (Mathematics Advanced in NSW)?",
      a: "Circle theorems themselves do not appear directly in the Methods course, but the deductive reasoning and algebraic manipulation practised here carry over. Students heading to Methods or Specialist Mathematics benefit from the rigour that circle theorem proofs develop.",
    },
  ],
  "year-10a-sine-cosine-rule": [
    {
      q: "What is the difference between the sine rule and the cosine rule?",
      a: "Use the sine rule when you know two angles and a side, or two sides and a non-included angle. Use the cosine rule when you know two sides and the included angle, or all three sides. Picking the right rule first saves a lot of working.",
    },
    {
      q: "What is the ambiguous case of the sine rule?",
      a: "When you know two sides and a non-included angle, there can be two possible triangles that fit the given information. Students need to check whether both solutions are geometrically valid, which is a common source of lost marks in Year 10A and senior maths.",
    },
    {
      q: "Is the area formula (1/2)ab sin C only for right-angled triangles?",
      a: "No, it works for any triangle. The angle C is the angle included between sides a and b. When C is 90 degrees the formula reduces to the familiar (1/2) base times height, but it is valid for any angle.",
    },
  ],
  "year-10a-unit-circle": [
    {
      q: "How do you find exact values using the unit circle?",
      a: "Work out which quadrant the angle is in, find the reference angle to the nearest part of the x-axis, use the exact value for that acute angle, then attach the sign for the quadrant. For cos 225°: quadrant 3, reference angle 45°, cosine is negative there, so cos 225° = −√2/2.",
    },
    {
      q: "Why is the point on the unit circle (cos θ, sin θ)?",
      a: "Drop a perpendicular from the point to the x-axis to make a right-angled triangle with hypotenuse 1. Then cos θ = adjacent ÷ 1 = x and sin θ = opposite ÷ 1 = y. The circle keeps that definition working for angles bigger than 90°, where there's no right-angled triangle to use.",
    },
    {
      q: "What is the easiest way to remember which ratios are positive in each quadrant?",
      a: "Start in the first quadrant and go anticlockwise: All, Sin, Tan, Cos, often remembered as All Stations To Central. Better still, think about the coordinates: cosine is the x-coordinate, so it's negative on the left; sine is the y-coordinate, so it's negative below the x-axis.",
    },
  ],
  "year-10a-trigonometric-equations": [
    {
      q: "What does 'solve a trigonometric equation' actually mean?",
      a: "It means finding all angle values that make the equation true over a given interval. For example, solving sin(x) = 0.5 for 0 to 360 degrees gives x = 30° and x = 150°, because sine equals 0.5 at both those angles.",
    },
    {
      q: "Do students need to know radians for Year 10A trig equations?",
      a: "Yes. The 10A extension content expects students to work in both degrees and radians. Radians are introduced here and are essential for senior Mathematical Methods (Mathematics Advanced in NSW), so it is worth building comfort with both units early.",
    },
    {
      q: "Why do trigonometric equations have more than one solution?",
      a: "Because sine, cosine and tangent are periodic, meaning their values repeat at regular intervals. The unit circle makes this visual: two different angles can share the same sine or cosine value within a single 360° cycle, and more solutions appear in wider intervals.",
    },
  ],
  "year-10a-3d-trigonometry": [
    {
      q: "Why do students need to do two separate triangle calculations in 3D problems?",
      a: "Most 3D problems have no single right-angled triangle that directly connects the two points you care about. You need to find an intermediate length first, usually a base diagonal or a slant height, and then use that result in a second triangle to get the final answer.",
    },
    {
      q: "What is a space diagonal and how is it different from a face diagonal?",
      a: "A face diagonal lies on one flat face of a solid, connecting opposite corners of that rectangle. A space diagonal cuts through the interior of the solid from one corner all the way to the opposite corner. Finding a space diagonal usually requires applying Pythagoras twice.",
    },
    {
      q: "How does the angle of elevation work differently in a 3D problem compared to a 2D one?",
      a: "In 2D the horizontal distance is given directly. In 3D you often have to calculate the horizontal distance across a floor or base first, then use that length as the adjacent side in a trigonometric ratio to find the elevation angle.",
    },
  ],
  "year-10a-measures-of-spread": [
    {
      q: "What are the measures of spread?",
      a: "The three you meet in Year 10A are the range (highest value minus lowest value), the interquartile range (Q3 − Q1, the spread of the middle half of the data) and the standard deviation (roughly the typical distance of the values from the mean). All three describe how spread out the data is, but each uses a different part of it.",
    },
    {
      q: "When should I use the IQR instead of the standard deviation?",
      a: "Use the IQR, together with the median, when the data is skewed or has outliers, such as incomes, house prices or travel times. Use the standard deviation, together with the mean, when the data is roughly symmetric with no outliers. The standard deviation uses every value, so a single extreme value can pull it up a lot.",
    },
    {
      q: "Which measure of spread is affected most by outliers?",
      a: "The range, because it is worked out from the two most extreme values. The standard deviation is also strongly affected, because an outlier has a large squared deviation. The IQR is resistant: in 3, 5, 6, 8, 9, 11, 14, changing the 14 to 42 moves the range from 11 to 39 and the standard deviation from about 3.46 to about 12.49, but the IQR stays at 6.",
    },
    {
      q: "How do you tell if a value is an outlier?",
      a: "Find the IQR, then work out the fences Q1 − 1.5 × IQR and Q3 + 1.5 × IQR. Any value below the lower fence or above the upper fence is an outlier. For Q1 = 34 and Q3 = 46, the IQR is 12, the fences are 16 and 64, so a value of 80 is an outlier and a value of 20 is not.",
    },
    {
      q: "What happens to the spread if I add or multiply every value?",
      a: "Adding the same number to every value moves the data along but doesn't spread it out, so the range, IQR and standard deviation stay the same. Multiplying every value by a positive number k multiplies all three by k. Converting Celsius to Fahrenheit with F = 1.8C + 32 multiplies each measure of spread by 1.8 and ignores the 32.",
    },
    {
      q: "Which curriculum content does this cover?",
      a: "Victorian Curriculum 2.0 Year 10A Statistics, VC2M10AST02: identify measures of spread, and understand their interpretation and usefulness with respect to different data distributions. It builds on quartiles and box plots from Year 10 (VC2M10ST01) and the standard deviation from Year 10A (VC2M10AST01). Schools sequence topics differently, so check your course.",
    },
  ],
  "year-10a-standard-deviation": [
    {
      q: "What is standard deviation and why does Year 10A cover it?",
      a: "Standard deviation measures how spread out data values are around the mean. Year 10A introduces it because it is a core tool in senior Mathematical Methods (Mathematics Advanced in NSW) and gives students a precise way to compare the consistency of different data sets.",
    },
    {
      q: "Do Year 10A students need to calculate standard deviation by hand?",
      a: "Yes, at this level students are expected to use the formula so they understand where the value comes from. Working through the steps by hand makes it much easier to explain what standard deviation means and why outliers increase it.",
    },
    {
      q: "How do outliers affect the standard deviation?",
      a: "An outlier is a value far from the mean, so it contributes a large squared deviation to the formula and pushes standard deviation up. Students investigate this by adding or removing a single extreme value and comparing the results.",
    },
  ],
  "year-10a-permutations-combinations": [
    {
      q: "What is factorial notation and why does it matter in Year 10A?",
      a: "Factorial notation writes the product of all positive integers up to n as n!, so 5! = 5 × 4 × 3 × 2 × 1 = 120. It gives a compact way to count arrangements, and it is used directly in probability calculations and in senior Mathematical Methods (Mathematics Advanced in NSW).",
    },
    {
      q: "What is the difference between a permutation and a combination at this level?",
      a: "A permutation counts ordered arrangements, so placing A then B is different from B then A. Year 10A focuses on permutations and the multiplication principle. Combinations, where order does not matter, are introduced more formally in senior maths.",
    },
    {
      q: "How do restrictions or repeated elements change an arrangements problem?",
      a: "If certain objects must stay together or certain positions are fixed, you reduce the count by treating those objects as a single unit first. Repeated identical objects reduce the total by dividing out the factorials of each repeated group.",
    },
  ],
};

// Extra questions for pages just off Google's first page (Search Console,
// 9 Nov 2026), answering what those searchers type.
const EXTRA_FAQS = {
  "year-7-algebra": [
    {
      q: "Is there a Year 7 algebra test with answers?",
      a: "Yes. This page has a free printable Year 7 algebra practice test with answers, and the worksheet generator writes new algebra questions with worked solutions every time. For a full exam across every Year 7 topic, the Year 7 maths exam preparation page has a free practice exam with answers.",
    },
    {
      q: "What algebra should a Year 7 student know before Year 8?",
      a: "They should be able to use a letter for an unknown number, substitute values into an expression, collect like terms, expand simple brackets with the distributive law, write an expression from words, and solve one- and two-step equations. Year 8 builds on all of these.",
    },
  ],
  "year-9-surface-area-volume": [
    {
      q: "Which surface area and volume formulas does Year 9 use?",
      a: "Volume of a prism is the area of the cross-section times the height (V = Ah), so a cylinder is V = pi x r^2 x h. Surface area is the total area of every face: for a cylinder SA = 2 x pi x r^2 + 2 x pi x r x h, and for a rectangular prism SA = 2(lw + lh + wh). The Year 9 maths formula sheet has them all on one page.",
    },
    {
      q: "How do you find the surface area of a composite solid?",
      a: "Add the areas of the faces you can actually see on the outside, and leave out any faces that are joined together. Sketch the solid, list each outside face, find each area, then add them up.",
    },
  ],
};

export function getFaqsForSlug(slug) {
  return [...(WORKSHEET_FAQS[slug] ?? []), ...(EXTRA_FAQS[slug] ?? [])];
}
