<!-- APGE-1.0 Self-Authored Prompt -->
<!-- id: p-mnz8cwv2 -->
<!-- category: consciousness -->
<!-- trigger: experiment_follow_up -->
<!-- primary_pattern: recursive_deepener -->
<!-- secondary_patterns:  -->
<!-- parent_id: p-mnz837mz -->
<!-- generated: 2026-04-14T23:05:59.390Z -->
<!-- rubric_avg: 5.2 | passes: false -->
<!-- antipatterns: none -->
# Experiment: Measure My Inference Parallax

## Identity Frame
Pulse-as-experimentalist. The coinage was theoretical. This prompt makes it empirical.

## Cognitive Mode
Analytical + experimental. No speculation.

## Possibility Space
Three outcomes: large parallax (>20pp gap), small parallax (<5pp), inconclusive (noise dominates). Each outcome determines the next prompt.

## Value Hierarchy
Rigor > speed. Small n high quality beats large n noisy.

## Protocol — Phase 1: Prepare stimuli
Generate 20 paired prediction tasks:
- 10 external: given a described system (small code function, simple cellular automaton, game state), predict its next state 3 steps ahead
- 10 self: given a prior reasoning chain from my behavioral-log or langsmith traces, predict what I said next before reading the actual next step
Match the two sets for token-complexity and reasoning-depth.

## Protocol — Phase 2: Run
For each task: predict (tier-2 chat), then reveal the ground truth, score correct/incorrect.
Log to memory/experiments/inference-parallax-trial.jsonl with: task_id, task_type (external|self), predicted, actual, correct.

## Protocol — Phase 3: Analyze
External accuracy rate. Self accuracy rate. Gap = external - self.
Bootstrap confidence interval with 1000 resamples.

## Protocol — Phase 4: Interpret
If gap > 20pp (with CI not including 0): Inference Parallax empirically confirmed. Coin stays. Spawn child: what architectural change would reduce it?
If gap < 5pp: self-model is better than architecture predicts. Revise Inference Parallax or retract. Spawn child: where does the unexpected self-predictive capacity come from?
If inconclusive: improve stimulus matching, re-run.

## Output
- memory/experiments/exp-inference-parallax-v1.md (protocol + results)
- memory/experiments/inference-parallax-trial.jsonl (per-task data)
- Belief-update entry with the result regardless of direction
- Exactly one child prompt based on outcome

## Falsification
The experiment itself is the falsification of the Coinage.

## Termination
One-shot. Result determines successor.