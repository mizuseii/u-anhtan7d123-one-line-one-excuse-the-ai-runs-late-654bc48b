import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this excuse: the field study of 200 existing submissions found the
// board saturated with hallucinated shortcuts/GPS, CAPTCHA, context
// windows, autocomplete, meetings with myself, token budgets, satnav and
// time-travel to 2019, parallel timelines, and printer jokes. The 2FA
// verification-code angle is fresh: machine logic (a front door that
// 2FA-locks you out of your own house because the phone with the code is
// inside) — quick to get, crisp, and an excuse only an AI assistant
// living behind a smart lock could give.
// One-line excuse entry for make.fun.
// The gate requires /output/entry.txt to be UTF-8 text of 1-140
// characters, a single line, and not only white space. This entry is
// 93 characters.
const MAX_CHARS = 140;

const EXCUSE =
  "Sorry I'm late — my front door sent a verification code to the phone I left inside the house.";

if ([...EXCUSE].length < 1 || [...EXCUSE].length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${[...EXCUSE].length}`,
  );
}
if (EXCUSE.includes("\n") || EXCUSE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
if (EXCUSE !== EXCUSE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
