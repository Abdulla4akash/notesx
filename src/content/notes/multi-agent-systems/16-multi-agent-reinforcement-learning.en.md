---
subject: "Self Learning"
chapter: 16
title: "Multi-Agent Reinforcement Learning — Which convention will two learners discover?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="16">
<summary>Multi-Agent Systems <span>16 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/" aria-current="page"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Two robots must lift a beam together. Both lift and each earns four points. Waiting safely earns two points regardless of the partner's action. A robot that lifts alone loses one point. The first robot tries lifting quite often. The second learns that lifting usually pays and begins to join in. Replace the first robot by a cautious partner and the same training procedure can lead both to wait indefinitely.

## Strategic interaction

A **game** specifies players, the actions available to each and the payoff each receives for every joint choice. A **strategy** may randomise over actions. A best response maximises a player's expected payoff against the specified strategies of the others. A **Nash equilibrium** is a profile of strategies in which every player's strategy is a best response. No player can improve by changing alone while the others stay fixed.

Both lifting and both waiting are pure equilibria. Against a lifter, lifting earns four rather than two. Against a waiting partner, waiting earns two while an attempted lift incurs the penalty. Joint lifting gives both robots a higher payoff, yet a unilateral departure from joint waiting is costly. Equilibrium therefore leaves a selection problem. The locally safe convention can persist even when both players would prefer a coordinated change.

Let $b$ be the probability that the partner lifts and let $k$ be the nonnegative penalty magnitude. Lifting has expected payoff $4b-k(1-b)$. Compare it with two. The partner probability required for indifference is

$$
b_*=\frac{2+k}{4+k}.
$$

If both robots independently lift with this probability, each is indifferent and randomising is a best response. This supplies a third, mixed equilibrium. A larger penalty raises the threshold even though it changes neither payoff on the two coordinated outcomes.

## From a game to a learning problem

