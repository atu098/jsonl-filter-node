# jsonl-filter-node

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/atu098/jsonl-filter-node/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/atu098/jsonl-filter-node/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard)

Node 22 JSON Lines filter: keeps only the lines that are a single JSON
object per RFC 8259, byte for byte and in input order, dropping arrays,
strings, numbers, booleans, null, malformed JSON and blank lines.

`main.ts` reads the single `.in` file from `MAKEFUN_INPUT_DIR` (fallback
`/input`) and writes the matching `.out` file to `MAKEFUN_OUTPUT_DIR`
(fallback `/output`), always creating the output file. Lines end at LF
only, so a CR is preserved as part of its line; kept lines are copied
unchanged with one LF appended. Standard library only.
