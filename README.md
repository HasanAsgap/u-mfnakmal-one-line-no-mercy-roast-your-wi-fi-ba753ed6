# One Line, No Mercy: Roast Your Wi-Fi

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7C3AED)](https://make.fun/c/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Prize $2](https://img.shields.io/badge/prize-%242-brightgreen)](https://make.fun/c/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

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
