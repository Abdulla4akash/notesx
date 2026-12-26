---
subject: "Self Learning"
chapter: 4
title: "Multi-Agent Debate — Can discussion rescue a minority answer?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="04">
<summary>Multi-Agent Systems <span>04 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/" aria-current="page"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Three agents quote the cost of a return ticket. Two answer £36 by doubling the outward fare of £18. The third answers £30 and points to a line offering the return leg for £12. A vote buys the wrong ticket. After reading the line, one of the first two agents changes its answer and the other asks whether the offer has expired. The revised vote succeeds. In a repetition the third agent apologises for disagreeing and withdraws its quote. That panel achieves unanimity and fails.

## What counts as a round?

In **multi-agent debate**, each participant first answers the question privately. Save the proposed answer, its justification and any observations obtained from tools. In a synchronous round the controller sends each participant a selection of the preceding proposals. Each agent can defend its calculation or replace it. All messages for the next round become visible together. Finally an aggregation rule maps the surviving proposals to one decision. Du and colleagues use this pattern with several instances of a language model.<sup>[1](#ref-1)</sup>

A sequential exchange changes the experiment. If the second reader sees that the first has conceded, the concession supplies a further cue. To isolate the effect of the fare line, replay the same initial answers with and without that line, keeping the order fixed. To measure the effect of order, permute speakers within each replay. Count input tokens each time the fare table appears in a prompt.

Cooperation concerns the shared objective. The speaking roles can still pull in opposite directions. Liang and colleagues assign opposing positions and let a judge manage the exchange. In the ticket case a critic could search specifically for expiry clauses. Its success criterion should reward identifying a genuine restriction even if the original quote survives. Rewarding the critic whenever it secures a reversal would create an incentive to challenge valid fares.<sup>[2](#ref-2)</sup>

## Voting and consensus

A vote permits unresolved disagreement at a fixed deadline. A **consensus protocol** asks agents to endorse a common proposal and may terminate as soon as enough endorse it. Choose the threshold, whether silence counts and the fallback at the round limit. An endorsement of a proposal can cover both its price and conditions. Two agents quoting £30 for different departure dates might agree on a label while rejecting each other's proposals. Kaesberg and colleagues distinguish several voting and agreement rules across knowledge and reasoning tasks.<sup>[3](#ref-3)</sup>

Consider strict unanimity with a two-round limit. A single stubborn reader can block the cheaper fare. If unresolved cases go to an expert, charge the referrals and report their frequency. Scoring only resolved cases can favour a protocol that silently drops ambiguous offers. If the fallback is majority voting, record how often it supplies the final answer. The comparison now involves a stopping rule as well as a way to combine proposals.

## A neutral exchange

Let $X_t$ be the fraction of agents correct after round $t$ and let $H_t$ contain the entire history through that round, including the truth for the analyst. Each of $n$ agents independently copies a uniformly sampled member of the current panel, allowing itself. Conditional on $X_t=x$, the next correct count is binomial with parameters $n$ and $x$. Therefore

$$
\mathbb E[X_{t+1}\mid H_t]=X_t.
$$

A process with this property and finite absolute expectations is a **martingale**. Taking expectations again shows that mean correctness stays at its initial level. This does allow fluctuations. At a split of two correct and one wrong, all three copy the wrong answer with probability $1/27$. At unanimity every draw reproduces the same answer. The conditional variance of the next share is $x(1-x)/n$, so disagreement creates the variation that can destroy it.

**Result.** In this finite copying model the probability of eventual correct unanimity equals the initial correct fraction. From every mixed state there is a positive probability of unanimous copying in one step. The minimum of these probabilities over finitely many states is positive, so survival without absorption decays at least geometrically. The share is bounded by one. Its limiting expectation therefore equals the common expectation at every finite round. At absorption the share is exactly the indicator of correct unanimity.

The first questionable assumption is equal influence. A reader who checks the quoted clause can prefer a minority source. Choi, Zhu and Li give a related martingale result for individual belief updates with Dirichlet counts. Their condition equates a participant's current belief with the mean belief of its neighbours. In the copying example individuals can have quite different conditional expectations from their own previous answers. Uniform sampling preserves the panel mean. These are distinct claims.<sup>[4](#ref-4)</sup>

## Experiment

<figure class="cn-figure" data-figure="04-multi-agent-debate"><picture><img src="/multi-agent-systems/figures/04-multi-agent-debate.svg" alt="A rising curve for valid cues separates from the flat mean under uniform copying."></picture></figure>

*Figure 1. Starting at 60%, a 10% chance of a decisive valid cue per revision gives 67.6% after two rounds.*

<div data-cn-labs data-pagefind-ignore></div>

Give each reviser probability $b$ of finding and applying a decisive valid argument. Otherwise it copies as before. The cue can come from rechecking the original table even if nobody currently quotes it. This illustrative source of fresh evidence makes an initially unanimous mistake reversible. The state remains the correct fraction. The model omits argument length, misleading cues and persistent differences in skill.

The next conditional mean is $b+(1-b)x$. Since this is affine in $x$, we can propagate expectations exactly. Starting at 0.6 with $b=0.1$, the first step adds one tenth of 0.4 and reaches 0.64. The second adds 0.036 and reaches 0.676. After $t$ steps the remaining expected error is $(1-X_0)(1-b)^t$. The graph gives the mean over repetitions. A single team of five can never display exactly 67.6% correct.

Set the cue probability to zero. Starting from three correct answers among five, the first vote is certain to succeed. Waiting for unanimity now succeeds with probability only 0.6. Starting instead from two correct answers, it rescues a certain defeat with probability 0.4. A flat mean places no corresponding constraint on the chance of crossing a majority threshold.

## What the comparisons identify

Du and colleagues report better GSM8K accuracy for their ChatGPT-3.5 team with three agents and two debate rounds than for their majority baseline. The revisions cost additional generations. Smit and colleagues examine the sensitivity of comparisons to prompts and configurations, including cost against MedQA accuracy. A gain over one prompt leaves open what the same expenditure on independent attempts could achieve.<sup>[1](#ref-1), [5](#ref-5)</sup>

In Table 1 of Choi and colleagues, five Qwen2.5-7B-Instruct agents on GSM8K reach 94% with a simple vote and 88.67% with decentralised debate at $T=2$. The vote also beats their single-agent baseline. Under those conditions attributing the gain over one call to discussion would give the wrong sign for the incremental comparison. Model, prompts and sampling differ from the earlier study.<sup>[4](#ref-4)</sup>

Wu and colleagues vary team composition on Knight–Knave–Spy puzzles. Their three-agent comparisons distinguish strong and weak homogeneous teams and track whether correct minority reasoning survives. They find participant capability important and use a separate evaluator to assess reasons for revision. An evaluator's assessment still needs checking against the puzzle rules. SVR-MAD instead uses signals from before and during debate to select useful communication. Its scores offer a routing heuristic without requiring a calibrated likelihood model.<sup>[6](#ref-6), [7](#ref-7)</sup>

**Open question.** Does reading the argument help once the answer is visible? Give half the panels a valid fare clause and half a clause of equal length for another route, both beside the same price. A selective increase in justified corrections would distinguish use of the clause from attraction to a cheaper number.

## Summary

The return fare wins when readers use the applicable clause. Neutral copying can produce agreement while preserving expected individual accuracy. Score the initial vote, the revised vote and the price of reaching each decision separately.

## Active recall

<details>
<summary>1. Why save the private proposals?</summary>

They give the exact vote available before anyone saw a peer and reveal whether a correct option was already present.

</details>

<details>
<summary>2. What changes if one speaker is always copied?</summary>

Its answer determines the next panel. Conditional mean correctness becomes that speaker’s indicator, which can differ from the current fraction.

</details>

<details>
<summary>3. How often does neutral copying rescue one correct reader among four by unanimity?</summary>

The absorbing share is zero or one and has expectation one quarter. Correct unanimity therefore occurs with probability one quarter.

</details>

<details>
<summary>4. What does the Qwen comparison isolate?</summary>

With five agents the initial vote beats the specified two-round protocol on GSM8K. A comparison only with one call would mix sampling and interaction.

</details>

<details>
<summary>5. Why might the rising curve overstate improvement?</summary>

It supplies perfectly diagnostic cues even after every agent has lost the right answer. A closed transcript may lack the missing premise entirely.

</details>

## References

1. <a id="ref-1"></a>Yilun Du et al. [Improving Factuality and Reasoning in Language Models through Multiagent Debate](https://proceedings.mlr.press/v235/du24e.html). ICML (2024).
2. <a id="ref-2"></a>Tian Liang et al. [Encouraging Divergent Thinking in Large Language Models through Multi-Agent Debate](https://aclanthology.org/2024.emnlp-main.992/). Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing.
3. <a id="ref-3"></a>Lars Benedikt Kaesberg et al. [Voting or Consensus? Decision-Making in Multi-Agent Debate](https://aclanthology.org/2025.findings-acl.606/). Findings of the Association for Computational Linguistics: ACL 2025.
4. <a id="ref-4"></a>Hyeong Kyu Choi, Xiaojin Zhu and Sharon Li. [Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?](https://arxiv.org/abs/2508.17536). arXiv:2508.17536 (2025).
5. <a id="ref-5"></a>Andries Petrus Smit et al. [Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs](https://proceedings.mlr.press/v235/smit24a.html). ICML (2024).
6. <a id="ref-6"></a>Haolun Wu, Zhenkun Li and Lingyao Li. [Can LLM Agents Really Debate? A Controlled Study of Multi-Agent Debate in Logical Reasoning](https://arxiv.org/abs/2511.07784). arXiv:2511.07784 (2025).
7. <a id="ref-7"></a>Weifan Jiang et al. [SVR-MAD: A Bayesian-Inspired Framework for Posterior-Guided Multi-Agent Debate](https://aclanthology.org/2026.findings-emnlp.483/). Findings of the Association for Computational Linguistics: EMNLP 2026.

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
