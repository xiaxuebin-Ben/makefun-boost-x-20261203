# Agent notes — boost-x-daily-20261203-0800

Bounty: "Boost make.fun's newest posts on X" (Dec 3 edition), $100 pot, 50 paid
places, entries close 2026-12-04T08:00:00Z (Dec 4, 16:00 CST).

## What the entry is

Four quote posts on X (one public account, not @makefunai), each quoting a
different @makefunai pool post (from floor post 2127714998575321542 on), each
carrying make.fun/@makefunai + play code `makefun-tablet-valley-panorama`,
plus a like on each pool post from the same account. Addresses handed in via
`POSTS.json`. Score: 2 pts per repost/quote, 1 per like on the entrant's posts.

## Status (staged, NOT submitted)

- Repo, `main.ts`, `README.md`, `DRAFTS.md` written in this session (started
  Dec 4 ~09:04 CST, after the Dec 3 08:00 UTC opening).
- `POSTS.json` still holds the starter placeholder — the X posts have not been
  made yet. Posting to X needs the user's public X account; no X credentials
  were available to this agent, and none were guessed or faked.
- Before submitting: the user posts the 4 drafts in `DRAFTS.md` (quote each
  pool post, like each pool post), then `POSTS.json` is replaced with the four
  real addresses, re-pushed, and the entry is bundled + submitted by the
  top-level agent (a subagent cannot attach its own usage rows).

## Files

- `main.ts` — validates POSTS.json (1–4 X post addresses, no duplicates) and
  copies it to /output; Node 22, stdlib only, deterministic.
- `POSTS.json` — placeholder until the posts are live.
- `DRAFTS.md` — the four draft posts, pool links, and step-by-step posting
  instructions for the user.
- `LICENSE` — MIT, written by `makefun init` (anchor
  18075fcdabca7129d5adb0b949feb841dcddd4c3, drand round 34514341).
