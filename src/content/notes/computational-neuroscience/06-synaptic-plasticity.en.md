---
subject: "Self Learning"
chapter: 6
title: "Synaptic Plasticity — How recent activity changes a connection"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="06">
<summary>Computational Neuroscience <span>06 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/" aria-current="page"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

Stimulate the same axon twice. The second postsynaptic current may be smaller because the first release depleted available vesicles. Pair that axon's activity repeatedly with postsynaptic spikes and the response measured half an hour later may be larger. Both effects alter transmission, but they require different state variables and different experiments.

## What counts as a change in strength

**Synaptic plasticity** is a change in transmission that depends on earlier activity. Define an operational measure of strength before assigning a mechanism. For an excitatory synapse, hold postsynaptic voltage fixed and measure the mean magnitude of the current evoked by a standard presynaptic stimulus. Repeat many times because transmitter release is probabilistic.<sup>[1](#ref-1)</sup>

Suppose $N$ independent release sites each release one vesicle with probability $p$. Each release evokes a current of magnitude $q$ under the chosen clamp. Under linear summation, the mean response is $Npq$ and the probability of a complete failure is $(1-p)^N$. With four sites, $p=0.5$ and $q=10\,\mathrm{pA}$, the mean is $20\,\mathrm{pA}$ and one trial in sixteen fails on average.

Doubling $q$ or doubling $N$ doubles the mean. Only the change in $N$ reduces failure probability in this model. Failures, response variance and currents from spontaneous single-vesicle release can therefore help distinguish presynaptic from postsynaptic changes. Heterogeneous release sites, receptor saturation and undetected small responses complicate the inference.

## A fast memory of use

**Short-term depression** is a transient reduction in response after activation. Let $R$ be the fraction of resources ready for release and $u$ the fraction used by one presynaptic spike. A spike leaves $R^+=(1-u)R^-$, where the superscripts denote just after and just before release. Between spikes use exponential replenishment.<sup>[1](#ref-1), [2](#ref-2)</sup>

$$
\tau_D\dot R=1-R.
$$

The expected response is proportional to $uR^-$. Starting fully recovered, the second response divided by the first after interval $\Delta$ is

$$
\frac{A_2}{A_1}=1-u e^{-\Delta/\tau_D}.
$$

With $u=0.5$, $\tau_D=200\,\mathrm{ms}$ and $\Delta=20\,\mathrm{ms}$, the ratio is $0.548$. At $600\,\mathrm{ms}$ it recovers to $0.975$. Closely spaced inputs consume the pool faster than it refills. This synapse transmits the onset of a burst strongly and attenuates later spikes.

**Facilitation** increases the response to a recent input. Calcium remaining in a terminal after one spike can promote release during the next. A model can let $u$ rise transiently while $R$ falls. Their product determines the response. A ratio near one can therefore conceal two large opposing effects. Depletion and residual calcium are plausible mechanisms, with alternatives at particular synapses.<sup>[1](#ref-1)</sup>

## Associating two cells

For a longer-lasting change, separate **induction**, the activity that initiates plasticity, from **expression**, the mechanism that alters later transmission. Establish a baseline with sparse probes, deliver a pairing protocol, allow fast effects to decay and repeat the original probes. Persistent enhancement is called **long-term potentiation** (LTP). Persistent weakening is **long-term depression** (LTD).

In cultured rat hippocampal neurons, Bi and Poo examined excitatory connections between pairs of cells. In the relevant pairs, repeated postsynaptic spikes within roughly 20 ms after presynaptic activation favoured potentiation. Reversing the order within a similar interval favoured depression. Initial strength and postsynaptic cell type mattered. The direction and width of this timing dependence cannot be assumed for every synapse.<sup>[3](#ref-3)</sup>

Both changes in that preparation depended on NMDA receptors, glutamate receptors whose pores are blocked by magnesium at sufficiently negative voltages. Glutamate binding and local depolarisation together permit substantial current, including calcium entry. Such coincidence sensitivity can link presynaptic release to postsynaptic state. The receptor alone does not specify whether the later change is positive or negative.<sup>[3](#ref-3), [4](#ref-4)</sup>

## A pair rule with delay

For a simplified **spike-timing-dependent plasticity** rule, let $s=t_{\rm post}-t_{\rm pre}$ be the somatic spike separation. Let $d$ be the delay from the presynaptic spike to arrival at the synapse. Assume the postsynaptic signal reaches this contact without further delay. The local separation is $\Delta t=s-d$.

Use a dimensionless weight $w$ and illustrative exponential windows with times in milliseconds.<sup>[4](#ref-4)</sup>

$$
\Delta w=0.010e^{-\Delta t/20}\quad(\Delta t>0),
$$

$$
\Delta w=-0.012e^{\Delta t/20}\quad(\Delta t<0).
$$

<figure class="cn-figure" data-figure="06-synaptic-plasticity"><picture><img src="/computational-neuroscience/figures/06-synaptic-plasticity.svg" alt="Two exponential branches show weakening for negative local timing and strengthening for positive timing. A marker indicates a positive eight millisecond separation."></picture></figure>

*Figure 1. A schematic change per isolated pair. The branches approach different limits at coincidence. Exact coincidence is left unspecified.*

<div data-cn-labs data-pagefind-ignore></div>

Set $s=10\,\mathrm{ms}$ and $d=2\,\mathrm{ms}$. The contact sees $\Delta t=8\,\mathrm{ms}$, giving $\Delta w\approx+0.00670$. Increase the delay to $14\,\mathrm{ms}$. The same somatic order now gives $\Delta t=-4\,\mathrm{ms}$ and $\Delta w\approx-0.00982$. In a dendrite the returning postsynaptic signal can itself be delayed or attenuated. Somatic timestamps are proxies for local events.

<details>
<summary>What happens with unrelated Poisson spike trains?</summary>

For stationary independent pre- and postsynaptic trains with rates $r_1,r_2$ per second, all-to-all pairing gives an expected change per second of $r_1r_2$ times the signed window area in seconds. Here the area is $(0.010-0.012)\times0.020=-0.00004$ seconds. Two 10 Hz trains give $-0.004$ weight units per second away from weight bounds. A zero expected change under independence would require equal positive and negative areas. Pair selection and shared modulation change this prediction.

</details>

## Why strengthening needs constraints

A **Hebbian** rule strengthens a connection when presynaptic activity $x$ and postsynaptic activity $y$ coincide. A simple update $\Delta w=\eta xy$ with positive learning rate $\eta$ can be unstable. A larger weight increases $y$, which enlarges the next update. Positive feedback persists even when the input statistics stop changing.<sup>[4](#ref-4)</sup>

For centred inputs and a linear output $y=\mathbf w^\top\mathbf x$, Oja's model adds a local weight-dependent term.

$$
\Delta\mathbf w=\eta y(\mathbf x-y\mathbf w).
$$

The first-order change in squared norm is $2\eta y^2(1-\|\mathbf w\|^2)$. Small updates push the length towards one when the neuron is active. Under standard small-step and stationarity assumptions the expected update favours the leading covariance direction. This gives a mathematical link to principal component analysis. It does not establish that a synapse computes a global reconstruction loss.<sup>[4](#ref-4)</sup>

A different stabilising process has experimental support. Turrigiano and colleagues chronically blocked activity in cultured neocortical networks and observed larger miniature excitatory postsynaptic currents. Increasing activity produced an opposing adjustment. Such **homeostatic scaling** can regulate overall input strength. Multiplying all positive weights by one factor would preserve their ratios while adjusting gain.<sup>[5](#ref-5)</sup>

## Summary

A response depends on both current synaptic efficacy and recent use. Separate rapid resource dynamics from persistent changes with delayed probes. Local order can differ from somatic order. A learning rule needs a stability analysis, and a successful rule can leave its molecular implementation unresolved.

## Active recall

<details>
<summary>1. Why measure failure probability as well as mean current?</summary>

In the independent-site model, changing quantal amplitude alters the mean without changing true failures. Changing site number or release probability affects both. A detection threshold can obscure this difference.

</details>

<details>
<summary>2. What is the limiting paired-pulse ratio at very short intervals in the depletion model?</summary>

As $\Delta\to0$, the ratio tends to $1-u$. With $u=0.5$ it tends to one half. This ignores refractoriness and facilitation.

</details>

<details>
<summary>3. A postsynaptic spike follows the presynaptic spike by 5 ms. Transmission takes 7 ms. Which branch applies?</summary>

The local separation is $-2\,\mathrm{ms}$. The negative branch gives $-0.012e^{-0.1}\approx-0.0109$, assuming negligible postsynaptic propagation time.

</details>

<details>
<summary>4. Why can pairing at the same mean firing rates give opposite changes?</summary>

Rates omit the distribution of relative times. Concentrating pairs on opposite sides of the timing window reverses the sign. Multiple-spike interactions may also invalidate a pair rule.

</details>

<details>
<summary>5. Why can a common gain change preserve an association?</summary>

Multiplication by a positive scalar preserves weight ratios and the direction of the weight vector. A downstream threshold can still alter which inputs evoke spikes.

</details>

## References

1. <a id="ref-1"></a>Zucker RS, Regehr WG. [Short-term synaptic plasticity (PDF)](https://regehr.med.harvard.edu/BZ_WR_2002.pdf). *Annual Review of Physiology* 64, 355–405 (2002).
2. <a id="ref-2"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Synapses](https://neuronaldynamics.epfl.ch/online/Ch3.S1.html). *Neuronal Dynamics*, §3.1. Cambridge University Press, 2014.
3. <a id="ref-3"></a>Bi GQ, Poo MM. [Synaptic modifications in cultured hippocampal neurons. Dependence on spike timing, synaptic strength, and postsynaptic cell type (PDF)](https://pages.ucsd.edu/~msereno/201/readings/02.09-OrigSTDP.pdf). *Journal of Neuroscience* 18, 10464–10472 (1998).
4. <a id="ref-4"></a>Gerstner W et al. [Hebb rule and experiments](https://neuronaldynamics.epfl.ch/online/Ch19.S1.html), [models of Hebbian learning](https://neuronaldynamics.epfl.ch/online/Ch19.S2.html), [unsupervised learning](https://neuronaldynamics.epfl.ch/online/Ch19.S3.html) and [synaptic receptor dynamics](https://neuronaldynamics.epfl.ch/online/Ch3.S1.html). *Neuronal Dynamics* (2014).
5. <a id="ref-5"></a>Turrigiano GG, Leslie KR, Desai NS, Rutherford LC, Nelson SB. [Activity-dependent scaling of quantal amplitude in neocortical neurons](https://www.nature.com/articles/36103). *Nature* 391, 892–896 (1998).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