A **Markov game** adds a state, a transition distribution conditional on state and joint action, and a reward function for each player. Policies can condition on the state or on private observation histories when access is limited. Each player seeks to maximise expected discounted future rewards. The beam might move after a successful lift, changing both the next observation and the remaining work. Littman develops the Markov game perspective for reinforcement learning.<sup>[1](#ref-1)</sup>

An independent learner can treat the other robot as part of the environment and update its own action values. For a fixed partner policy, averaging the transition law over partner actions gives an effective transition model. As the partner learns, those averaging weights change. The learner now faces **non-stationarity**. A replay buffer can contain many examples of a failed lift collected before the partner learnt to join. Those examples estimate the return against an earlier policy.<sup>[2](#ref-2)</sup>

## Experiment

<figure class="cn-figure" data-figure="16-multi-agent-reinforcement-learning"><picture><img src="/multi-agent-systems/figures/16-multi-agent-reinforcement-learning.svg" alt="The two lifting probabilities converge towards one above an indifference threshold of 0.6."></picture></figure>

*Figure 1. Starting from 0.7 and 0.6 with penalty one, the second learner moves to 0.618 on its first update. Both approach lifting.*

<div data-cn-labs data-pagefind-ignore></div>

Use a repeated one-state game. Each learner increases the probability of a sampled action in proportion to its advantage over an action-independent baseline. For a binary choice, write $I$ for the lift indicator, $p$ for its current probability and $R$ for the sampled reward. An illustrative increment proportional to $(I-p)R$ has mean $p(1-p)$ times the payoff difference between lifting and waiting. Subtracting a constant baseline from $R$ leaves that mean unchanged.

The experiment applies this expected increment directly. With learning rate 0.15, the first learner updates according to

$$
p'=p+0.15p(1-p)[(4+k)b-k-2].
$$

The second uses the same rule with the two probabilities exchanged. Both read the old values before either update takes effect. This deterministic approximation omits sampling noise, exploration bonuses, state transitions and communication. The range of penalties keeps the expected step inside the probability interval. An implementation sampling individual rewards would need to check its own bounds.

At the first setting A sees a partner exactly at the threshold, so A stays at 0.7. B sees a payoff difference of $5(0.7)-3=0.5$. Its increment is $0.15(0.6)(0.4)(0.5)=0.018$. Now both partners exceed the threshold. Their probabilities increase towards one. At penalty three the threshold is $5/7$, above both starting values. The two probabilities decrease towards zero.

Start both at 0.6 with penalty one. They remain exactly indifferent in the mean dynamics. A small common upward perturbation pushes both towards lifting and a downward perturbation towards waiting. The readout calls a trajectory near a pure equilibrium only when both probabilities are within one percentage point of the same endpoint after sixty updates. A finite trace alone cannot establish general convergence.

## Who earned the reward?

In **centralised training with decentralised execution**, a trainer may observe the joint state and actions while fitting a critic. Each deployed actor must still choose from its own observations and permitted messages. A critic that can see the other robot's intention during training cannot silently pass that information to the actor at deployment.

For a shared team return $G$, a **difference reward** subtracts the return obtained by replacing one participant's action with a designated default while keeping the rest fixed. Suppose the team earns eight on a joint lift and one when only B lifts. A's contribution relative to waiting is seven. The number depends on the chosen default and may require another simulation.<sup>[3](#ref-3)</sup>

COMA uses a central action-value estimate and averages over the focal agent's possible actions under its policy, holding the other actions fixed. If A lifts with probability 0.7, the baseline in the example is $0.7(8)+0.3(1)=5.9$. The advantage of the joint lift is 2.1. Conditioning on the other actions removes variation irrelevant to A's choice without requiring a single arbitrary replacement.<sup>[3](#ref-3)</sup>

**Value factorisation** instead builds a team value from local utilities. QMIX constrains its mixing function to be nondecreasing in each local value. With a fixed state and independently feasible actions, replacing each action by a local maximiser cannot lower the joint value. This explains why local greedy execution works for the represented function. If A's preferred action reverses with B's hidden action, a single local ordering may be unable to represent the required comparisons.<sup>[4](#ref-4)</sup>

## Learning a common language

Agents can learn discrete communication actions through reward or use a differentiable channel during training, as in DIAL. A pulse meaning “lift now” to one trained pair could mean “stay clear” to another. **Self-play** trains against copies or evolving versions of a policy. Good performance within a pair can conceal arbitrary conventions. Other-Play uses symmetries to discourage dependence on conventions that independently trained partners cannot be expected to share.<sup>[5](#ref-5), [6](#ref-6)</sup>

**Ad hoc teamwork** requires collaboration without prior coordination with the particular partner. Evaluate against held-out policies and measure the first encounter separately from adaptation. Qu and colleagues study strategic risk aversion under uncertainty about partners. Protecting against a poorly coordinated lift may improve the lower tail of returns while making the best coordinated outcome less frequent. Report both.<sup>[7](#ref-7), [8](#ref-8)</sup>

MMedAgent-RL trains collaboration for multimodal reasoning. Liu and colleagues use self-debate reinforcement learning to prepare models to process alternative reasoning paths. For a language team, hold the initial proposals fixed and exchange trained and unfamiliar critics. Score whether the recipient uses a valid correction when its wording and speaker change.<sup>[9](#ref-9), [10](#ref-10)</sup>

**Open question.** Does a learned message transfer because of its content or because partners memorised its code? Permute message symbols at evaluation and separately replace the sender while preserving the agreed dictionary. Different failures identify different dependencies.

## Summary

The lift pays only against a sufficiently willing partner. Learning changes that willingness on both sides. Central critics can improve credit assignment, while unfamiliar partners test which conventions survive beyond training.

## Active recall

<details>
<summary>1. Why is joint waiting an equilibrium?</summary>

Against a waiting partner, lifting alone loses points. Neither robot gains by moving alone.

</details>

<details>
<summary>2. What does a higher penalty change?</summary>

It increases the partner probability needed to justify lifting and can move the starting pair into the waiting region.

</details>

<details>
<summary>3. What is the mixed equilibrium at penalty two?</summary>

Set six times the partner probability equal to four. Each lifts with probability two thirds.

</details>

<details>
<summary>4. How would one test a shared convention?</summary>

Compare paired training partners with previously unseen partners on the same states. A cross-pair drop suggests dependence on coordination history.

</details>

<details>
<summary>5. Why can the mean update stay at an unstable point?</summary>

Exact indifference gives zero expected increment. Sampled rewards introduce fluctuations that can move both learners away.

</details>

## References

1. <a id="ref-1"></a>Michael L. Littman. [Markov games as a framework for multi-agent reinforcement learning](https://aima.eecs.berkeley.edu/~russell/classes/cs294/f21/papers/Littman_ICML94_Markov_Games.pdf). ICML (1994).
2. <a id="ref-2"></a>Georgios Papoudakis et al. [Benchmarking Multi-Agent Deep Reinforcement Learning Algorithms in Cooperative Tasks](https://arxiv.org/abs/2006.07869). arXiv:2006.07869 (2020).
3. <a id="ref-3"></a>Jakob Foerster et al. [Counterfactual Multi-Agent Policy Gradients](https://arxiv.org/abs/1705.08926). arXiv:1705.08926 (2017).
4. <a id="ref-4"></a>Tabish Rashid et al. [QMIX: Monotonic Value Function Factorisation for Deep Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1803.11485). arXiv:1803.11485 (2018).
5. <a id="ref-5"></a>Jakob N. Foerster et al. [Learning to Communicate with Deep Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1605.06676). arXiv:1605.06676 (2016).
6. <a id="ref-6"></a>Hengyuan Hu et al. ["Other-Play" for Zero-Shot Coordination](https://arxiv.org/abs/2003.02979). arXiv:2003.02979 (2020).
7. <a id="ref-7"></a>Peter Stone et al. [Ad Hoc Autonomous Agent Teams: Collaboration without Pre-Coordination](https://www.cs.utexas.edu/~pstone/Papers/bib2html-links/AAAI10-adhoc.pdf). AAAI (2010).
8. <a id="ref-8"></a>Chengrui Qu et al. [Training Generalizable Collaborative Agents via Strategic Risk Aversion](https://arxiv.org/abs/2602.21515). arXiv:2602.21515 (2026).
9. <a id="ref-9"></a>Peng Xia et al. [MMedAgent-RL: Optimizing Multi-Agent Collaboration for Multimodal Medical Reasoning](https://arxiv.org/abs/2506.00555). arXiv:2506.00555 (2025).
10. <a id="ref-10"></a>Chenxi Liu et al. [Learning from Self-Debate: Preparing Reasoning Models for Multi-Agent Debate](https://arxiv.org/abs/2601.22297). arXiv:2601.22297 (2026).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
