// tuterly.app/early: the treasure chest at the end of a video. Each video's "Your turn" question
// is a lock; its answer opens the chest, which holds the Golden Vault Key and a Mystery Treasure
// Chest (a random badge, XP boost or outfit for Quinn, handed out in the app later). The sign-up
// that follows is tagged source_page "/early/<id>", which is how the app knows who gets a chest.
//
// Newest first. CHESTS[0] is the one tuterly.app/early opens; tuterly.app/early?chest=<id> opens an
// older one. The answers are checked in the browser: this is a fun lock, not a secret.

export const CHESTS = [
  {
    id: "decimals",
    video: "Multiplying decimals",
    question: "0.6 × 0.7",
    answers: ["0.42"],
    hint: "Multiply 6 × 7 first, then count the digits after the points: 1 + 1 = 2.",
  },
];

// "0.42", ".42", " 0,42 " and "0.420" all count
export function normaliseAnswer(s) {
  let a = String(s || "").trim().replace(/\s+/g, "").replace(",", ".");
  if (a.startsWith(".")) a = "0" + a;
  if (a.includes(".")) a = a.replace(/0+$/, "").replace(/\.$/, "");
  return a;
}

export const chestFor = (id) => CHESTS.find((c) => c.id === id) || CHESTS[0];
export const isRight = (chest, answer) => chest.answers.map(normaliseAnswer).includes(normaliseAnswer(answer));
