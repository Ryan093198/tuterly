// The free one-page cheat sheets on tuterly.app/sheets, one per topic from our videos.
// PDFs and thumbnails live in public/global/sheets (<slug>.pdf, <slug>-thumb.jpg); they are built
// from tuterly-videos/cheat-sheets (node build.js && sh render.sh). Order here is the order on the page.

export const SHEET_GROUPS = [
  { id: "topics", title: "Topics", blurb: "The math you learn at school, explained the way Quinn does it." },
  { id: "hacks", title: "Math hacks", blurb: "The shortcuts from our videos. Do it in your head, faster than a calculator." },
];

export const SHEETS = [
  {
    "slug": "times-11",
    "group": "hacks",
    "sub": "Multiplying",
    "name": "× 11 in one second",
    "lead": "Multiply any two-digit number by 11 in your head. No calculator, no working out."
  },
  {
    "slug": "times-101",
    "group": "hacks",
    "sub": "Multiplying",
    "name": "× 101: write it twice",
    "lead": "Any two-digit number times 101 is just that number, copied and pasted."
  },
  {
    "slug": "times-5",
    "group": "hacks",
    "sub": "Multiplying",
    "name": "× 5: halve it, add a 0",
    "lead": "Beat the calculator at the 5 times table, even with big numbers."
  },
  {
    "slug": "double-and-halve",
    "group": "hacks",
    "sub": "Multiplying",
    "name": "Double and halve",
    "lead": "Turn a hard multiplication into an easy one. The answer never changes."
  },
  {
    "slug": "squaring-fives",
    "group": "hacks",
    "sub": "Multiplying",
    "name": "Squaring numbers ending in 5",
    "lead": "65² in your head in two seconds. Works for every number that ends in 5."
  },
  {
    "slug": "divide-by-5",
    "group": "hacks",
    "sub": "Dividing",
    "name": "÷ 5: double it, then hop",
    "lead": "Dividing by 5 is hard. Doubling is easy. So double instead."
  },
  {
    "slug": "percent-flip",
    "group": "hacks",
    "sub": "Percentages",
    "name": "The percent flip",
    "lead": "18% of 50 looks hard. Flip it and it’s half of 18."
  },
  {
    "slug": "percent-cross-zeros",
    "group": "hacks",
    "sub": "Percentages",
    "name": "Percent: cross out two zeros (it’s ÷ 100)",
    "lead": "Percent means “out of 100”. Crossing out two zeros is just a fast way to divide by 100."
  },
  {
    "slug": "sevenths",
    "group": "hacks",
    "sub": "Fractions and decimals",
    "name": "Sevenths: the magic wheel",
    "lead": "Every seventh uses the same six digits. Only the starting point changes."
  },
  {
    "slug": "butterfly-fractions",
    "group": "hacks",
    "sub": "Fractions",
    "name": "Which fraction is bigger? The butterfly",
    "lead": "Compare two fractions in one move, without finding a common denominator yourself."
  },
  {
    "slug": "magic-1089",
    "group": "hacks",
    "sub": "Number magic",
    "name": "The 1089 trick: I read your mind",
    "lead": "Pick any 3-digit number, follow four steps, and you always land on 1089. Use a calculator if you like!"
  },
  {
    "slug": "multiplying-by-splitting",
    "group": "topics",
    "sub": "Multiplication",
    "name": "Multiplying by splitting",
    "lead": "Break the big number into tens and ones, multiply each part, add them back up."
  },
  {
    "slug": "short-division",
    "group": "topics",
    "sub": "Division",
    "name": "Short division (the bus stop)",
    "lead": "Divide big numbers by one-digit numbers, one digit at a time."
  },
  {
    "slug": "long-division",
    "group": "topics",
    "sub": "Division",
    "name": "Long division",
    "lead": "For dividing by bigger numbers. Four steps, again and again."
  },
  {
    "slug": "divisibility-2345",
    "group": "topics",
    "sub": "Number properties",
    "name": "Divisibility rules: 2, 3, 4, 5",
    "lead": "Know if a number divides evenly before you even start dividing."
  },
  {
    "slug": "divisibility-6-8-9-10",
    "group": "topics",
    "sub": "Number properties",
    "name": "Divisibility rules: 6, 8, 9, 10",
    "lead": "Part 2! Four more ways to know if a number divides evenly before you start."
  },
  {
    "slug": "dividing-by-a-fraction",
    "group": "topics",
    "sub": "Fractions",
    "name": "Dividing by a fraction",
    "lead": "6 ÷ ½ is not 3. Here’s why, and the three words that get it right."
  },
  {
    "slug": "equivalent-fractions",
    "group": "topics",
    "sub": "Fractions",
    "name": "Equivalent fractions",
    "lead": "1/2, 2/4 and 4/8 are the same amount of pizza, just cut into more pieces."
  },
  {
    "slug": "adding-fractions",
    "group": "topics",
    "sub": "Fractions",
    "name": "Adding fractions",
    "lead": "You can only add pieces that are the same size. Match the bottoms, then add the tops!"
  },
  {
    "slug": "mixed-numbers",
    "group": "topics",
    "sub": "Fractions",
    "name": "Improper fractions to mixed numbers",
    "lead": "Top bigger than the bottom? There’s a whole hiding in there. Let’s find it!"
  },
  {
    "slug": "big-numbers",
    "group": "topics",
    "sub": "Place value",
    "name": "Big numbers: count the zeros",
    "lead": "Write millions and billions without losing a zero."
  },
  {
    "slug": "times-divide-10-100-1000",
    "group": "topics",
    "sub": "Place value",
    "name": "× and ÷ by 10, 100, 1000",
    "lead": "The decimal point is a rock. It never moves. The digits do the hopping."
  },
  {
    "slug": "metric-conversion",
    "group": "topics",
    "sub": "Measurement",
    "name": "Metric conversion",
    "lead": "Every metric jump is × or ÷ by 10, 100 or 1000. You just need to know the jump and which way to go."
  },
  {
    "slug": "area-perimeter",
    "group": "topics",
    "sub": "Measurement",
    "name": "Perimeter and area",
    "lead": "Perimeter is the fence around the outside. Area is the grass inside it."
  },
  {
    "slug": "volume-prism",
    "group": "topics",
    "sub": "Measurement",
    "name": "Volume of a box",
    "lead": "How many 1 cm cubes fit inside? Multiply the three edges and you’ve got it."
  },
  {
    "slug": "percent-of-amount",
    "group": "topics",
    "sub": "Percentages",
    "name": "Percent of an amount",
    "lead": "10% is easy: just divide by 10. Build any percentage out of it, like Lego."
  },
  {
    "slug": "percent-decimal-fraction",
    "group": "topics",
    "sub": "Percentages",
    "name": "Percents, decimals and fractions",
    "lead": "50%, 0.5 and one half are the same amount, just wearing different outfits."
  }
];
