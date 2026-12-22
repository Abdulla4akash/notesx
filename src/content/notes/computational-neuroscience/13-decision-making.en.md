---
subject: "Self Learning"
chapter: 13
title: "Decision-Making — How long should evidence accumulate?"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="13">
<summary>Computational Neuroscience <span>13 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/" aria-current="page"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

An observer watches a field of moving dots. Some move together, while the rest move randomly. The observer must choose left or right and can respond at any time. More coherent motion usually improves accuracy and shortens reaction time. More cautious instructions can improve accuracy while lengthening reaction time. One model explains both effects by separating evidence quality from the stopping rule.<sup>[1](#ref-1), [2](#ref-2)</sup>

## Evidence arrives sequentially

Let $H_+$ and $H_-$ be the two motion directions. After observations $y_1,\ldots,y_n$, let $L_n$ be the log posterior odds favouring $H_+$. If observations are conditionally independent given the direction, Bayes' rule gives

$$
L_n=L_{n-1}+\ln\frac{p(y_n\mid H_+)}{p(y_n\mid H_-)}.
$$

Initial log odds $L_0$ encode the prior. A measurement twice as likely under $H_+$ adds $\ln2$. A later measurement twice as likely under $H_-$ cancels it. The increments are additive because independent likelihoods multiply. Correlated frames require conditional likelihoods that account for earlier observations.

A **sequential probability ratio test** stops when log odds or a log likelihood ratio reaches a boundary for either alternative. With appropriate assumptions, sequential testing can minimise the expected number of samples at specified error rates.<sup>[2](#ref-2)</sup> A biological circuit might approximate this operation with two competing populations. A slowly evolving difference in their activity can favour one action while common input affects both.<sup>[1](#ref-1)</sup>

## Drift and diffusion

Approximate many small noisy increments by a continuous process. The **drift–diffusion model** starts at $X_0=0$ and evolves until it first reaches either $+B$ or $-B$, for $B>0$.<sup>[1](#ref-1), [2](#ref-2)</sup>

$$
dX_t=v\,dt+\sigma\,dW_t.
$$

Here $v$ is the mean evidence accumulated per second. The **Wiener process** $W_t$ has independent Gaussian increments with mean zero and variance equal to the elapsed time. The noise scale $\sigma$ has units of evidence per square root second. Before imposing absorbing boundaries, an increment over $\Delta t$ has mean $v\Delta t$ and variance $\sigma^2\Delta t$.

For numerical simulation add $v\Delta t+\sigma\sqrt{\Delta t}\,Z$ at each step with fresh standard normal $Z$. Scaling noise by $\Delta t$ instead would make total variance vanish as the step shrinks. A coarse time grid can miss a boundary crossing between samples. The demonstration uses closed-form first-passage results.

The upper hit means choose $H_+$. A **decision time** $T$ is the first hitting time. Observed reaction time also includes encoding and movement. Approximate those other stages by a fixed nondecision time $t_0$, so $RT=T+t_0$. This additive assumption can fail if motor preparation overlaps evidence accumulation.

## Two linked predictions

For equal distances to the bounds, constant drift and constant noise, the upper-choice probability is<sup>[2](#ref-2)</sup>

$$
P_+=\frac{1}{1+e^{-2vB/\sigma^2}}.
$$

For nonzero drift the mean decision time across both choices is

$$
\mathbb E[T]=\frac{B}{v}\tanh\frac{vB}{\sigma^2}.
$$

At zero drift, use $\tanh z\sim z$ to obtain $\mathbb E[T]=B^2/\sigma^2$. The unbiased observer chooses each direction half the time. Doubling the boundary then quadruples mean decision time with no accuracy gain. A more patient observer cannot generate evidence absent from the stimulus.

<details>
<summary>Where does the logistic choice curve come from?</summary>

Let $p(x)$ be the probability of eventually reaching the upper bound from current state $x$. Conditioning on a short first increment gives $p(x)=\mathbb E[p(x+dX)]$ in the interior. Expand to second order and retain terms of order $dt$. This yields $vp'(x)+(\sigma^2/2)p''(x)=0$. The boundary values are $p(-B)=0$ and $p(B)=1$. The solution for nonzero drift is an affine function of $e^{-2vx/\sigma^2}$. Evaluating at zero gives the expression above. For the mean time, the same calculation counts elapsed time and replaces the right side of the differential equation by $-1$, with zero values at both boundaries.

</details>

## Evidence quality and caution

<figure class="cn-figure" data-figure="13-decision-making"><picture><img src="/computational-neuroscience/figures/13-decision-making.svg" alt="Upper-choice probability rises with signed drift. Mean response time is longest near zero drift and decreases for strong evidence in either direction."></picture></figure>

*Figure 1. Predictions for symmetric bounds, unit noise scale and a fixed 300 ms nondecision time. The markers refer to the same signed drift in both plots.*

<div data-cn-labs data-pagefind-ignore></div>

With $v=1$, $B=1$ and $\sigma=1$, the upper choice has probability $0.881$. Mean decision time is $0.762\,\mathrm s$, giving mean reaction time $1.062\,\mathrm s$. Reduce $B$ to $0.5$ at the same drift. Upper choices fall to $0.731$ and mean reaction time to $0.531\,\mathrm s$. A lower criterion saves time at the cost of more errors when positive drift indicates the correct direction.

Restore the original bound and double drift to two. The upper-choice probability rises to $0.982$ while mean reaction time falls to $0.782\,\mathrm s$. Stronger evidence and greater caution both improve accuracy, but their time predictions point in opposite directions. Negative drift favours the lower choice. Upper-choice probability is then distinct from accuracy.

The absolute evidence scale is arbitrary. Multiplying $v$, $B$ and $\sigma$ by the same positive constant leaves both predicted quantities unchanged. A fitting procedure therefore fixes one of these scales, often $\sigma=1$. Otherwise many parameter triples describe exactly the same behaviour.

## Value changes the stopping problem

Suppose correct responses earn one unit, mistakes earn zero and each trial carries a fixed additional waiting cost of $d$ seconds before the next trial. Over many independent repeated trials, an objective is expected reward per second.

$$
\rho=\frac{P(\mathrm{correct})}{\mathbb E[T]+t_0+d}.
$$

At fixed positive drift, raising the bound can buy a small increase in reward probability at a large cost in time. A long interval between trials reduces the relative cost of deliberation. The preferred bound depends on the objective and task statistics. A penalty for mistakes, a deadline or asymmetric rewards changes the calculation.<sup>[2](#ref-2)</sup>

Unequal prior probabilities can shift the starting point in log-odds units. Asymmetric payoffs can instead change the stopping criteria. Both can bias observed choices. Vary prior frequency and reward independently, and examine response-time distributions for both choices. Choice proportions alone rarely identify the cause of a bias.

## What a ramp in cortex means

Roitman and Shadlen recorded from lateral intraparietal cortex, a parietal area called LIP, in rhesus monkeys judging random-dot motion with eye movements. Activity predicting a particular choice often rose more steeply with stronger motion and shorter reaction times. This is consistent with evidence accumulation.<sup>[3](#ref-3)</sup>

A trial average can rise smoothly even if each trial contains a sudden step at a different time. Latimer and colleagues compared statistical models of individual spike trains and found support for steps in many choice-selective neurons in their sample.<sup>[4](#ref-4)</sup> A step in one neuron's firing can coexist with continuous integration elsewhere or across a population. The unit of analysis matters.

Huk and Shadlen inserted brief motion pulses during a direction judgement. They detected effects on choices and LIP responses lasting up to 800 ms after pulse onset in this task.<sup>[5](#ref-5)</sup> An ideal accumulator retains an early pulse until a bound is hit. A leaky accumulator discounts earlier evidence. A deadline-dependent **urgency** signal can give late inputs greater influence. Analyse early stopping explicitly, because trials still undecided late in the stimulus are a selected subset.

## Summary

Evidence quality sets drift. Caution sets the boundary. Their effects on choice can agree while their effects on latency differ. A complete model must predict both measurements, specify a stopping objective and survive tests of the underlying single-trial dynamics.

## Active recall

<details>
<summary>1. What does a sample equally likely under both hypotheses contribute to log odds?</summary>

Its likelihood ratio is one, so it adds zero. Time still passes and can affect a deadline or urgency signal.

</details>

<details>
<summary>2. Why scale simulated diffusion by the square root of the step size?</summary>

The variance of each independent increment must equal $\sigma^2\Delta t$. Over $T/\Delta t$ steps the total variance is then $\sigma^2T$, independent of numerical resolution.

</details>

<details>
<summary>3. At zero drift and unit noise, what happens when the bound rises from 0.5 to 1?</summary>

Mean decision time rises from 0.25 to 1 second. Upper-choice probability stays at one half. Nondecision time must be added separately.

</details>

<details>
<summary>4. Faster and more accurate responses follow training. Which simple parameter change fits both?</summary>

A larger absolute drift in the correct direction at fixed noise and boundary. Lowering the bound alone would reduce accuracy. Changes in multiple parameters can also fit, so test across evidence strengths.

</details>

<details>
<summary>5. Why does a smooth average firing-rate ramp fail to identify a continuous accumulator?</summary>

A distribution of abrupt step times can produce a smooth average. Compare single-trial likelihoods, held-out population predictions and responses to timed evidence pulses.

</details>

## References

1. <a id="ref-1"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Perceptual decision making](https://neuronaldynamics.epfl.ch/online/Ch16.S1.html), [population dynamics](https://neuronaldynamics.epfl.ch/online/Ch16.S3.html) and [alternative decision models](https://neuronaldynamics.epfl.ch/online/Ch16.S4.html). *Neuronal Dynamics*, chapter 16. Cambridge University Press, 2014.
2. <a id="ref-2"></a>Bogacz R, Brown E, Moehlis J, Holmes P, Cohen JD. [The physics of optimal decision making. A formal analysis of models of performance in two-alternative forced-choice tasks (PDF)](https://princetonuniversity.github.io/NEU-PSY-502/_static/pdf/Class%206/Bogacz2006.pdf). *Psychological Review* 113, 700–765 (2006).
3. <a id="ref-3"></a>Roitman JD, Shadlen MN. [Response of neurons in the lateral intraparietal area during a combined visual discrimination reaction time task](https://pmc.ncbi.nlm.nih.gov/articles/PMC6758024/). *Journal of Neuroscience* 22, 9475–9489 (2002).
4. <a id="ref-4"></a>Latimer KW, Yates JL, Meister MLR, Huk AC, Pillow JW. [Single-trial spike trains in parietal cortex reveal discrete steps during decision-making](https://pmc.ncbi.nlm.nih.gov/articles/PMC4799998/). *Science* 349, 184–187 (2015).
5. <a id="ref-5"></a>Huk AC, Shadlen MN. [Neural activity in macaque parietal cortex reflects temporal integration of visual motion signals during perceptual decision making (PDF)](https://www.gatsby.ucl.ac.uk/~pel/course_wuhan/2021/papers/huk_shadlen2005.pdf). *Journal of Neuroscience* 25, 10420–10436 (2005).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
