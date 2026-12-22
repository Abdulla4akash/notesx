---
subject: "Self Learning"
chapter: 3
title: "Mathematical Neuron Models — Which details determine a spike?"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="03">
<summary>Computational Neuroscience <span>03 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/" aria-current="page"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

Inject a sustained current into a neuron. When will it fire the first spike? How many spikes will follow in one second? What happens if a drug slows sodium inactivation? The first two questions can sometimes be answered from a charging curve and an event rule. The third requires a model in which sodium inactivation exists as an independently adjustable process.

## From voltage to events

A **point neuron** treats the cell as one electrically uniform compartment. A **leaky integrate-and-fire** (LIF) neuron retains the capacitance $C$ and passive leak $g_L$ of that compartment. The leak pulls the voltage towards $E_L$. Between spikes, an applied inward current $I(t)$ drives

$$
C\dot V=g_L(E_L-V)+I(t).
$$

The dot denotes a time derivative. When $V$ first reaches threshold $\theta$ from below, record the time, reset to $V_r$ and hold it there for an absolute refractory period $t_{\rm ref}$. Then resume integration. This **hybrid system** combines continuous dynamics and discrete events. The spike time is the output. The abrupt reset is an imposed boundary rule. It omits the ionic trajectory of a spike.<sup>[1](#ref-1)</sup>

Assume $E_L=V_r=-65\,\mathrm{mV}$, $\theta=-50\,\mathrm{mV}$, $C=200\,\mathrm{pF}$, $g_L=10\,\mathrm{nS}$ and $t_{\rm ref}=2\,\mathrm{ms}$. Start at reset, ready to integrate. These illustrative choices give $\tau=C/g_L=20\,\mathrm{ms}$.

## Compute the first spike

For constant $I$ define $V_\infty=E_L+I/g_L$. Subtracting that equilibrium changes the voltage equation to exponential decay of the difference from equilibrium. Starting at $V_r$,

$$
V(t)=V_\infty+(V_r-V_\infty)e^{-t/\tau}.
$$

At $I=100\,\mathrm{pA}$ the asymptote is $-55\,\mathrm{mV}$, below threshold. At $150\,\mathrm{pA}$ it is exactly threshold. The remaining gap then shrinks by a fixed fraction in each time interval but stays positive at every finite time. This critical current, $I_c=g_L(\theta-E_L)$, is the lower boundary for sustained firing in this deterministic model.

For $I>I_c$ set $V(t_*)=\theta$ and solve for the first passage time.

$$
t_*=\tau\ln\frac{V_\infty-V_r}{V_\infty-\theta}.
$$

At $200\,\mathrm{pA}$ the asymptote is $-45\,\mathrm{mV}$. The gap must shrink from $20$ to $5\,\mathrm{mV}$. This takes $20\ln 4=27.73\,\mathrm{ms}$. The interval between successive spikes includes a hold, giving the steady frequency in hertz for times in milliseconds.

$$
f=\frac{1000}{t_*+t_{\rm ref}}.
$$

## Drive and recovery

<figure class="cn-figure" data-figure="03-mathematical-neuron-models"><picture><img src="/computational-neuroscience/figures/03-mathematical-neuron-models.svg" alt="Passive charging reaches threshold four times in 120 milliseconds. Each event resets the voltage and starts a short hold."></picture></figure>

*Figure 1. Exact LIF trajectories for a 200 pA step. Vertical drops denote the event rule. The dashed line marks threshold.*

<div data-cn-labs data-pagefind-ignore></div>

The first four spikes occur near $27.73$, $57.45$, $87.18$ and $116.90\,\mathrm{ms}$. Four spikes in this window give $33.33\,\mathrm{Hz}$, slightly different from the asymptotic $33.64\,\mathrm{Hz}$. A count in a short observation window depends on when the window begins. The reciprocal interval describes a periodic orbit.

Lengthen the hold. The first spike is unchanged. Later spikes move apart. Increase the current instead. Near $I_c$ a small increase can markedly shorten the long approach to threshold. At very high current the charging time approaches zero and the hold bounds the frequency by $1000/t_{\rm ref}$ for positive $t_{\rm ref}$. This ceiling follows from our chosen rule.

<details>
<summary>How can a time-varying current cross threshold when its mean cannot?</summary>

Before the next event each past input contributes with an exponential weight. For initial voltage $E_L$, the displacement is

$$
\frac{1}{C}\int_0^t e^{-(t-s)/\tau}I(s)\,ds.
$$

For example, apply $400\,\mathrm{pA}$ for $10\,\mathrm{ms}$ followed by $30\,\mathrm{ms}$ of silence. The mean is $100\,\mathrm{pA}$. During the pulse $V_\infty=-25\,\mathrm{mV}$, so $t_*=20\ln(40/25)\approx9.40\,\mathrm{ms}$. The same charge spread uniformly over the full interval never reaches threshold.

</details>

<details>
<summary>Can one firing rate identify a neuron?</summary>

At a single current, the measured period constrains only the sum of charging and refractory times. A shorter time constant and a longer hold can reproduce the same period. With the same voltage parameters, halving $C$ halves the charging time to $13.86\,\mathrm{ms}$. Increasing the hold to about $15.86\,\mathrm{ms}$ restores the original $29.73\,\mathrm{ms}$ interval. The first spike now arrives twice as early despite the unchanged long-run rate. At another current, the two predicted rates also differ. This is **non-identifiability** under a restricted measurement. Recording onset latency, steady firing and the passive response to a subthreshold pulse supplies independent constraints.

</details>

## Simulate without creating spikes

On a time bin of width $h$ with constant current, update exactly using $V_{\rm next}=V_\infty+(V-V_\infty)e^{-h/\tau}$. If threshold lies between the endpoints, solve for the crossing from the current $V$, consume the refractory time and integrate any remaining part of the bin. A large bin can contain multiple events. Rounding every crossing to its right edge creates a systematic timing error.

Forward Euler instead multiplies the distance from equilibrium by $1-h/\tau$. For $0<h\leq\tau$ the approach is monotone. For $\tau<h<2\tau$ the error alternates in sign while decaying. That overshoot may create an event the continuous system never produced. At $h=2\tau$ the passive error persists and above it grows. Stability alone is therefore a weak test of a spiking simulation.

For example, begin at $-65\,\mathrm{mV}$ with $I=120\,\mathrm{pA}$. The true limit is $-53\,\mathrm{mV}$. A single Euler step of $30\,\mathrm{ms}$ gives $-47\,\mathrm{mV}$, a false spike. Check the passive solution, halve the step and compare event times as well as mean firing rates.

## Resolve the spike mechanism

In the Hodgkin–Huxley model, sodium activation $m$, sodium availability $h_{\rm Na}$ and potassium activation $n$ are dimensionless variables between zero and one. The original papers use $h$ for sodium availability. Here the subscript distinguishes it from a numerical step. Each variable $x$ relaxes towards a voltage-dependent value with its own timescale.<sup>[2](#ref-2), [3](#ref-3)</sup>

$$
\dot x=\frac{x_\infty(V)-x}{\tau_x(V)}.
$$

The effective conductances in the classical squid axon model are

$$
g_{\rm Na}=\bar g_{\rm Na}m^3h_{\rm Na},
$$

$$
g_{\rm K}=\bar g_{\rm K}n^4.
$$

A bar denotes maximum conductance. Add $g_{\rm Na}(E_{\rm Na}-V)$ and $g_{\rm K}(E_{\rm K}-V)$ to the leak and applied currents. Voltage changes the gates, which change current and hence voltage. The exponents describe a fitted gating scheme. They should not be read as a direct anatomical count of channel subunits.<sup>[2](#ref-2), [3](#ref-3)</sup>

Rapid sodium activation amplifies depolarisation. Declining availability and delayed potassium activation terminate it. Recovery follows from the same equations. A spike can now be detected after integration without resetting any state. To ask about slower inactivation, increase $\tau_{h_{\rm Na}}$ over the depolarised voltage range and compare waveform width and recovery at fixed drive. The LIF reset has no such parameter.

## Choose a predictive resolution

A regular LIF train fails to describe **spike-frequency adaptation**, a progressive increase in interspike intervals under sustained drive. One economical extension subtracts a slow current $a$ from the input. Between spikes $\tau_a\dot a=-a$. Add a positive increment $b$ after each spike. Closely spaced events accumulate opposing current, extending subsequent intervals. A dynamic threshold is another possible explanation.<sup>[4](#ref-4)</sup>

Mensi and colleagues injected fluctuating currents into layer 5 pyramidal cells in mouse somatosensory cortex. Their measurements and fitted models implicated threshold dynamics in maintaining sensitivity to rapid fluctuations across input conditions. A fit alone leaves room for other biophysical explanations.<sup>[5](#ref-5)</sup>

To separate models, estimate parameters on a subset of pulse amplitudes, then predict spike times under new waveforms. Match mean inputs while changing fluctuation timescales. Evaluate subthreshold voltage away from spikes separately from event timing. A model that predicts mean rate accurately can still fail both tests. For a simpler recurrent network analogy, the passive update is a leaky hidden state with a hard output event. Reset changes future state, and the event rule complicates ordinary gradient propagation.

## Summary

A charging curve plus a boundary rule predicts LIF spike times analytically. Numerical overshoot can change the event sequence. Add state variables when an intervention or a held-out observation depends on the mechanism they encode. Gate kinetics support waveform predictions. A slow current can explain adaptation with fewer variables.

## Active recall

<details>
<summary>1. A constant input sets the asymptote equal to threshold. When is the first spike?</summary>

Never at finite time from below. The distance decays exponentially. A spike in this case warrants checking rounding, numerical overshoot or additional noise.

</details>

<details>
<summary>2. At 300 pA, how long does charging take with the example parameters?</summary>

The limit is $-35\,\mathrm{mV}$. The gap falls from 30 to 15 mV, so $t_*=20\ln 2\approx13.86\,\mathrm{ms}$. The next interval lasts about 15.86 ms.

</details>

<details>
<summary>3. Why can a numerically stable integration produce the wrong spike count?</summary>

A stable discretisation can overshoot a subthreshold equilibrium. The reset then changes every subsequent step. Check monotonicity and event-time convergence against an analytic case.

</details>

<details>
<summary>4. Two trials have the same voltage but different sodium availability. Which model can distinguish them?</summary>

The conductance model has $h_{\rm Na}$ as a state variable. A LIF cell outside its refractory period with identical voltage and parameters has no memory of sodium availability.

</details>

<details>
<summary>5. Which observation challenges the fixed-reset model under constant suprathreshold drive?</summary>

Systematically lengthening intervals after the first spike. Each LIF cycle begins from the same state with identical input, so its intervals must be identical. Test a slow current or a changing threshold.

</details>

## References

1. <a id="ref-1"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Integrate-and-fire models](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html). *Neuronal Dynamics*, §1.3. Cambridge University Press, 2014.
2. <a id="ref-2"></a>Hodgkin AL, Huxley AF. [A quantitative description of membrane current and its application to conduction and excitation in nerve (PDF)](https://materias.df.uba.ar/dnla2019c1/files/2019/03/hodgkin1952.pdf). *Journal of Physiology* 117, 500–544 (1952).
3. <a id="ref-3"></a>Gerstner W et al. [Hodgkin–Huxley model](https://neuronaldynamics.epfl.ch/online/Ch2.S2.html). *Neuronal Dynamics*, §2.2 (2014).
4. <a id="ref-4"></a>Gerstner W et al. [Limitations of the leaky integrate-and-fire model](https://neuronaldynamics.epfl.ch/online/Ch1.S4.html) and [adaptive exponential integrate-and-fire](https://neuronaldynamics.epfl.ch/online/Ch6.S1.html). *Neuronal Dynamics* (2014).
5. <a id="ref-5"></a>Mensi S, Hagens O, Gerstner W, Pozzorini C. [Enhanced sensitivity to rapid input fluctuations by nonlinear threshold dynamics in neocortical pyramidal neurons](https://pmc.ncbi.nlm.nih.gov/articles/PMC4764342/). *PLOS Computational Biology* 12, e1004761 (2016).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
