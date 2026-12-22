---
subject: "Self Learning"
chapter: 11
title: "Reinforcement Learning — Why a predicted reward can produce no error"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="11">
<summary>Computational Neuroscience <span>11 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/" aria-current="page"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

Early in training, an unexpected drop of juice evokes a brief increase in activity in many midbrain dopamine neurons. After a reliable cue has been learned, activity can increase at the cue and change little at juice delivery. Omit the expected juice and activity can fall near the scheduled delivery time. A theory of reward magnitude alone has difficulty explaining all three observations.<sup>[1](#ref-1)</sup>

## Predict future reward

In **reinforcement learning**, an agent takes action $A_t$ in state $S_t$, receives a scalar reward $R_{t+1}$ and enters $S_{t+1}$. A **policy** $\pi(a\mid s)$ gives the probability of each action in each state. A useful state summarises the past well enough to predict the next outcome given the action. The animal may have to infer this state from partial observations.<sup>[2](#ref-2)</sup>

The **return** is the discounted sum of future rewards. With discount factor $0\leq\gamma<1$,

$$
G_t=R_{t+1}+\gamma G_{t+1}.
$$

A reward two transitions away contributes $\gamma$ times its magnitude. The **state value** $V^\pi(s)$ is the expected return under policy $\pi$ starting in $s$. It describes future prospects under a particular behaviour. In a finite episode we assign the terminal state value zero. Conditioning the return equation on the current state gives the Bellman expectation equation.

$$
V^\pi(s)=\mathbb E_\pi[R_{t+1}+\gamma V^\pi(S_{t+1})\mid S_t=s].
$$

This equation relates expectations across states. During a single trial we observe only one transition. We can still use that transition to correct our current estimate $V$.

## Learn from a change in prediction

The **temporal-difference error** combines immediate reward and the next prediction, then subtracts the previous prediction.<sup>[2](#ref-2)</sup>

$$
\delta_t=R_{t+1}+\gamma V(S_{t+1})-V(S_t).
$$

For a tabular learner with a separate entry for each state, update only the visited entry by

$$
V(S_t)\leftarrow V(S_t)+\alpha\delta_t.
$$

The learning rate $\alpha$ determines the fraction of the discrepancy incorporated. Using an existing estimate in the target is **bootstrapping**. It permits learning before the end of the episode but propagates errors in that estimate. A full-return update instead waits for the realised future rewards.

If the value function is correct, the conditional mean error at a state is zero under the policy. Individual errors can remain large. A lottery paying two units or nothing with equal probability has expected terminal reward one. Its final error is either $+1$ or $-1$ even for an ideal predictor. A positive error can also occur without reward if the next state promises more than expected.

## Follow a prediction backwards

Use three transitions. An unexpected cue takes the observer from a neutral baseline to state $C$. A delay takes it from $C$ to waiting state $D$. Delivery takes it from $D$ to the terminal state. The first two rewards are zero. Training trials end with one unit. Begin with zero estimates, use $\gamma=0.9$ and update online with $\alpha=0.5$.

Keep the pre-cue reference fixed at zero to model an unanticipated trial onset. Only $C$ and $D$ learn. This explicit convention lets the onset retain an error. If the baseline itself reliably predicted the cue, its learned value would reduce the onset error.

| Completed rewarded trials | Value of C | Value of D |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 0 | 0.5 |
| 2 | 0.225 | 0.75 |
| 3 | 0.45 | 0.875 |

On trial one the delay transition encounters $V(D)=0$. Only delivery produces an error. On trial two the delay error is $0.9\times0.5-0=0.45$, so $V(C)$ increases by $0.225$. The estimate for $D$ then moves halfway from $0.5$ towards one. Later information becomes available to earlier states over successive visits.

## Deliver or omit

<figure class="cn-figure" data-figure="11-reinforcement-learning"><picture><img src="/computational-neuroscience/figures/11-reinforcement-learning.svg" alt="With two rewarded trials completed, the next trial has positive errors at cue onset and delay, followed by a negative error when the expected reward is omitted."></picture></figure>

*Figure 1. Errors on a probe following two rewarded trials. The probe starts from the learned values. The bars report model errors in reward units, with no conversion to firing rates.*

<div data-cn-labs data-pagefind-ignore></div>

After two rewarded trials the next onset error is $0.9\times0.225=0.2025$. The delay error is $0.9\times0.75-0.225=0.45$. At the outcome, delivery gives $1-0.75=0.25$, whereas omission gives $0-0.75=-0.75$. The preceding errors are the same because the outcome was unknown.

With extensive training, $V(D)$ approaches one and $V(C)$ approaches $0.9$. A normal delivery then produces almost zero error. Unexpected omission produces approximately $-1$. The onset error approaches $0.81$. An animal needs some representation of elapsed time to generate a response specifically when an expected event fails to occur.

<details>
<summary>Why can a sequence of local errors teach the entire return?</summary>

Hold values fixed while evaluating one episode. Sum the errors weighted by successive powers of $\gamma$. Each positive next-state prediction cancels the negative prediction at the following transition. With zero terminal value, the remainder is $G_t-V(S_t)$. This telescoping identity motivates methods that combine errors over multiple steps. It need not hold exactly when the same entries are updated between evaluations.

</details>

## Assign credit to earlier activity

A scalar error arriving late does not specify which earlier synapses contributed. An **eligibility trace** marks recent events and decays while waiting for a teaching signal. One tabular form, initially zero, is

$$
e_t(s)=\gamma\lambda e_{t-1}(s)+\mathbf1[S_t=s].
$$

The indicator equals one when the current state is $s$ and zero otherwise. A trace with $\gamma\lambda=0.8$ retains $0.8^3=0.512$ of an isolated visit after three further transitions. Update each value by $\alpha\delta_t e_t(s)$. Larger $\lambda$ lets a later error reach further back. With $\lambda=0$ only the current state receives credit. In a biological three-factor rule, local presynaptic and postsynaptic activity create a synaptic trace. A later modulatory signal gates its effect on strength. Such a hypothesis connects spike timing to a slower behavioural outcome. The tabular trace does not identify the molecular substrate.<sup>[2](#ref-2), [3](#ref-3)</sup>

## Predictions, actions and recordings

A **model-free** learner can cache action values $Q(s,a)$, expected returns after particular actions, and favour actions with larger estimates. A **model-based** learner estimates transitions and rewards and evaluates possible futures. If a route becomes blocked, a planner can change the first turn using its map. A cached value may require new experience or internal replay to change.<sup>[2](#ref-2), [4](#ref-4)</sup>

In a human two-stage choice task, Daw and colleagues found that behaviour reflected both reward and transition structure. Blood-oxygen-level-dependent signals in ventral striatum, a region involved in reward learning, also reflected model-based influences. This imaging signal is an indirect measurement of neural activity and cannot identify individual dopamine spikes.<sup>[4](#ref-4)</sup>

The monkey dopamine recordings summarised by Schultz, Dayan and Montague support a link between brief changes in firing and reward prediction errors.<sup>[1](#ref-1)</sup> Exact equality would be too strong. Firing has a floor, the inferred state may differ between animals and a measured neuron may encode other task variables. Test magnitude, timing, probability and omission separately. A model that predicts delivery but misses the timing of the dip has an incomplete state representation.

## Summary

Temporal-difference learning compares successive predictions plus reward. The same outcome can therefore produce a burst, little change or a dip. State timing determines when an error appears. Eligibility controls where it acts. Model-based and cached predictions can both contribute to behaviour.

## Active recall

<details>
<summary>1. The current value is 0.6, next value 0.8, immediate reward zero and discount 0.9. What is the error?</summary>

$\delta=0.9(0.8)-0.6=0.12$. A better future state generates a positive error even without an immediate reward.

</details>

<details>
<summary>2. Why is the first update to state C zero in the example?</summary>

The first visit to C occurs before any reward has updated D. Its target and current estimate are both zero. An eligibility trace could change C later on that first trial.

</details>

<details>
<summary>3. What error follows a reward of two units when one unit was perfectly expected and the episode ends?</summary>

The terminal value is zero, so the error is $2-1=1$. The same reward after an expectation of three would give $-1$.

</details>

<details>
<summary>4. Why might the cue response shrink with further training in a regularly timed task?</summary>

An earlier state can predict cue onset. Its value then cancels part or all of the discounted cue value. The demonstration deliberately fixes this earlier reference.

</details>

<details>
<summary>5. How could a reward revaluation distinguish planning from cached control?</summary>

Change the value of a distant outcome without re-exposing the original first choice. Immediate adjustment supports access to outcome structure. Control for replay, explicit instructions and additional experience that could update cached values.

</details>

## References

1. <a id="ref-1"></a>Schultz W, Dayan P, Montague PR. [A neural substrate of prediction and reward (PDF)](https://www.gatsby.ucl.ac.uk/~dayan/papers/sdm97.pdf). *Science* 275, 1593–1599 (1997).
2. <a id="ref-2"></a>Sutton RS, Barto AG. [Reinforcement Learning. An Introduction (PDF)](https://web.stanford.edu/class/psych209/Readings/SuttonBartoIPRLBook2ndEd.pdf). Second-edition draft, 2015, chapters 3, 6 and 7.
3. <a id="ref-3"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Reward-based learning](https://neuronaldynamics.epfl.ch/online/Ch19.S4.html). *Neuronal Dynamics*, §19.4. Cambridge University Press, 2014.
4. <a id="ref-4"></a>Daw ND, Gershman SJ, Seymour B, Dayan P, Dolan RJ. [Model-based influences on humans’ choices and striatal prediction errors (PDF)](https://www.gatsby.ucl.ac.uk/~dayan/papers/daw2011.pdf). *Neuron* 69, 1204–1215 (2011).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
