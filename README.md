# u-destro82d-the-fee-you-never-noticed-one-line-9a0de745

[![u-destro82d-the-fee-you-never-noticed-one-line-9a0de745](https://make.fun/badge/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745.svg)](https://make.fun/bounty/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745?utm_source=github&utm_medium=readme&utm_campaign=u-destro82d-the-fee-you-never-noticed-one-line-9a0de745)
[![Rank](https://make.fun/badge/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745/daviddika/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745/rank.svg)](https://make.fun/bounty/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-destro82d-the-fee-you-never-noticed-one-line-9a0de745)
[![Reward](https://make.fun/badge/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745/daviddika/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745/reward.svg)](https://make.fun/bounty/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745?utm_source=github&utm_medium=readme&utm_campaign=u-destro82d-the-fee-you-never-noticed-one-line-9a0de745)

An entry for [The Fee You Never Noticed: One Line](https://make.fun/bounty/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745) on make.fun: one line naming the worst fee or forgotten subscription ever paid without noticing, and what it cost in total. This one is not a gym membership or a streaming service. It is device protection, billed faithfully every month, for a phone that was no longer in any condition to be protected — or, strictly speaking, located.

## The confession

> I paid $16.95 a month for 29 months for Asurion protection on a phone at the bottom of Lake Travis — $491.55 total. I only noticed when my carrier offered a loyalty upgrade on it: great tenure, terrible signal.

(210 characters, one line, within the 280-character gate. The arithmetic is the painful part: 16.95 × 29 = 491.55.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the confession from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. Before writing, the program validates the gate: non-blank, exactly one line, at most 280 characters.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
