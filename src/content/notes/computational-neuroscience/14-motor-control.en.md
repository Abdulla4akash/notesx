---
subject: "Self Learning"
chapter: 14
title: "Motor Control — Correcting a movement with delayed feedback"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="14">
<summary>Computational Neuroscience <span>14 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/" aria-current="page"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

Reach for a target while watching a delayed image of your hand. A large correction can move the hand past the target before the displayed error disappears. The next correction then acts on a position the hand has already left. Why can increasing feedback gain make performance worse, and what can a prediction of current position recover?

## The controlled system includes the body

A **motor neuron** in the spinal cord can activate a group of skeletal muscle fibres. Together they form a motor unit. Recruitment of additional units and changes in firing rate alter muscle force. Muscles exert torques about joints. The same command can produce different movements because limb posture, velocity, external load and muscle state affect the result.<sup>[1](#ref-1)</sup>

**Proprioception** is sensory information about the body’s configuration and movement. Muscle spindles are receptors sensitive to muscle stretch and its rate of change. In a stretch reflex, sensory fibres from a spindle excite spinal motor neurons supplying the stretched muscle. The resulting contraction opposes the stretch. Spinal circuits also coordinate opposing muscles, and descending pathways can adjust reflex responses.<sup>[1](#ref-1)</sup>

Longer pathways involve the brainstem and cortex. The cerebellum contributes to coordination and adaptation using sensory and motor signals. Delays arise from receptor dynamics, conduction, synapses and force development. A controller therefore has to infer the relevant present state from incomplete information about the past.<sup>[1](#ref-1), [2](#ref-2)</sup>

## Feedback without delay

Let $x_t$ be signed hand displacement from a target in centimetres at update $t$. Positive values denote the right side. For a deliberately simplified plant, the physical system being controlled, let command $u_t$ produce an equal displacement over one interval. Let $w_t$ be an external displacement.

$$
x_{t+1}=x_t+u_t+w_t.
$$

Assume $w_t=0$ initially and use proportional feedback $u_t=-kx_t$. The **gain** $k$ is the fraction of the error corrected per update. Then $x_{t+1}=(1-k)x_t$. For $0<k<1$ the error decays without changing sign. At $k=1$ it vanishes in one step. For $1<k<2$ the hand overshoots but converges. Stability requires $|1-k|<1$.

This model omits inertia, muscle activation dynamics, command limits and variable delay. Its advantage is that changing just one assumption gives a different stability boundary that we can derive exactly.

## Act on an old measurement

Suppose only the preceding position is visible. With $u_t=-kx_{t-1}$ the recurrence becomes

$$
x_{t+1}=x_t-kx_{t-1}.
$$

Try a mode proportional to $z^t$. The characteristic equation is $z^2-z+k=0$. A discrete-time mode shrinks if $|z|<1$. For $k>1/4$ the two roots form a complex-conjugate pair whose product is $k$, so each has magnitude $\sqrt{k}$. The oscillation decays only for $k<1$. For $0<k\leq1/4$ both real roots lie between zero and one. A single step of delay halves the stable gain range.

## Predict the missing step

A **forward model** predicts the sensory consequences of a command. A copy of the outgoing command, called an **efference copy**, lets the controller propagate a delayed observation forward. With a perfect internal model of the displacement rule and no disturbances,

$$
\hat x_t=x_{t-1}+u_{t-1}.
$$

Feed back $u_t=-k\hat x_t$. In this ideal case the estimate equals the true position and restores the original stability range. An unmeasured disturbance $w_{t-1}$ creates a prediction error precisely equal to that missing displacement.

<figure class="cn-figure" data-figure="14-motor-control"><picture><img src="/computational-neuroscience/figures/14-motor-control.svg" alt="The delayed controller overshoots and oscillates around the target. A controller predicting the effect of its last command approaches zero rapidly."></picture></figure>

*Figure 1. Both controllers start at 10 cm with an unchanged preceding position and zero previous command. An optional unpredicted displacement is added on arrival at update 5.*

<div data-cn-labs data-pagefind-ignore></div>

At $k=0.8$, both controllers initially send $-8\,\mathrm{cm}$, leaving $2\,\mathrm{cm}$. The delayed controller still sees 10 cm and sends another $-8$, reaching $-6\,\mathrm{cm}$. The predictor infers $2\,\mathrm{cm}$ and sends $-1.6$, leaving $0.4\,\mathrm{cm}$. At $k=1.2$ the delayed oscillations grow while the predictive controller remains stable.

Introduce an external displacement at update 5. The predictor can account for its own preceding command but initially misses the disturbance. The next delayed measurement reveals the change. Prediction reduces the cost of knowing the past. Sensory feedback is still needed to identify unexpected events.

## Estimate state under uncertainty

Sensory measurements also contain noise. For an estimate of current position, suppose a model predicts mean $\mu^-$ and error variance $P^-$. An independent, unbiased measurement $y$ of that same current position has noise variance $R$. The scalar Gaussian update is<sup>[2](#ref-2), [3](#ref-3)</sup>

$$
K=\frac{P^-}{P^-+R},
$$

$$
\mu^+=\mu^-+K(y-\mu^-).
$$

The **innovation** $y-\mu^-$ is the discrepancy between observation and prediction. The **Kalman gain** $K$ determines how much to trust it. If $P^-=4\,\mathrm{cm}^2$, $R=9\,\mathrm{cm}^2$, $\mu^-=2\,\mathrm{cm}$ and $y=5\,\mathrm{cm}$, the updated position is $2+12/13\approx2.92\,\mathrm{cm}$. Greater uncertainty in the model increases the weight of sensory evidence.

A Kalman filter repeats prediction and correction, propagating uncertainty through the dynamics. For a delayed measurement, update the corresponding past state and propagate its consequences, or include delayed states in an augmented model. Comparing an old measurement directly with a current prediction confounds movement with observation error.

## Correct what matters

A state estimate specifies where the hand probably is. An objective specifies which command is worth making. For one deterministic step, penalise final squared error and effort with weights $q,r>0$.

$$
J(u)=q(x+u)^2+ru^2.
$$

Differentiating yields $u_*=-qx/(q+r)$. The feedback gain increases with the cost of error and decreases with the cost of effort. A fast, precise correction can be inappropriate when energy is costly or a command creates substantial noise.

<details>
<summary>How does this extend to redundant movements?</summary>

Suppose two fingers must exert a given total force. A perturbation that adds one unit to one finger and subtracts one from the other preserves the sum. If only the sum enters the task error, correcting this difference costs effort without improving the task. A perturbation that increases both forces should elicit stronger compensation. Changing the goal to equal forces changes which deviations matter.

</details>

This is the **minimum intervention** idea in optimal feedback control. Task-relevant errors receive stronger correction. Variability along a direction that preserves the outcome can be compatible with an effective controller.<sup>[4](#ref-4)</sup>

## Adaptation changes later commands

Wolpert and colleagues studied estimates of hand position after movements in darkness under external forces. The time course of estimation errors supported an account combining internal prediction with sensory information.<sup>[2](#ref-2)</sup> Such behaviour constrains the estimator without uniquely identifying a neural implementation.

Shadmehr and Mussa-Ivaldi asked people to reach while holding a robotic handle that imposed a velocity-dependent force field. Initially curved reaches improved with practice. When the field was removed unexpectedly, trajectories deviated in roughly the opposite direction. These **aftereffects** indicate that compensation learned in the perturbed environment persisted when it was no longer useful.<sup>[5](#ref-5)</sup>

A feedback response changes a command during a movement. Adaptation changes how later commands are generated. Compare early movement, late correction and unexpected removal trials to distinguish them. A successful reach after training alone cannot reveal which process improved.

## Summary

Delayed error feedback can destabilise a gain that works with current measurements. A forward model predicts the effect of known commands. Sensory evidence corrects unexpected changes. Uncertainty determines how strongly to update a state estimate, while task costs determine how strongly to act on it.

## Active recall

<details>
<summary>1. Why does the delayed controller send the same first two commands in the example?</summary>

Its first two available measurements are both 10 cm. It has no term that accounts for the displacement already commanded.

</details>

<details>
<summary>2. At gain 1.21, what is the magnitude of each delayed mode?</summary>

$\sqrt{1.21}=1.1$. Oscillations grow in envelope. The immediate-feedback multiplier is $1-1.21=-0.21$, which would decay.

</details>

<details>
<summary>3. Can an exact forward model compensate instantly for an unobserved external push?</summary>

No. The model predicts changes due to known commands. An unobserved disturbance appears as state estimation error until new information arrives.

</details>

<details>
<summary>4. What distinguishes the Kalman gain from the feedback gain?</summary>

The Kalman gain weights measurement error when estimating state. The control gain converts an estimate into a command using the plant and objective. Accurate estimation can coexist with a deliberately small correction.

</details>

<details>
<summary>5. What does an opposite deviation on a surprise removal trial imply?</summary>

The controller still applied compensation appropriate for the previous environment. The sign of the aftereffect supports learned anticipation. Further tests are needed to identify the representation or neural circuit that changed.

</details>

## References

1. <a id="ref-1"></a>Henley C. *Foundations of Neuroscience*. Michigan State University, 2021. [Proprioception](https://openbooks.lib.msu.edu/neuroscience/chapter/proprioception/), [spinal control](https://openbooks.lib.msu.edu/neuroscience/chapter/spinal-control-of-movement/), [cerebellum](https://openbooks.lib.msu.edu/neuroscience/chapter/cerebellum/) and [movement execution](https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/).
2. <a id="ref-2"></a>Wolpert DM, Ghahramani Z, Jordan MI. [An internal model for sensorimotor integration (PDF)](https://wolpertlab.neuroscience.columbia.edu/sites/wolpertlab.neuroscience.columbia.edu/files/content/papers/WolGhaJor95_Sci.pdf). *Science* 269, 1880–1882 (1995).
3. <a id="ref-3"></a>Neuromatch Academy. [Optimal control for continuous state](https://compneuro.neuromatch.io/tutorials/Bonus_OptimalControl/student/Bonus_Tutorial2.html). *Computational Neuroscience*, Optimal Control, tutorial 2.
4. <a id="ref-4"></a>Todorov E, Jordan MI. [Optimal feedback control as a theory of motor coordination](https://www.nature.com/articles/nn963). *Nature Neuroscience* 5, 1226–1235 (2002).
5. <a id="ref-5"></a>Shadmehr R, Mussa-Ivaldi FA. [Adaptive representation of dynamics during learning of a motor task (PDF)](https://reprints.shadmehrlab.org/jneurosci94.pdf). *Journal of Neuroscience* 14, 3208–3224 (1994).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
