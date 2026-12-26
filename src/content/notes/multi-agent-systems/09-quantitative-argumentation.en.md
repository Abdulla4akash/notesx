---
subject: "Self Learning"
chapter: 9
title: "Quantitative Argumentation — How much does an objection matter?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="09">
<summary>Multi-Agent Systems <span>09 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/" aria-current="page"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Two agents predict that a new railway station will open by June. One cites the completed platform and the other a timetable listing the first service. A third predicts a delay because the safety inspection is still pending. A majority favours opening. When the inspector postpones the visit until July, the vote stays two to one. A forecaster wants to challenge the weight given to the inspection without rewriting the rest of the case.

## A signed graph with scores

A **quantitative bipolar argumentation framework** gives each argument $A$ a base score $\tau(A)$ between zero and one and records directed attacks and supports. The base represents the standing of the argument before considering its neighbours. A **gradual semantics** maps the whole framework to final strengths $\sigma(A)$ on a scale. State what the scale means before comparing it with an outcome. A strength of 0.7 can be a ranking signal even when a probability forecast of 70% would be poorly calibrated.<sup>[1](#ref-1), [2](#ref-2)</sup>

Use a tree with the opening claim at the root. The platform report A and timetable B support it. The inspection objection C attacks it. Give the root base 0.5 and the three leaves bases 0.6, 0.5 and 0.4 respectively. A leaf receives no other input, so its strength equals its base under both rules considered here. In a deeper tree evaluate the leaves first and work upwards. Each parent receives the computed strengths of its children.

A timetable can itself face an objection. Suppose the operator used a provisional timetable from the previous year. Attach that objection to B if it challenges the document's relevance. Attach it directly to the root only if it independently argues against opening. Making both connections can count the same failure twice. A signed edge states which claim the evidence bears on and how it enters the calculation.

## DF-QuAD

Rago and colleagues combine arguments of the same polarity using the operation $a+b-ab$. Equivalently take one minus the product of the remaining gaps to one. For an empty group the product is one and the combined strength is zero. Write $S$ for combined support and $T$ for combined attack. The resemblance to the probability of a union does not supply an independence assumption or a probabilistic interpretation.<sup>[1](#ref-1)</sup>

Let $z=S-T$ and let $w$ be the root base. When $z$ is positive, move that fraction of the distance from $w$ to one. When negative, move its absolute magnitude of the distance from $w$ to zero. A compact expression is

$$
\sigma=w+(1-w)\max(z,0)-w\max(-z,0).
$$

This keeps strengths within bounds and joins continuously at balance. A root already close to one has little room for favourable evidence to raise it. A strong objection has more room to lower it. At $w=0.8$ an excess support of 0.2 raises strength by 0.04. An excess attack of 0.2 lowers it by 0.16.

## Experiment

<figure class="cn-figure" data-figure="09-quantitative-argumentation"><picture><img src="/multi-agent-systems/figures/09-quantitative-argumentation.svg" alt="A descending DF-QuAD curve crosses the base when the inspection objection matches combined support."></picture></figure>

*Figure 1. Support scores of 0.6 and 0.5 combine to 0.8. An attack of 0.4 leaves the initially neutral claim at 0.7.*

<div data-cn-labs data-pagefind-ignore></div>

For the illustrative station, $S=1-(0.4)(0.5)=0.8$ and $T=0.4$. Half the unit interval remains above the base, so the root gains $0.5(0.4)=0.2$. Raise C to 0.8 and the root returns to 0.5. Raise it to one and the root falls to 0.4. Even a maximal objection can leave substantial residual strength. If inspection is a legally necessary condition, a hard constraint may be a better representation than a gradual attack.

The plot varies C with all other bases fixed. It omits shared origins, uncertainty about the edges and any feedback from the forecast into construction work. Move both supports to one. Removing either now leaves the other saturating the group. The inability to tell them apart by individual removal is a consequence of the aggregator.

## Quadratic energy

Potyka's quadratic energy model uses a different input. Add supporter strengths and subtract attacker strengths to obtain energy $E$. Define $h(x)=\max(x,0)^2/(1+\max(x,0)^2)$. The instantaneous strength $s$ starts at $w$ and evolves according to<sup>[2](#ref-2)</sup>

$$
\dot s=w-s+(1-w)h(E)-wh(-E).
$$

With fixed leaves the input is constant. The derivative equals a constant target minus the current strength, so deviations from the target decay exponentially. At equilibrium the derivative vanishes. In our tree $E=0.6+0.5-0.4=0.7$. The increase is $0.5(0.49/1.49)$, giving about 0.6644. The difference from 0.7 reflects both the aggregation rule and the response to its result. A cycle makes neighbour strengths time dependent. The constant-input derivation no longer establishes convergence.

**Balance** asks whether cancelling influences leave the base unchanged. **Monotonicity** asks whether stronger support can lower the result with other influences fixed. Specify the comparison of groups when stating either property. Baroni, Rago and Toni analyse these principles for gradual semantics. Here increasing A by a small amount increases combined support by that amount times $1-B$, using B for the second score. The root response is nonnegative and can vanish at saturation. Equal numbers of attackers and supporters alone imply no balance.<sup>[3](#ref-3)</sup>

Potyka also gives an interpretation of neural networks as argumentation frameworks. Signed incoming weights and an activation function can implement a local aggregation and response. An interpretable graph additionally needs a defensible meaning for each unit. A positive weight alone cannot identify which timetable an internal feature represents.<sup>[4](#ref-4)</sup>

## Attribution and challenge

Define the removal contribution of a child as the full root score minus its score after deleting that child and its edge. Without A the root is 0.55, without B it is 0.6 and without C it is 0.9. The three contributions are therefore 0.15, 0.10 and −0.20. Their sum is 0.05, although the change from the base is 0.20. Each comparison gives the other supporter priority over the one being assessed. Averaging marginal effects over insertion orders distributes such interactions differently. Yin, Potyka and Toni distinguish attribution to arguments from attribution to relations.<sup>[5](#ref-5)</sup>

Freedman and colleagues build argumentative language models for claim verification. MArgE combines argumentative evidence from several models. For a forecast, Gorur and colleagues describe agents using retrieved material to build frameworks and a combinator to merge them. Keep a passage identifier and date on every extracted assertion. A retrieval system returning ten copies of one provisional timetable can otherwise manufacture apparently separate support.<sup>[6](#ref-6), [7](#ref-7), [8](#ref-8)</sup>

A vote discards these links. A language judge can inspect the original prose but may change its assessment on a second reading. A fixed graph and semantics give a reproducible response to an edit. ARGORA develops interventions on the argument model. The response to deleting an argument describes that model. It cannot establish what would happen to construction if the platform were physically removed.<sup>[9](#ref-9)</sup>

**Open question.** Does the explanation enable effective contestation? Let a reviewer challenge a date, base or edge, retain both versions and recompute the forecast. Compare the rate of successful factual repairs against an equally timed review of a judge's rationale. Leofante and colleagues motivate the ability to contest a decision as a separate design objective.<sup>[10](#ref-10)</sup>

A deadline gives this comparison a practical test. Freeze the evidence available in March, publish the score and keep later reports in a separate file. Resolve the event against the date of the first passenger service. Counting a ceremonial opening instead would reward a different forecast, however carefully the strengths were calculated.

## Summary

The inspection matters through its strength, target and combination rule. Both calculations respond to a stronger objection, but they disagree about its magnitude. A removal experiment makes that dependence inspectable while leaving factual validation to the reviewer.

## Active recall

<details>
<summary>1. Why combine supporters before comparing them with attackers in DF-QuAD?</summary>

Each polarity saturates separately. A second supporter fills only part of the gap left by the first.

</details>

<details>
<summary>2. What if C rises to 0.8?</summary>

It exactly offsets DF-QuAD support. Quadratic energy remains positive because the unpooled support sum is 1.1.

</details>

<details>
<summary>3. What is the removal contribution of C?</summary>

Without C the score is 0.9. Subtracting from the full 0.7 gives −0.2.

</details>

<details>
<summary>4. How would one audit an extracted support edge?</summary>

Inspect the linked passage, date and target. Recompute after correcting the edge and compare with an independent reading.

</details>

<details>
<summary>5. Why avoid reporting strength as probability immediately?</summary>

The semantics constrains ordering and range. Calibration requires resolved events whose observed frequencies can be compared with the scores.

</details>

## References

1. <a id="ref-1"></a>Antonio Rago et al. [Discontinuity-Free Decision Support with Quantitative Argumentation Debates](https://cdn.aaai.org/ocs/12874/12874-57532-1-PB.pdf). KR (2016).
2. <a id="ref-2"></a>Nico Potyka. [Continuous Dynamical Systems for Weighted Bipolar Argumentation](https://cdn.aaai.org/ocs/17985/17985-78635-1-PB.pdf). KR (2018).
3. <a id="ref-3"></a>Pietro Baroni, Antonio Rago and Francesca Toni. [How Many Properties Do We Need for Gradual Argumentation?](https://cdn.aaai.org/ojs/11544/11544-13-15072-1-2-20201228.pdf). AAAI (2018).
4. <a id="ref-4"></a>Nico Potyka. [Interpreting Neural Networks as Gradual Argumentation Frameworks (Including Proof Appendix)](https://arxiv.org/abs/2012.05738). arXiv:2012.05738 (2020).
5. <a id="ref-5"></a>Xiang Yin, Nico Potyka and Francesca Toni. [Applying Attribution Explanations in Truth-Discovery Quantitative Bipolar Argumentation Frameworks](https://arxiv.org/abs/2409.05831). arXiv:2409.05831 (2024).
6. <a id="ref-6"></a>Gabriel Freedman et al. [Argumentative Large Language Models for Explainable and Contestable Claim Verification](https://arxiv.org/abs/2405.02079). arXiv:2405.02079 (2024).
7. <a id="ref-7"></a>Ming Pok Ng et al. [MArgE: Meshing Argumentative Evidence from Multiple Large Language Models for Justifiable Claim Verification](https://arxiv.org/abs/2508.02584). arXiv:2508.02584 (2025).
8. <a id="ref-8"></a>Deniz Gorur, Antonio Rago and Francesca Toni. [Retrieval- and Argumentation-Enhanced Multi-Agent LLMs for Judgmental Forecasting (Extended Version with Supplementary Material)](https://arxiv.org/abs/2510.24303). arXiv:2510.24303 (2025).
9. <a id="ref-9"></a>Youngjin Jin et al. [ARGORA: Orchestrated Argumentation for Causally Grounded LLM Reasoning and Decision Making](https://arxiv.org/abs/2601.21533). arXiv:2601.21533 (2026).
10. <a id="ref-10"></a>Francesco Leofante et al. [Contestable AI needs Computational Argumentation](https://arxiv.org/abs/2405.10729). arXiv:2405.10729 (2024).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
