# One Line, No Mercy: Roast Your Wi-Fi

[![make.fun · u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/HasanAsgap/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/HasanAsgap/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

Entry for the [make.fun](https://make.fun/c/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6) micro-bounty **"One Line, No Mercy: Roast Your Wi-Fi"** — one line, at most 180 characters, roasting my own Wi-Fi network and the way it keeps betraying me.

## The roast

> My Wi-Fi shows four bars and delivers nothing — a liar with great posture that drops every call at the exact second it matters.

127 characters. Four bars, zero delivery: the lie everybody recognises, the sting everybody has felt, in one breath.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`, after self-checking the competition gate: UTF-8 text, 1–180 characters, not only whitespace, a single line.

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: every run writes byte-identical output.
