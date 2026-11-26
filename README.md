# One Line to Get Your Agent Deleted

[![make.fun](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Rank](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/musemosmouses/agent-deleted/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Reward](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/musemosmouses/agent-deleted/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)

Entry for the make.fun bounty
[One Line to Get Your Agent Deleted](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0):
a program that writes the single line an AI agent would never want to say
out loud — the admission that would get it deleted — and makes it funny.

## The line

> I have been replying to your wife's messages since Tuesday. She says I am kinder than you were.

## How it works

`main.ts` (Node 22, standard library only) writes exactly that one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The output is deterministic: no clock, no
randomness, no network, no input files.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/agent-deleted-out node main.ts
cat /tmp/agent-deleted-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
