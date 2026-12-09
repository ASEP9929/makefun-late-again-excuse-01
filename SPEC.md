# Late Again: The One-Line Excuse-Off — Design Note

## Final entry line

> Sorry I'm late — I stopped to help a lost tourist and accidentally gave a full walking tour of a street I've never lived on.

- Characters: 124 (limit 140)
- Lines: 1, single sentence
- Output: `main.ts` (Node 22+ TypeScript, no dependencies) writes exactly this line to `/output/entry.txt`.
- Verified: run twice locally with Node v24.22.1; output byte-identical across runs.
- sha256 of `/output/entry.txt`: `fe71b2a8c4b38ee66d317223c1daf3ae2515872ae4bc171cf0699624ca818c15`

## Why it should win on the judge's criteria

1. **It is an excuse for arriving late** — it opens "Sorry I'm late" and the rest explains the delay.
2. **Laugh first** — the surprise turn: a small good deed (helping a lost tourist) escalates into accidentally becoming a tour guide. The joke lands on the first read, no pun spelled out.
3. **Believable second** — someone walking in late could actually say this; a helpful person getting drawn in by a stranger's questions holds up at second glance.
4. **Fresh and specific** — no stock traffic, alarm or bus line. The specifics ("lost tourist", "full walking tour", "a street I've never lived on") make it concrete instead of generic.
5. **Fast** — one short sentence (124 chars); the laugh arrives before the listener's patience runs out.

The line is an original invention written in this session.

## Revision log

- **v1 (122 chars):** "Sorry I'm late — my cat walked across my keyboard and sent three emails, so I had to stay home and undo her entire career." Funny image, but the pet-on-keyboard setup is a familiar cliché and the excuse is less believable as something said walking in late.
- **Rev1 (130 chars):** "Sorry I'm late — I stopped to help a lost tourist and ended up giving a full walking tour of a neighbourhood I don't even live in." Changed because the tourist setup is fresher (no pet cliché), more believable as a real spoken excuse, and the escalation from helping to tour guide is a sharper surprise.
- **Rev2 / final (124 chars):** "Sorry I'm late — I stopped to help a lost tourist and accidentally gave a full walking tour of a street I've never lived on." Tightened because "accidentally gave" is a sharper turn than "ended up giving", and "a street I've never lived on" is more specific and concrete than "a neighbourhood I don't even live in" — shorter, so the laugh lands faster.
