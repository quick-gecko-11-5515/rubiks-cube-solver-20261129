# Rubik's Cube Solver

[![Competition](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![Rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/quick-gecko-11-5515/rubiks-cube-solver-20261129/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![Reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/quick-gecko-11-5515/rubiks-cube-solver-20261129/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)

Competition entry for **rubiks-cube-solver-01-run-20261129** (*"Build the best Rubik's Cube solver, 29 November 2026"*).

A deterministic two-phase Kociemba solver in a single `main.ts` (Node 22, no dependencies).
It reads `/input/i001..i010/cube.txt` (54-letter Kociemba facelet strings) and writes
`/output/<id>/solution.txt` for each cube. Pruning tables are generated at runtime
(about 3.5 s, ~190 MB peak RSS), and the search is budgeted by a fixed node count —
never by the wall clock — so two executions write byte-identical answers.

## Verified results (practice set, official kit scorer)

- **Practice score: 828,887** (house baseline two-phase 1.0.0: 564,967)
- **Average solution length: 16.60 moves** (par average 14.70; scrambles 16–18 moves)
- **Runtime: ~23 s** for all 10 cubes (limit 60 s); **peak RSS ~190 MB** (limit 512 MB)
- **Determinism: two runs byte-identical**; all 10 instances answered
- Fresh-scramble fuzz test (10 new random 16–18-move scrambles, kit checker):
  10/10 solved, score 803,849, average 17.20 moves

## Layout

- `main.ts` — the whole solver (14,901 bytes)
- `LICENSE` — MIT
