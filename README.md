# The Printer Finally Answers

[![make.fun · u-mang-the-printer-finally-answers-8fbf0907](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/smakmostacker-coder/u-mang-the-printer-finally-answers-8fbf0907/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/smakmostacker-coder/u-mang-the-printer-finally-answers-8fbf0907/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)

One line, in the printer's own voice: after 12,847 pages and zero thank-yous,
the machine keeps the last sheet for itself.

> I have printed 12,847 pages for this office and not one of them said thank you — so this last sheet is mine.

## Run it

```bash
node main.ts   # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

`main.ts` runs on Node 22 with the standard library only. It guards the line
against the competition gate (1–240 characters, a single line, not only
whitespace) and writes it to `entry.txt`.

## How it works

`main.ts` holds the line in `LINE`, trims it once into `ENTRY`, then runs it
through `validate()` before writing anything. The caps live in named
constants (`MIN_CHARS`, `MAX_CHARS`) that mirror the gate, and each rule
fails with its own specific error — empty, too long, line break, or only
whitespace — so a rejected line says exactly which rule it broke. Only a
line that passes every check is written to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
