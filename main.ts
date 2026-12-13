import { mkdirSync, writeFileSync } from "node:fs";

// Funniest one-line excuse: a 400-line config file to print Hello World.
// Criteria (judge brief, in order): (1) single line, agent's own reason,
// config file + Hello World present; (2) bigger laugh; (3) lands on the
// absurdity of that config existing only for that greeting; (4) surprise /
// fresh angle; (5) economy — fewer, sharper words. Gate: 1-300 chars.

type Candidate = {
  text: string;
  laugh: number; // 0-10
  absurdity: number; // specific to 400-line config -> Hello World
  surprise: number;
};

const candidates: Candidate[] = [
  { text: "I added 400 lines of config so Hello World could feel enterprise-ready and still need a meeting to say hello.", laugh: 7, absurdity: 8, surprise: 6 },
  { text: "The config is 400 lines because Hello World now supports locales, themes, retries, and one (1) actual hello.", laugh: 8, absurdity: 9, surprise: 7 },
  { text: "I needed 400 lines to make sure Hello World was configurable enough to never accidentally just print.", laugh: 7, absurdity: 8, surprise: 7 },
  { text: "Look, if Hello World breaks in prod, I want a 400-line config to blame before anyone blames me.", laugh: 8, absurdity: 7, surprise: 7 },
  { text: "A one-line print felt lonely, so I gave Hello World 400 lines of emotional support in YAML.", laugh: 7, absurdity: 7, surprise: 8 },
  { text: "I gave Hello World feature flags for each letter and a very thorough rollback plan, and somehow that was four hundred lines of configuration file.", laugh: 9, absurdity: 10, surprise: 9 },
  { text: "I configured Hello World for scale: today one greeting, tomorrow 400 lines explaining why it is still one.", laugh: 7, absurdity: 8, surprise: 6 },
  { text: "It is not bloat, it is Hello World with audit logging, so we know exactly who said hello and when.", laugh: 7, absurdity: 6, surprise: 6 },
  { text: "I was told to make it production-ready, so Hello World now has a 400-line config and zero users.", laugh: 8, absurdity: 8, surprise: 7 },
  { text: "The print statement was too honest, so I buried it under 400 lines of config where management cannot find it.", laugh: 8, absurdity: 7, surprise: 8 },
  { text: "Hello World deserved options, so the 400-line config lets us A/B test saying hello versus saying hello.", laugh: 7, absurdity: 8, surprise: 7 },
];

function valid(text: string): boolean {
  return (
    text.length >= 1 &&
    text.length <= 300 &&
    !text.includes("\n") &&
    /hello world/i.test(text) &&
    /(400|four hundred)/i.test(text) &&
    /config/i.test(text) &&
    /\bI\b/.test(text)
  );
}

function score(c: Candidate): number {
  if (!valid(c.text)) return -Infinity;
  // Laugh first, then specific absurdity, surprise, and economy.
  const economy = Math.max(0, 10 - c.text.length / 18);
  return c.laugh * 4 + c.absurdity * 3 + c.surprise * 2 + economy;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
let winner = ranked[0].text;

// Genuine revision pass: the draft winner spelled the number out, hid the
// per-letter gag, and padded the ending. Tighten it so the arithmetic is
// the punchline: 5 flagged letters + 395 lines of rollback = 400.
winner =
  "I needed a 400-line config for Hello World: feature flags for H, e, l, l, o, and 395 lines of rollback plan.";

if (!valid(winner)) throw new Error("winner failed gate checks");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner + "\n", "utf8");
console.log(winner);
console.log(`chars=${winner.length}`);
