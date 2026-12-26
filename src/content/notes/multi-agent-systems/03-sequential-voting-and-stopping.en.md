---
subject: "Self Learning"
chapter: 3
title: "Sequential Voting and Stopping — How much is a two-vote lead worth?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="03">
<summary>Multi-Agent Systems <span>03 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/" aria-current="page"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Two agents inspect a proposed patch and both say it passes. A third call would be wasted under a rule that always takes the best of three. On a second patch the first four responses alternate pass, fail, pass, fail. The same third call would have settled that case in favour of passing, but the fourth removes the lead. A reviewer who asks for a two-vote lead stops after two calls on the first patch and is still waiting on the second.

## A running difference

Code a pass vote as $+1$ and a fail vote as $-1$. Add each to a running total $S_t$ starting at zero. A **stopping time** is a time whose arrival can be recognised using only the observations already available. The first time $|S_t|=k$ qualifies. The time of the last wrong answer in a batch generally requires knowledge of the future and of the correct label.

Choose pass at the upper boundary and fail at the lower one. Consecutive agreement is unnecessary. Pass, fail, pass, pass reaches the upper boundary for $k=2$. A rule waiting for the first repeated label would already have selected pass at the third observation. With many possible labels the distinction grows. Two copies of one obscure answer can arrive before any alternative has had time to accumulate support. First-to-repeat sampling explicitly uses that collision as its stopping event.<sup>[1](#ref-1)</sup>

## Wald’s test

Suppose that under either true label each vote independently gives the right answer with known probability $p>1/2$. Compare the simple hypotheses that the patch passes and that it fails. A pass vote has likelihood ratio $p/(1-p)$ in favour of passing. A fail vote has the reciprocal ratio. Independence turns the joint ratio into a product. Taking logs gives

$$
L_t=S_t\log\frac{p}{1-p}.
$$

Wald's **sequential probability ratio test** continues while the likelihood ratio lies between two boundaries. Here symmetric boundaries on the log scale are exactly a lead rule when placed at integer multiples of one increment. A stronger voter supplies more evidence per step. With unequal reliabilities the increments differ and an unweighted lead loses this interpretation.<sup>[2](#ref-2)</sup>

**Theorem.** For independent identically distributed observations under two simple hypotheses, under the usual finite stopping and integrability conditions, the sequential probability ratio test minimises expected sample size under each hypothesis among tests with no greater error probabilities of either kind. Compare attained errors. A discrete step can overshoot a nominal likelihood threshold, which complicates approximate boundary formulae. The integer boundaries here avoid that overshoot. Across real patches a known common vote accuracy is an early casualty because difficulty changes with the patch.<sup>[2](#ref-2)</sup>

## Error and duration

Orient the walk towards the true answer for analysis. Let $e$ denote the probability of hitting the wrong boundary. Reflect every path ending at $+k$ by reversing each sign. It now ends at $-k$ at precisely the same step and has stayed inside until then. The original path has $k$ more correct than incorrect moves, so it is $[p/(1-p)]^k$ times as probable as its reflection. Summing over paths gives

$$
e=\frac{1}{1+[p/(1-p)]^k}.
$$

The expected signed increment is $2p-1$. Every step that is taken has this mean because the decision to take it depends only on previous votes. Summing these contributions until the stopping time $T$ gives expected final position $(2p-1)\mathbb E[T]$. The same position is $+k$ with probability $1-e$ and $-k$ otherwise. Hence

$$
\mathbb E[T]=\frac{k(1-2e)}{2p-1}.
$$

The mean exists because a block of $2k$ identical votes forces absorption from any interior state and such a block has positive probability. At chance the drift argument divides by zero. Instead the expected remaining time from position $s$ satisfies $D(s)=1+[D(s-1)+D(s+1)]/2$ with zero boundary values. Substitution gives $D(s)=k^2-s^2$. Starting at zero costs $k^2$ calls for an error rate of one half.

## Experiment

<figure class="cn-figure" data-figure="03-sequential-voting-and-stopping"><picture><img src="/multi-agent-systems/figures/03-sequential-voting-and-stopping.svg" alt="Error against expected calls for a sequential boundary and a randomised fixed panel chosen in advance."></picture></figure>

*Figure 1. At 75% individual accuracy a lead of two costs 3.2 calls on average and misses 10% of decisions.*

<div data-cn-labs data-pagefind-ignore></div>

The illustrative walk keeps only the current difference. At $p=0.75$ the likelihood ratio per correct observation is three. A margin of two therefore gives odds nine to one and error 0.1. The mean is $2(0.8)/0.5=3.2$. At a flat price $c$ per vote the expected cost per answered question is $3.2c$. The calculation excludes timeouts and parallel execution.

A fixed panel cannot have 3.2 members. Choose three with probability 0.9 and five with probability 0.1 before seeing any answers. The mean is exactly 3.2. The corresponding binomial errors are 0.15625 and approximately 0.10352, giving a mixed error near 0.151. The graph joins the comparisons for successive integer boundaries. A fixed-size rule at the nearest odd integer would answer a slightly different cost question.

Increase the margin at a fixed $p$. The expected duration eventually grows almost linearly while the error shrinks geometrically. Near chance the first few margins can be expensive. Plotting one point per method obscures whether paying for the next increment achieves a meaningful improvement. A latency constraint can even favour three simultaneous calls over two or more serial ones.

## What gets counted?

Wang and colleagues sample a fixed collection of reasoning paths. Adaptive-consistency instead checks a stopping criterion as answers arrive. Both can seek the most common output of a generator. A confident estimate of that output can still be wrong about the patch. Keep separate records for agreement with a large reference sample and agreement with an independent test suite.<sup>[3](#ref-3), [4](#ref-4)</sup>

A practical controller sets a cap. Suppose the cap is four and the lead requirement is two. The only unabsorbed paths at four are ties because the lead must be even. A fair coin on those ties adds half their probability to unconditional error. Abstention sends them to another reviewer. Report coverage, correctness among returned answers and total calls divided by returned answers. Counting only the calls on successes rewards a system for hiding its hardest inputs.

The BARS proposal separates early success from refusal when the remaining allowance is inadequate. A useful diagnostic follows without a distributional assumption. At current absolute lead $b$ with $m$ calls left, the best attainable lead is $b+m$. If that falls short of the required margin, another call cannot yield an accepted decision under this rule.<sup>[5](#ref-5)</sup>

**Open question.** Would a debate beat this walk on the same patches? Start both procedures with identical proposals. Price every prompt, repeated context, sampled explanation and judge call. The PACE comparison highlights why equal agent counts alone leave resource differences. Match expected tokens within difficulty groups and publish the tail of the latency distribution. An extra round may exchange evidence or simply buy a longer sample.<sup>[6](#ref-6)</sup>

There is a useful check on the stopping calculation that uses only pairs of calls. At margin two, a mixed pair returns the process to zero. A matching pair ends it. With individual accuracy three quarters, the probability of ending a pair at either boundary is ten sixteenths. The expected number of pairs is its reciprocal, or 1.6. Only one of those ten sixteenths corresponds to a pair of mistakes. Dividing gives the same conditional error of one tenth and the same mean duration as the path argument.

## Summary

A fixed lead implements a likelihood boundary for equally reliable independent binary votes. It saves calls on decisive cases and spends them on ambiguous ones. Matching mean cost requires an explicit fixed-panel comparator. A cap changes both the error calculation and the meaning of an answered case.

## Active recall

<details>
<summary>1. Why can a lead measure evidence?</summary>

Each independent vote contributes the same absolute log likelihood increment. The signs cancel until only the net margin remains.

</details>

<details>
<summary>2. What if the same agent repeats its first judgement?</summary>

Later reports have conditional likelihood ratio one given the first. The lead rises without the corresponding reduction in risk.

</details>

<details>
<summary>3. How long does a fair walk take at margin four?</summary>

The mean from zero is $4^2=16$ calls. The probability of either answer remains one half.

</details>

<details>
<summary>4. What should adaptive sampling be scored against?</summary>

Measure agreement with the generator’s modal answer separately from correctness against a verified label. Saving samples on a systematic mistake can look excellent on agreement alone.

</details>

<details>
<summary>5. Can a four-call cap preserve the uncapped guarantee?</summary>

No. Alternating responses can leave the walk undecided. A tie policy introduces fresh errors or removes cases from coverage.

</details>

## References

1. <a id="ref-1"></a>Bar Alon et al. [First-to-Repeat Sampling (F2R): Adaptive Majority Voting at a Fraction of the Cost](https://arxiv.org/abs/2612.08857). arXiv:2612.08857 (2026).
2. <a id="ref-2"></a>Lasse Fischer et al. [Improving Wald's (approximate) sequential probability ratio test by avoiding overshoot](https://arxiv.org/abs/2410.16076). arXiv:2410.16076 (2024).
3. <a id="ref-3"></a>Xuezhi Wang et al. [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://arxiv.org/abs/2203.11171). ICLR (2023).
4. <a id="ref-4"></a>Pranjal Aggarwal et al. [Let's Sample Step by Step: Adaptive-Consistency for Efficient Reasoning and Coding with LLMs](https://arxiv.org/abs/2305.11860). arXiv:2305.11860 (2023).
5. <a id="ref-5"></a>Shenxi Liu et al. [BARS: Budget-Aware Sequential Sampling with Refusal for Majority Identification under Unknown Distributions](https://arxiv.org/abs/2611.14171). arXiv:2611.14171 (2026).
6. <a id="ref-6"></a>Seyed Mahmoud Sajjadi Mohammadabadi. [PACE: More Agents, More Samples, or More Thinking? Untangling Coordination, Ensembling, and Test-Time Compute in Multi-Agent LLMs](https://arxiv.org/abs/2611.17610). arXiv:2611.17610 (2026).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
