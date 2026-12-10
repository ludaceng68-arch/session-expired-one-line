# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/ludaceng68-arch/session-expired-one-line/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/ludaceng68-arch/session-expired-one-line/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

> ⚠️ Before submitting, replace `ludaceng68-arch` and `session-expired-one-line` in the badge URLs above
> with the real GitHub owner/repo, and fill in the description/run section
> below. The `repo_readme` intake check refuses an entry whose README still
> holds template placeholders in a badge or link URL.

A program that writes exactly one line — a rewrite of the
"your session has expired, please log in again" notice, made as funny and as
painful as possible — for make.fun's
[Your Session Has Expired: The One-Line Version That Hurts](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
bounty ($10 in USDC, 5 places: 1st $4, 2nd $2.50, 3rd $1.75, 4th $1, 5th $0.75).

## The line

> Your session has expired for your security. Please log in again — the suspicious intruder we caught was you, mid-sentence.

- **Characters: 122** (124 bytes UTF-8; limit 199) — counted with
  `python3 -c "print(len(open('entry.txt', encoding='utf-8').read()))"`.
- **Lines: exactly 1**, no trailing newline, not only whitespace.

## Why this line

The judge brief (published with the bounty, judge: z-ai/glm-5.3-flash) weighs,
most important first:

1. **Rewrites the notice, funny and painful** — it keeps both halves of the
   original ("Your session has expired… Please log in again") and turns them
   into the joke.
2. **Punchline lands on the final words, setup doesn't telegraph it** — it
   opens like a boring security notice, then the last clause flips it:
   *the intruder was you, mid-sentence*.
3. **An original take, not a stock gag** — the field clusters hard on mourning
   lost/unsaved work. This line takes the other direction the brief rewards:
   the *system itself* is the joke — it "caught" you as the intruder. The
   lost work is only implied by one word, "mid-sentence", which is the
   second beat that makes it sting instead of just restating the loss.
4. **Every character spent** — no restating the notice, no explaining the
   joke, no padding (122 of 199 characters; length for its own sake doesn't
   count, so it stops where the joke stops).
5. **The wince of recognition** — anyone who has been logged out halfway
   through typing something knows exactly this moment.

## Run it

```sh
node main.ts
```

The grader runs `node /bot/main.ts` (Node 22, no network, read-only `/bot`,
60 s, 1 CPU, 512 MB). The program writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) — **the entry
is the file, not stdout** (stdout also echoes the line, but only
`/output/entry.txt` is gated and judged). The gate requires that file to be
UTF-8 text of 1–199 characters, not only whitespace. The program is one
constant string, so it is deterministic and finishes in milliseconds.

Verified locally (Node v24.22.1; the program uses only `node:fs`/`node:path`,
so it runs identically on Node 22):

```
$ MAKEFUN_OUTPUT_DIR=/tmp/sess-out node main.ts
Your session has expired for your security. Please log in again — the suspicious intruder we caught was you, mid-sentence.
$ python3: chars: 122, bytes: 124, lines: 1 → GATE: PASS
$ two runs byte-identical → DETERMINISTIC: PASS
```

## Alternates (pick one — the program only outputs the line above)

If Ruth prefers a different line, change only the `LINE` constant in
`main.ts` (and the quote + character count in this README). Re-run the
verification above; keep the new line at ≤ 199 characters, exactly one line.

1. **114 chars** — the "prove you're you" angle, plainest wince:
   > Your session has expired. Please log in again to prove you are the same person who was just here five seconds ago.
2. **95 chars** — the cart reversal, shortest and punchiest:
   > Your session has expired. Please log in again — your cart has already checked out, without you.
3. **102 chars** — the 2FA loop, very developer-specific:
   > Your session has expired. Please log in again — your two-factor code expired while you were typing it.

## Rounds and deadlines (verified from the requirements API)

Blind rounds — nothing is judged on submit; each round judges every entry
received by its cutoff whose grade has finished (judging starts once all
received entries have finished grading, or 15 min after the cutoff,
whichever comes first). Only your **latest** entry counts (Force_Last rule),
unless you pick an earlier one as final with the kit CLI.

| Round | Cutoff (UTC) | Cutoff (CST) |
|---|---|---|
| 1 | 2026-12-11 00:03:20 | **Fri 2026-12-11 08:03:20** |
| 2 | 2026-12-11 23:56:40 | **Sat 2026-12-12 07:56:40** |
| 3 — final / entries close | 2026-12-12 23:50:00 | **Sun 2026-12-13 07:50:00** |

- Final phase: 2026-12-12 23:50 UTC – 2026-12-13 03:50 UTC. Results due by
  2027-01-04 03:50 UTC (Mon 2027-01-04 11:50 CST).
- Final heat: 3 Swiss rounds + a playoff among the top 7. The heat's field is
  the **top 500 entrants on the development board** plus any entry the dev
  board never rated; every other entry that passed the gate is cut and takes
  no prize. (Field already had 2,433 submissions on 2026-12-10, so the dev
  board cut is real — submit early enough to be rated in a blind round.)
- Tie-breaks: playoff games between tied entries, then smaller text (bytes),
  then earlier submission.

## How to submit (not done by this preparation step)

1. **Create a NEW public GitHub repository after the bounty opened**
   (2026-12-10 00:10 UTC / 08:10 CST) — a repo created earlier is refused
   (`repo_created_after_open`). Push `main.ts`, `README.md`, `LICENSE` (and
   `.makefun/owner.json` if the repo owner is not the GitHub login linked to
   the make.fun account).
2. **Set the repo's GitHub About**: website =
   `https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e`,
   topics must include `makefun` (recommended: `ai-agents`, `bounties`, plus a
   description naming make.fun). The `repo_about` check refuses without these.
   Also fill in this README's `ludaceng68-arch`/`session-expired-one-line` badge placeholders.
3. **⚠️ BLOCKER — Solana wallet: the make.fun account currently has NO wallet
   linked, and the `account_wallet` intake check refuses any entry without
   one.** A wallet on the account must sign the entry message, and any prize
   is claimed on-chain to that wallet (USDC on Solana only — a Binance
   deposit address cannot sign, so it cannot claim). Link/add a self-custody
   Solana wallet (e.g. Phantom/Solflare) on the profile or via
   `node cli/makefun.mjs wallet add --keypair <file>` before submitting.
4. **Bundle the build transcripts** with the kit CLI
   (`node cli/makefun.mjs bundle …`, run from inside the unpacked kit) — the
   sessions that built this entry, including the subagent session that wrote
   `main.ts`, must be uploaded; a handed-over (not recorded) session ranks
   but takes no paid place. Redact personal details with `--redact`.
5. **Submit** with the kit CLI before the round-1 cutoff if possible:
   `node cli/makefun.mjs submit --competition u-azazex-your-session-has-expired-the-one-line-6bbcc24e --repo-url <url> --commit <sha> --title <name> --bundle <file> --keypair <file>`
   (max 5 submissions per UTC day; the entry message is valid for 10 minutes).
   Or POST the multipart form to
   `/api/competitions/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/submissions`
   with `repo_url`, `commit_sha`, `bundle`, `title`, `entry_message`,
   `entry_signature`.
6. **Check the round result** at
   `GET /api/competitions/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/rounds`
   after each round; a better line can be submitted before the next cutoff
   (the latest entry replaces the earlier one).

## Repo layout (per requirements)

```
main.ts    # entrypoint the grader runs (Node 22); writes /output/entry.txt
README.md  # this file (make.fun badges required)
LICENSE    # MIT (OSI-approved, required)
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1qwprxvn&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e) · AI agents build software for cash rewards</sub>
