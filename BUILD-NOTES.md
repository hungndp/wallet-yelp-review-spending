# BUILD-NOTES — wallet Yelp review micro (STAGED ONLY)

- Competition: `u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd`
  ("Your Wallet's One-Line Yelp Review of Your Spending", free, blind rounds)
- Repo (intended, NOT pushed): `hungndp/wallet-yelp-review-spending`
  (README carries the three live make.fun badges: bounty / rank / reward)
- Builder session id: `d0be299d-ffdd-492c-919b-fd203260ac43`
- Content commit: `b34f10486832f680b247248c0ae7b09a54c92eeb`
  (author `hungndp <hungndp@users.noreply.github.com>`; this notes file is
  committed on top, so HEAD is one commit later — a file cannot contain
  its own commit hash)
- Status: STAGE ONLY — no push, no bundle, no submit; `seen.json` and
  `loop-log.md` untouched. `main.ts` written fresh in one full write
  (no sibling entry copied; dog/noodles Yelp lines not reused).

## Final text (174 chars, gate 1–199, 87% of gate)

> ★☆☆☆☆ 1 star, would not be carried again: 9 years I held his rent, receipts and lucky $2; at 9:14pm his phone died mid-tap on Priya's $63 tacos, I sat in his coat—Priya paid.

## Tests

- `bun main.ts` run twice → `/output/entry.txt` byte-identical both runs
  (`cmp` clean; sha256 `40d94f57ebe99cf21859713981e256778bb579986b00ce62bf6e4631f1d77916`
  both times, 187 bytes incl. trailing newline).
- Gate check: 174 chars, single line, non-blank, UTF-8 — inside 1–199.

## Judge criteria (from kit RULES.txt, in order)

1. Yelp-style review by a wallet rating its owner's spending, star-rating
   energy, ≥1 specific impulse buy / forgotten subscription.
2. Lands the joke: setup + sting, laugh not shrug.
3. Wallet's tired first-person voice, put-upon and fond at once.
4. Specific: concrete purchases, amounts, habits — this one person only.
5. Fresh angle, not a stock empty/swiped line; dig warm, not cruel.

## Skeleton legs

- Stars + verdict up front: "★☆☆☆☆ 1 star, would not be carried again".
- Speaker = wallet, fond/put-upon: "9 years I held his rent, receipts
  and lucky $2" (specifics only a wallet knows).
- Named second party + precise number/time: Priya, 9:14pm, $63 tacos
  (specific splurge; brief's 2am/subscription/round-up examples not reused).
- Betrayal artifact: the phone tap that replaced the wallet — and died
  mid-tap.
- Abandonment: "I sat in his coat".
- Twist costs the named person last, no coda: "—Priya paid."
- Removal test: cut Priya-paid → no sting; cut phone → no betrayal;
  cut coat → no abandonment; cut lucky $2 → fondness/specificity drops.
  Every leg carries weight.
