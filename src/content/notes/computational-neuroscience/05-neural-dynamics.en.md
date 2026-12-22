---
subject: "Self Learning"
chapter: 5
title: "Neural Dynamics — When does activity outlast its input?"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="05">
<summary>Computational Neuroscience <span>05 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/" aria-current="page"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

A brief cue indicates a future movement. The cue disappears, yet the animal must wait before moving. A slow membrane can temporarily retain the cue. Recurrent excitation can also sustain activity long after individual membranes would have relaxed. To distinguish these explanations, ask where activity goes after a small displacement.

## State and flow

A **state** is a set of variables sufficient, together with future inputs, to predict evolution under the model. Voltage alone suffices between events in a passive point neuron. A Hodgkin–Huxley neuron also needs its gates. A recording usually observes only part of the state. Apparent intersections in a two-dimensional projection can hide different values of an unobserved variable.

For a deterministic continuous system $\dot{\mathbf x}=\mathbf F(\mathbf x)$ with fixed parameters, the vector field gives a velocity at every state. A **trajectory** is the path traced from one initial condition. A **phase portrait** displays many such paths or their local arrows. Time runs along each path. An axis can represent voltage, a recovery variable or population activity.<sup>[1](#ref-1)</sup>

A **fixed point** $\mathbf x_*$ satisfies $\mathbf F(\mathbf x_*)=\mathbf0$. A system started there remains there under the fixed input. To assess local stability, displace it slightly and track the deviation. Returning from all sufficiently small displacements makes a fixed point locally asymptotically stable. The set of initial states converging to it is its **basin of attraction**.

## A population with feedback

Let $x$ be a dimensionless difference between two normalised population activities. Negative values denote greater activity in the second population. Approximate recurrent input by $wx$ with gain $w\geq0$. Let $b$ be a constant bias and $\tau=20\,\mathrm{ms}$ the time constant. A saturating response gives a simple rate model.<sup>[2](#ref-2)</sup>

$$
\tau\dot x=F(x)=-x+\tanh(wx+b).
$$

The leak $-x$ favours zero. Positive feedback favours the existing sign when $b=0$. The hyperbolic tangent bounds the drive. For $x>1$ velocity is negative, and for $x<-1$ it is positive. This confines long-run behaviour. Setting $F(x)=0$ locates all intersections of the response curve with the identity line.

Write $x=x_*+\epsilon$. To first order,

$$
\tau\dot\epsilon\approx F'(x_*)\epsilon.
$$

The corresponding exponential multiplier is $\exp(F'(x_*)t/\tau)$. A negative slope attracts nearby states. A positive slope repels them. A zero slope requires another argument. Because $\tanh(wx_*+b)=x_*$ at a root,

$$
F'(x_*)=-1+w(1-x_*^2).
$$

## Read a phase line

<figure class="cn-figure" data-figure="05-neural-dynamics"><picture><img src="/computational-neuroscience/figures/05-neural-dynamics.svg" alt="A velocity curve crosses zero at three states. The two outer states attract nearby trajectories and the central state repels them."></picture></figure>

*Figure 1. Velocity multiplied by the time constant at gain 1.5 and zero bias. Above zero, the state moves right. Below zero, it moves left. Filled circles attract and open circles repel.*

<div data-cn-labs data-pagefind-ignore></div>

With zero bias the origin is always a solution. Set $w=0.8$. The slope there is $-0.2$, so the effective relaxation time is $20/0.2=100\,\mathrm{ms}$. A population can decay five times more slowly than its local time constant. At $w=0.98$ that local estimate reaches one second. Persistence over a finite delay is weak evidence for permanent storage.

Set $w=1.5$. The slope at zero becomes $+0.5$. Two new stable roots lie near $\pm0.859$, each with slope about $-0.606$. A positive initial displacement grows until saturation balances leak. A negative displacement selects the opposite endpoint. In this noiseless scalar model the unstable origin separates the two basins. A perturbation that stays inside the original basin decays. One that crosses the boundary changes the stored sign.

A practical test estimates the flow from repeated trajectories. Group moments with similar $x$, then average the next change in $x$ over a short interval. Under the scalar model this estimates $\dot x$ at that state. If the estimated velocity differs systematically depending on the preceding cue even after matching $x$ and current input, the scalar description is missing state. Measurement noise can also produce apparent drift towards the mean, so check the procedure on simulated recordings with known dynamics.

## Changing the number of solutions

A **bifurcation** is a qualitative change in dynamics as a parameter varies.<sup>[3](#ref-3)</sup> With $b=0$ the symmetry $F(-x)=-F(x)$ yields a supercritical pitchfork at $w=1$. To see the branching, use $\tanh u=u-u^3/3+O(u^5)$ near zero.

$$
F(x)\approx (w-1)x-\frac{w^3x^3}{3}.
$$

For $w$ just above one the new roots are approximately $\pm\sqrt{3(w-1)/w^3}$. Exactly at one, the linear term vanishes. The cubic term points back towards zero on both sides. Recovery is algebraic, slower than exponential. Linearising at this point alone would miss the restoring force.

Bias favours one state. At $w=1.5$ increase $b$ from zero through $0.21$. The negative stable root and the intervening unstable root merge and disappear in a **saddle-node bifurcation**. Return the bias to zero. A trajectory already near the positive endpoint stays positive. Sweeping the bias in opposite directions can thus give different responses at the same input, a phenomenon called **hysteresis**.

<details>
<summary>How can we calculate the switching bias?</summary>

At a double root both $F=0$ and $F'=0$. For positive bias the negative branch disappears at $x_*=-\sqrt{1-1/w}$. Invert the hyperbolic tangent to get $b=\operatorname{arctanh}(x_*)-wx_*$. Substituting $w=1.5$ gives $x_*\approx-0.577$ and $b\approx0.208$. This is a static threshold. Noise and a finite sweep speed can shift observed transitions.

</details>

## Two dimensions and oscillations

An autonomous scalar system with a smooth velocity field cannot sustain a periodic orbit. It would need to pass the same state in opposite directions. Introduce a second state $y$ that lags behind $x$ and feeds back negatively. Now the sign of $\dot x$ can depend on $y$ at the same $x$.

A **nullcline** is the set on which one component of velocity vanishes. On the $\dot x=0$ nullcline movement is vertical. On the $\dot y=0$ nullcline it is horizontal. Intersections are fixed points. These geometric statements still hold when the curves are strongly nonlinear.<sup>[1](#ref-1)</sup>

Near a fixed point, the **Jacobian** $J_{ij}=\partial F_i/\partial x_j$ of the actual time derivatives describes first-order evolution. Each eigenvalue gives a local mode. Strictly negative real parts imply local asymptotic stability. A positive real part implies instability. In two dimensions a negative determinant gives a saddle, attracting along one direction and repelling along another.

For example, take time in seconds and $\dot x=-2x-5y$, $\dot y=5x-2y$. The eigenvalues are $-2\pm5i$ per second. The state rotates at $5$ radians per second as its radius decays like $e^{-2t}$. A transient oscillation in voltage can therefore accompany convergence to rest.

A **stable limit cycle** is an isolated periodic orbit that attracts nearby states. In polar coordinates the example $\dot r=r(1-r^2)$, $\dot\phi=5$ drives every positive radius towards one. A radial perturbation decays, whereas a phase displacement persists. Distinguish a self-sustained rhythm from damped ringing by removing the drive and observing amplitude recovery. Noise or hidden periodic input complicates this test.

## From trajectories to evidence

Inagaki and colleagues recorded activity in mouse anterior lateral motor cortex during a delayed movement task. Population trajectories approached distinct endpoints associated with future movement directions. Brief light-driven perturbations often allowed recovery towards the original endpoint. Some trials switched towards the other endpoint and ended in the wrong action.<sup>[4](#ref-4)</sup>

That joint prediction about recovery and errors supports a discrete-attractor account. Our scalar equation illustrates the geometry. The experiment does not identify a hyperbolic tangent or a unique recurrent wiring diagram. An alternative circuit receiving a persistent signal from elsewhere could also restore activity. Perturbing candidate upstream areas separately would test how local the memory is.

## Summary

Feedback changes both relaxation time and the number of stable states. Locate zeros, inspect velocity on both sides and use local slopes or eigenvalues where decisive. A persistent signal can reflect slow decay, attraction or sustained input. Perturbation size and recovery direction distinguish their predictions.

## Active recall

<details>
<summary>1. With zero bias and gain 0.9, how long does a small displacement take to shrink by a factor of e?</summary>

The local slope is $-0.1$. The effective time constant is $20/0.1=200\,\mathrm{ms}$.

</details>

<details>
<summary>2. Why does exact initialisation at the unstable origin hide bistability?</summary>

With zero bias, the derivative at the origin is zero for the trajectory itself. Exact arithmetic keeps it fixed. Initialise with small positive and negative offsets to expose the two basins.

</details>

<details>
<summary>3. Is a fixed point with zero linear slope necessarily neutral?</summary>

No. Both $\dot x=-x^3$ and $\dot x=x^3$ have zero slope at the origin. The first restores small perturbations and the second amplifies them.

</details>

<details>
<summary>4. A trajectory reaches the nullcline of the second variable. Which component vanishes?</summary>

On the $\dot y=0$ nullcline the vertical component vanishes, so the trajectory is instantaneously horizontal unless it is at a fixed point. The nullcline itself need not be a horizontal line.

</details>

<details>
<summary>5. A circuit shows two seconds of persistent activity. Which intervention would sharpen the inference?</summary>

Vary brief perturbations in both directions, then extend the delay. A discrete attractor predicts recovery within a basin and switching beyond it. A slowly relaxing linear mode eventually loses the displacement and has no basin boundary.

</details>

## References

1. <a id="ref-1"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Phase plane analysis](https://neuronaldynamics.epfl.ch/online/Ch4.S3.html). *Neuronal Dynamics*, §4.3. Cambridge University Press, 2014.
2. <a id="ref-2"></a>Gerstner W et al. [Rate models](https://neuronaldynamics.epfl.ch/online/Ch15.S3.html). *Neuronal Dynamics*, §15.3 (2014).
3. <a id="ref-3"></a>Gerstner W et al. [Type I and type II neuron models](https://neuronaldynamics.epfl.ch/online/Ch4.S4.html). *Neuronal Dynamics*, §4.4 (2014).
4. <a id="ref-4"></a>Inagaki HK, Fontolan L, Romani S, Svoboda K. [Discrete attractor dynamics underlies persistent activity in the frontal cortex](https://www.nature.com/articles/s41586-019-0919-7). *Nature* 566, 212–217 (2019).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
