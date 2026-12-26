---
subject: "Self Learning"
chapter: 14
title: "Value of Information — Which question is worth asking?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="14">
<summary>Multi-Agent Systems <span>14 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/" aria-current="page"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

A sorting agent places a package in the red bin with probability 0.7 of being right. A scanner can read the damaged label with accuracy 0.85. A clerk can instead confirm the package weight almost perfectly, but both bins accept that weight. The controller pays for the weight because it expects a more reliable answer. The reading removes uncertainty and leaves the sorting decision exactly where it was.

## Actions and consequences

Let a state $y$ specify the correct bin. An action $a$ selects a bin and a **utility** $U(a,y)$ assigns a numerical value to the consequence. Use one point for correct sorting and zero otherwise. For a given distribution over states, the expected utility of an action is the probability-weighted average of its consequences. A decision maker maximising expected utility chooses the action with the largest such average. The scale matters when subtracting costs. Express the price of reading a label in the same units as the reward.<sup>[1](#ref-1)</sup>

Write $\pi$ for the probability of red. Without a check the best expected score is $V_0=\max(\pi,1-\pi)$. **Perfect information** reveals the correct state before commitment. The decision maker then earns one point for certain. The expected value of perfect information, EVPI, is $1-V_0$. At a prior of 0.7 the upper bound on any useful inspection fee is 0.3. If the package has already left, even perfect knowledge may have no value for the completed action. Applications to structural inspection likewise tie the value of a label to the available decisions.<sup>[2](#ref-2)</sup>

For an imperfect observation $X$, define the **expected value of sample information** before costs by

$$
\mathrm{EVSI}=\sum_x P(x)\max_a \mathbb E[U(a,Y)\mid x]-V_0.
$$

The maximum is inside the sum because each observation permits its own action. Moving it outside would require specifying one action in advance. By averaging conditional expectations that calculation returns exactly the original score.

**Result.** For a correctly specified distribution, an optional observation with unchanged feasible actions and no delay has value between zero and EVPI. Ignoring the observation reproduces the old policy. Seeing the true state permits the best action for each possible state, which bounds any policy based on a noisy signal. If one old optimal action remains optimal after every possible observation, the lower bound is attained. A deadline often breaks the assumption of unchanged actions first. The red conveyor may leave while the controller waits.

## Experiment

<figure class="cn-figure" data-figure="14-value-of-information"><picture><img src="/multi-agent-systems/figures/14-value-of-information.svg" alt="Sample value forms a central peak above a horizontal price line, falling to zero near certain priors."></picture></figure>

*Figure 1. At prior 0.7 a test of accuracy 0.85 raises expected reward by 0.15. Paying 0.05 leaves 0.10.*

<div data-cn-labs data-pagefind-ignore></div>

The illustrative test is symmetrically correct with probability $r$ and reports one of the two colours. A red reading has joint mass $0.7(0.85)=0.595$ with a red package and $0.3(0.15)=0.045$ with a blue one. Red wins that branch. A blue reading has mass 0.105 with red and 0.255 with blue. Blue wins there. The expected reward is the sum of the larger joint masses, $0.595+0.255=0.85$. Normalising each branch would give the same decision.

Subtract the old reward of 0.7 and then the cost of 0.05. The net gain is one tenth of a point per package. The model retains only bin, signal, price and prior. It omits a reject bin, imperfect execution and later opportunities to rescan. The decision to buy precedes the reading. Charging only when a blue signal appears would price a different contract.

For $r\geq 1/2$, inside the region $1-r<\pi<r$ either reading can determine the action. Outside it the prior favourite remains optimal even after contrary evidence. Thus sample value is $\max(0,r-V_0)$. At positive price $c$ the test strictly pays when $1-r+c<\pi<r-c$. In the preset the interval runs from 0.20 to 0.80, excluding both endpoints. At either endpoint the controller is indifferent.

Move the prior to 0.9 and test accuracy to 0.8. A blue report reduces red odds from nine to $9/4$. Red still wins. The report changes the posterior and has positive mutual information with the state. Its value for this action is zero. Under a higher penalty for misrouting blue packages, the decision boundary could move and restore the value of the same test.

There is a second practical boundary. If the controller can decline a package for a fixed payment, a reading might move it from declining to sorting even when the favoured colour never changes. Include the decline option in both maxima before pricing the test. A change in the preferred label is only one way to change the action.

## Choosing a question

**Active feature acquisition** treats each unobserved input as an action with a price. The state includes observed values and a mask of which features are available. The controller can buy a feature, update the conditional distribution of the remaining ones or stop and decide. Li and Oliva use a generative surrogate to model dependencies between features and guide acquisition. A feature that was valuable at the beginning can become redundant after another reading.<sup>[3](#ref-3)</sup>

Suppose one teammate can send a one-bit colour judgement before dispatch with probability 0.6. Conditional on timely arrival its sample value is 0.15. If lateness is independent of the state and silence leaves the original action available, expected gross value is 0.09. Another teammate guarantees a weaker reading worth 0.10. With equal prices the second wins. A bandwidth limit may rule out sending an entire photograph even when an expert could use it better than a one-bit judgement.

**Age of information** measures time since generation of the freshest update delivered so far. At time $t$, if that generation time is $u(t)$, age is $t-u(t)$. It grows between arrivals and falls when a newer measurement arrives. A delayed old packet cannot make the freshest timestamp older. Kaul, Yates and Gruteser study the update process and the effect of delivery delays. A fresh weight reading can have lower decision value than yesterday's still valid routing instruction. Model how the hidden state evolves before translating age into utility.<sup>[4](#ref-4), [5](#ref-5)</sup>

## Credit and missing alternatives

For a set of sources $S$ define $v(S)$ as the expected improvement attainable with those sources. A **Shapley value** gives each source its marginal increase in value averaged over all possible arrival orders. Suppose a label scan alone adds 0.15, a clerk alone adds 0.10 and together they add 0.18. The scan gets half of $0.15+0.08$, or 0.115. The clerk gets half of $0.10+0.03$, or 0.065. The shares sum to 0.18. Chi and colleagues study learning such utility information for graph inference data valuation. The sorting calculation uses its own coalition values.<sup>[6](#ref-6)</sup>

Logs contain outcomes for the acquired readings and chosen actions. A naive comparison penalises the scanner if only difficult packages reach it. Record the probability of each acquisition under the logging policy. Under randomised assignment given recorded context and positive probability for every action the target policy might choose, inverse probability weighting can reconstruct average rewards. Doubly robust estimators combine a reward model with a correction from observed outcomes. No reweighting can reveal a never-tried action in a region with zero support.<sup>[7](#ref-7)</sup>

**Open question.** Could two checks be valuable together while neither pays alone? Test packages whose route depends on whether two marks match. Either independent fair mark alone leaves the match probability at one half. Reading both determines it. A greedy controller stopping after comparing single checks misses the pair.

## Summary

The scan pays because a blue reading reverses the choice often enough to cover its cost. The weight reading cannot change the bin. Price a message by the best action it enables before the opportunity expires.

## Active recall

<details>
<summary>1. Why maximise separately for each possible reading?</summary>

The action follows the observation. Choosing one action for all readings removes the flexibility being valued.

</details>

<details>
<summary>2. What if arrival is too late to change bins?</summary>

The original decision remains fixed, so the immediate sample value falls to zero.

</details>

<details>
<summary>3. What is the largest useful fee at prior 0.6 and accuracy 0.8?</summary>

The test earns 0.8 against 0.6. A fee of 0.2 breaks even and a smaller fee yields a gain.

</details>

<details>
<summary>4. What must a logging system record to support reweighting?</summary>

It needs context, action, outcome and the probability of that action under the logging policy. Check overlap with the target policy.

</details>

<details>
<summary>5. Why might the freshest message lose?</summary>

It may concern a variable unrelated to the choice. A slower report about the decisive state can still change the action.

</details>

## References

1. <a id="ref-1"></a>Stuart Russell and Peter Norvig. [Rational decisions](https://aima.eecs.berkeley.edu/~russell/aima/2nd-ed/slides-pdf/chapter16.pdf). Artificial Intelligence: A Modern Approach, second edition, chapter 16 slides (2003).
2. <a id="ref-2"></a>Aidan J. Hughes et al. [On robust risk-based active-learning algorithms for enhanced decision support](https://arxiv.org/abs/2201.02555). arXiv:2201.02555 (2022).
3. <a id="ref-3"></a>Yang Li and Junier Oliva. [Active Feature Acquisition with Generative Surrogate Models](https://proceedings.mlr.press/v139/li21p.html). ICML (2021).
4. <a id="ref-4"></a>Sanjit Kaul, Roy Yates and Marco Gruteser. [Real-Time Status: How Often Should One Update?](https://www.winlab.rutgers.edu/~gruteser/papers/sanjitnew.pdf). IEEE INFOCOM (2012).
5. <a id="ref-5"></a>Roy D. Yates et al. [Age of Information: An Introduction and Survey](https://arxiv.org/abs/2007.08564). arXiv:2007.08564 (2020).
6. <a id="ref-6"></a>Hongliang Chi et al. [Shapley-Guided Utility Learning for Effective Graph Inference Data Valuation](https://arxiv.org/abs/2503.18195). arXiv:2503.18195 (2025).
7. <a id="ref-7"></a>Miroslav Dudík, John Langford and Lihong Li. [Doubly Robust Policy Evaluation and Learning](https://arxiv.org/abs/1103.4601). arXiv:1103.4601 (2011).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
