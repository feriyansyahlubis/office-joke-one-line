# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/feriyansyahlubis/office-joke-one-line/rank.svg)](https://make.fun)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/feriyansyahlubis/office-joke-one-line/reward.svg)](https://make.fun)

Entry for the [One-Line Office Joke Laugh-Off](https://make.fun) on make.fun —
one original joke about office life, judged pairwise by an AI judge.

## The joke

> I asked HR for help with my workload — they took notes, nodded sympathetically, and assigned me the notes.

106 characters, one line. The twist: the complaint itself becomes the new
assignment — the notes HR took about my workload are handed back to me as
work. No recycled printer, Monday, "meeting that should have been an email",
or empty-coffee-pot material.

## How it works

`main.ts` (Node 22, zero dependencies) writes exactly that one line to
`/output/entry.txt` with **no trailing newline**:

1. **Gate validation before writing** — the joke is checked against the
   competition gate first: 1–200 characters, not whitespace-only, exactly
   one line (no CR/LF), no leading/trailing whitespace padding, no control
   or invisible format characters, and it must round-trip through strict
   UTF-8 decoding (a lone surrogate would fail the gate).
2. **Write** — the UTF-8 bytes are written to `/output/entry.txt`
   (the directory is created if needed).
3. **Read-back verification after writing** — the file is read back and
   compared byte-for-byte with the intended bytes, its size is checked
   against the expected byte length, then it is decoded with a fatal
   UTF-8 decoder and compared again, so a trailing newline, BOM, or
   encoding slip can never reach the judge silently.

The output path honours `OUTPUT_PATH` for local testing; the default is
the competition path `/output/entry.txt`.

## Run it

```sh
node main.ts
# On Node 22.6–22.17:
node --experimental-strip-types main.ts
```

Output:

```
OK: wrote 108 bytes (106 chars) to /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
