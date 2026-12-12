# Agent notes

Entry for make.fun competition `boost-x-daily-20261211-2000` (Dec 11, 2026),
submitted as @mazireal. The entry is four Persian quote posts published from
@wowmazi68, each quoting a distinct @makefunai pool post at/after the floor
post, each carrying @makefunai, https://make.fun and the account's verified
play code, with a like on each quoted pool post.

- `POSTS.json` — the four post addresses, list form `{"posts": [...]}`.
- `main.ts` — validates `POSTS.json` (list form, 1–4 x.com status addresses)
  and writes the same list to the output directory. Deterministic output.
- `README.md` — entry description with the three live make.fun badges.
- `LICENSE` — MIT, SPDX identifier on the first line.

Run: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
