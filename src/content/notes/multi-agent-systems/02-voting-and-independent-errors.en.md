---
subject: "Self Learning"
chapter: 2
title: "Voting and Independent Errors — When does another vote help?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="02">
<summary>Multi-Agent Systems <span>02 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/" aria-current="page"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Three route agents say the bridge is open. Each has read a different bulletin. The first quotes the morning inspection, the second quotes a newspaper and the third quotes a navigation service. All three publications trace back to the same inspection. If the inspector missed the closure, changing the number of agents reading that report changes nothing about the outcome. Three inspectors visiting separately would give a different calculation.

## From answers to a decision

A **majority** requires strictly more than half the votes. With three binary answers, one option always meets this threshold. A **plurality** requires the largest count. Among seven agents split three, two and two across routes, the first route wins a plurality and lacks a majority. A system requiring a majority might seek another report or withhold judgement. Specify the denominator when some agents abstain. A majority of the returned answers can be a minority of the original panel. Charge any extra requests to the same resource budget as the original panel.<sup>[1](#ref-1)</sup>

For a language model the vote also requires a mapping from text to alternatives. A duration of one hour and a duration of sixty minutes should usually map to one label. A route with a toll and the same route without permission to pay it might need distinct labels. Freeze this mapping before scoring. A generous merger applied only to correct responses silently improves the apparent strength of the vote.

## The independent jury

Fix a true binary answer $y$. Let $X_i$ equal one if $a_i=y$ and zero otherwise. Suppose the indicators are independent with the same probability $p$ of success given either truth. For odd $n$, majority accuracy is the upper tail of a binomial distribution.

$$
M_n(p)=\sum_{j>n/2}^{n}\binom nj p^j(1-p)^{n-j}.
$$

Each term counts the possible sets of correct agents of size $j$ and multiplies by the probability of a particular set. For three agents there are three ways to have exactly two successes and one way to have all three. At $p=0.7$, the probability is $3(0.7)^2(0.3)+(0.7)^3=0.784$.

**Condorcet jury theorem.** For sincere binary votes under these assumptions and fixed $p>1/2$, accuracy increases along odd panel sizes and tends to one. For the limit, the fraction correct converges in probability to $p$ by the law of large numbers. The threshold lies a positive distance below that limit. At chance the probability stays at one half by symmetry. Below chance a large majority becomes reliably wrong. The common competence assumption matters when adding a new type of voter.<sup>[2](#ref-2)</sup>

For the finite improvement, add two voters to a panel of $2j-1$. Only an old margin of one can reverse. The new pair must both be right to repair a loss or both wrong to spoil a win. The two old configurations have equal combinatorial coefficients. Subtraction gives

$$
M_{2j+1}-M_{2j-1}=\binom{2j}{j}[p(1-p)]^j(p-1/2).
$$

This also gives a short recurrence for plotting the curve. It identifies the cases on which extra votes earn their cost. On a unanimous panel of five, two additional votes cannot reverse the winner.

## Shared errors

Independence usually fails first when agents consult the same bulletin. Assume equal marginal accuracy and common pairwise correlation $\rho$ between the error indicators. Complementing both indicators leaves their correlation unchanged. Expand the variance of the sample mean by adding the $n$ variances and $n(n-1)$ ordered covariances.

$$
\mathrm{Var}(\bar X)=\frac{p(1-p)}{n}[1+(n-1)\rho].
$$

Equating this variance to that of independent votes gives the **effective sample size** $n_{\rm eff}=n/[1+(n-1)\rho]$. At correlation one half, three reports have the precision of one and a half independent reports for estimating a mean. Substituting this fractional count into a binomial tail would assume a distribution that the variance calculation never supplied.

For example, consider an exchangeable panel of three. First draw the total number correct, then allocate those successes uniformly. One distribution puts probability one quarter on zero and three quarters on two. Another puts three quarters on one and one quarter on three. Both have mean count 1.5 and expected number of correct unordered pairs 0.75. Each voter succeeds half the time and each pair succeeds jointly one quarter of the time. Pairwise correlation vanishes in both panels, yet majority accuracy is 75% in one and 25% in the other.

## Experiment

Specify a joint distribution explicitly. With probability $\rho$ the team uses one shared Bernoulli draw. Otherwise every agent draws independently. Each agent retains accuracy $p$. Joint success for a pair has probability $\rho p+(1-\rho)p^2$, giving correlation $\rho$ for nondegenerate votes. This illustrative model allows only nonnegative dependence and omits differences in expertise.

<figure class="cn-figure" data-figure="02-voting-and-independent-errors"><picture><img src="/multi-agent-systems/figures/02-voting-and-independent-errors.svg" alt="Majority accuracy climbs with odd team size towards a horizontal limit below certainty."></picture></figure>

*Figure 1. Three agents with 70% accuracy and correlation 0.5 achieve 74.2%. The dashed limit is 85%.*

<div data-cn-labs data-pagefind-ignore></div>

The mixed accuracy is $\rho p+(1-\rho)M_n(p)$. At the marked point, half the runs give success probability 0.7 and half give 0.784. Their average is 0.742. For fixed competence above chance the independent part tends to certainty, leaving a limiting error of $\rho(1-p)=0.15$. Moving the correlation to one flattens the curve. This ceiling belongs to the specified mixture. Shared variation confined to easy cases could give a different limit.

## Samples from a single model

**Self-consistency** draws several reasoning paths from one model and pools their final labels. In the GSM8K comparison with LaMDA-137B, forty sampled paths outperformed greedy decoding and the comparison using forty prompt permutations. This is evidence for sampling on those arithmetic problems. The samples share model weights and the question.<sup>[3](#ref-3)</sup>

Independent random seeds can generate conditionally independent samples for a fixed prompt while pooled correctness indicators remain correlated across questions. Let $p_x$ be the probability of a correct sample on item $x$. With independent sampling given the item, the covariance across items is $\mathbb E[p_x^2]-\mathbb E[p_x]^2$. Hard items contribute repeated failures even without any communication. A model that consistently misreads “at most” can concentrate almost all its samples on the same incorrect answer.

Estimate within-item answer frequencies over repeated seeds. Inspect the first incorrect inference on items that produce a confident wrong majority. Replace the common bulletin with independent observations while keeping the number of calls fixed. Gao and colleagues frame the related problem of distinguishing restatements from new observations. Zhao and colleagues separate the availability of a correct proposal from the ability to select it. Count how often any sampled path is correct alongside the accuracy of the winner.<sup>[4](#ref-4), [5](#ref-5)</sup>

**Open question.** Does a different model supply information that another sample cannot? Yang and colleagues compare a mixture of Qwen, Llama and Mistral with single-model runs across team sizes. For a new task match the total tokens and compare overlap of wrong answers at similar individual accuracies. A weaker model can add variety by guessing indiscriminately. Check whether it repairs more narrow losses than it creates.<sup>[6](#ref-6)</sup>

Return to the bridge with a controlled change. Give two readers the morning bulletin and one reader a fresh inspection. Record a vote before and after replacing one old report with another fresh inspection. If the new inspection is decisive only when a second copy arrives, the decision rule rewards duplication. If the controller instead switches immediately on learning that the later inspection supersedes the first, it is using a priority rule. Equal final accuracy on days without a closure would conceal that distinction.

## Summary

A larger independent jury helps when each vote favours the truth. A shared inspection can cap that gain. Pairwise correlation measures the variance cost of repetition, while a prediction for the winner requires a model of the whole panel.

## Active recall

<details>
<summary>1. Why does a pair of extra votes help most near a tie?</summary>

Only a lead of one can flip. Two correct additions repair a narrow loss more often than two wrong additions destroy a narrow win under common competence above chance.

</details>

<details>
<summary>2. What happens if all agents read one deterministic answer?</summary>

Every indicator coincides. The vote inherits the original accuracy for any team size.

</details>

<details>
<summary>3. What is the effective size of nine votes at correlation 0.25?</summary>

The variance multiplier is $1+8(0.25)=3$. Divide nine by three to get three independent votes worth of precision.

</details>

<details>
<summary>4. What does a gain over greedy decoding establish?</summary>

The sampling and aggregation procedure improves that comparison. It leaves open whether mixing models or exchanging messages adds value at equal cost.

</details>

<details>
<summary>5. Why can zero pairwise correlation mislead?</summary>

A constraint on triples can alter the probability of two successes while preserving all pairwise probabilities. The two three-voter constructions give opposite majority tendencies.

</details>

## References

1. <a id="ref-1"></a>Seyed Mahmoud Sajjadi Mohammadabadi. [PACE: More Agents, More Samples, or More Thinking? Untangling Coordination, Ensembling, and Test-Time Compute in Multi-Agent LLMs](https://arxiv.org/abs/2611.17610). arXiv:2611.17610 (2026).
2. <a id="ref-2"></a>Álvaro Romaniega. [On the probability of the Condorcet Jury Theorem or the Miracle of Aggregation](https://arxiv.org/abs/2108.00733). arXiv:2108.00733 (2021).
3. <a id="ref-3"></a>Xuezhi Wang et al. [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://arxiv.org/abs/2203.11171). ICLR (2023).
4. <a id="ref-4"></a>Jianxin Gao et al. [Copies or Sources? Measuring How LLM Aggregators Count Restated Evidence in Multi-Agent Systems](https://arxiv.org/abs/2610.06192). arXiv:2610.06192 (2026).
5. <a id="ref-5"></a>Zihao Zhao et al. [When Debate Helps: Proposal Supply and Verification-Aware Readout in Multi-Agent Reasoning](https://arxiv.org/abs/2610.04686). arXiv:2610.04686 (2026).
6. <a id="ref-6"></a>Yingxuan Yang et al. [Understanding Agent Scaling in LLM-Based Multi-Agent Systems via Diversity](https://arxiv.org/abs/2602.03794). arXiv:2602.03794 (2026).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
