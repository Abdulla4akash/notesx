---
subject: "Self Learning"
chapter: 7
title: "Neural Circuits and Networks — Why stimulating inhibition can reduce it"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="07">
<summary>Computational Neuroscience <span>07 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/" aria-current="page"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

Give a population of inhibitory neurons an extra excitatory input. Initially they fire faster. Under some conditions their sustained firing falls below baseline, even while the extra input continues. The sign of the direct effect is easy to predict. To predict the later effect we must close the feedback loop.

## From synapses to effective connectivity

An **excitatory population** contains neurons whose outputs tend to increase firing in their targets. An **inhibitory population** tends to suppress it. In cortex, many long-range projection neurons release glutamate and many local inhibitory neurons release GABA. Here we assume fixed output signs over the operating range. Individual synaptic effects can depend on receptor type, voltage and location.<sup>[1](#ref-1)</sup>

Let $r_i$ denote the mean firing rate of group $i$. A common approximation passes a weighted sum of rates and external inputs $u_i$ through a response function $\phi_i$. The activity relaxes towards that response on timescale $\tau_i$.<sup>[2](#ref-2)</sup>

$$
\tau_i\dot r_i=-r_i+\phi_i\left(\sum_j W_{ij}r_j+u_i\right).
$$

The column index is the source, the row index its target. A weight combines how many cells project, the efficacy of each contact and the conversion from spikes to effective drive. Even with anatomy fixed, synaptic depression can reduce effective coupling during a burst. The slope of $\phi_i$ also changes as the population passes from silence through a responsive range towards saturation.

The rate description averages over individual spike timing. It works best when those averages predict the input relevant to the next population. Strong synchrony can violate this approximation. Two presynaptic populations with the same rate can have different effects if only one delivers coincident spikes within a target's integration window.

## Paths and loops

In **feedforward inhibition**, an input excites a target directly and also recruits an inhibitory neuron that suppresses that target. The extra synaptic step can delay suppression, restricting the time in which excitation elicits spikes. Pouille and Scanziani showed that somatic feedforward inhibition sharpened temporal integration in hippocampal pyramidal cells.<sup>[3](#ref-3)</sup>

In **feedback inhibition**, the target population itself recruits the neurons that inhibit it. Rising activity strengthens its own opposition. **Recurrent excitation** creates a positive loop in which members of a population excite one another. The effect of a perturbation depends on the gain and timing of both loops. A negative feedback path with enough delay can overshoot.

**Excitation–inhibition balance** can mean that large, opposing synaptic currents leave a small net drive. This is a statement about their magnitudes at a given state. **Inhibition stabilisation** concerns what happens to a displacement if inhibitory feedback can no longer respond. Measuring cancellation of mean currents alone cannot settle the stability question.

## A local two-population model

Linearise around a steady state where both groups are active. Let $e$ and $i$ be changes from baseline excitatory and inhibitory rates in hertz. A negative deviation is a reduction in a positive firing rate. Absorb local response slopes into dimensionless gains. Choose equal time constants $\tau=10\,\mathrm{ms}$. Let $h$ be a step of extra drive to the inhibitory population, expressed in equivalent rate units.

$$
\tau\dot e=(a-1)e-i,
$$

$$
\tau\dot i=e-i+h.
$$

Here $a$ is recurrent excitatory gain. The two cross-couplings have unit magnitude and opposite signs. The negative diagonal term in the second equation represents passive relaxation. To isolate the essential loop we set additional recurrent inhibition to zero. Start at $e=i=0$.

First imagine holding $i$ fixed at zero and perturbing $e$ slightly. The displacement evolves as $\exp((a-1)t/\tau)$ times its initial value. For $a>1$ the excitatory subsystem by itself is unstable. The question is whether the intact circuit can stabilise it.<sup>[4](#ref-4)</sup>

## Stability before steady state

In units of $\tau$, the linear dynamics have matrix

$$
A=\begin{pmatrix}a-1&-1\\1&-1\end{pmatrix}.
$$

Its trace is $a-2$ and determinant $2-a$. The eigenvalues sum to the trace and multiply to the determinant. For a real two-dimensional continuous system, negative trace and positive determinant put both real parts below zero. Here that requires $a<2$. Thus $1<a<2$ defines an **inhibition-stabilised network** in this example. Removing inhibitory feedback changes stability.

Set both derivatives to zero. The first equation gives $i_*=(a-1)e_*$ and the second gives $i_*=e_*+h$. Combining them yields

$$
e_*=-\frac{h}{2-a},\qquad i_*=\frac{(1-a)h}{2-a}.
$$

At $a=1.2$ and $h=2\,\mathrm{Hz}$, excitation falls by $2.5\,\mathrm{Hz}$ and inhibition falls by $0.5\,\mathrm{Hz}$. The inhibitory group receives two extra units of imposed drive but loses two and a half units from the excitatory group. This loss explains the sign.

## Direct and recurrent effects

<figure class="cn-figure" data-figure="07-neural-circuits-and-networks"><picture><img src="/computational-neuroscience/figures/07-neural-circuits-and-networks.svg" alt="After a sustained positive input to inhibitory cells their rate rises briefly, then both population rates settle below baseline."></picture></figure>

*Figure 1. Illustrative rate deviations at gain 1.2 after a 2 Hz step at time zero. The solid curve is excitatory. The dashed curve is inhibitory. Zero denotes each population's own baseline.*

<div data-cn-labs data-pagefind-ignore></div>

At the instant the step begins, $\dot i=h/\tau$ and $\dot e=0$. Inhibition rises first. The term $-i$ then suppresses excitation. Reduced excitatory input returns to the inhibitory population, which can now fall below baseline. This **paradoxical response** concerns the difference between the initial slope and the eventual displacement.

Change $a$ to $0.6$ while keeping $h=2$. The circuit remains stable. Now $e_*\approx-1.43\,\mathrm{Hz}$ and $i_*\approx+0.57\,\mathrm{Hz}$. Excitatory activity falls too little to offset direct stimulation. At exactly $a=1$ the inhibitory population returns to baseline while the stimulus continues. It still participated in the transition.

<details>
<summary>Why does the inverse matrix predict a large response near instability?</summary>

For $\tau\dot{\mathbf r}=A\mathbf r+\mathbf u$ with stable $A$, the steady shift is $-A^{-1}\mathbf u$. In the example the determinant approaches zero as $a$ approaches two. The inverse becomes large and recovery slows. A finite perturbation can then leave the regime in which the local slopes were measured. Rate floors, saturation and changes in synaptic efficacy invalidate the divergent extrapolation.

</details>

## Testing the mechanism

**Optogenetics** uses light-sensitive proteins expressed in selected cells to change their electrical activity with light. Sanzeni and colleagues stimulated inhibitory populations while recording in mouse cortex. They found evidence for inhibition stabilisation in visual, somatosensory and motor areas. The early increase and later suppression could be distinguished in the time course. Which fraction of inhibitory cells received direct stimulation mattered for the measured population effect.<sup>[4](#ref-4)</sup>

If only a subgroup is driven, split $i$ into stimulated and unstimulated cells. The stimulated subset may gain activity while the population average falls. At high light levels excitatory cells can approach silence, removing further recurrent withdrawal as a means of offsetting the light. Predicting one sign for every cell and intensity overextends the two-population model.

A useful experiment varies stimulus strength and the recruited fraction independently. Measure baseline firing, the initial slope and the sustained rate in both populations. A wrong early sign challenges assumptions about the direct intervention. A correct early sign with the wrong late sign points towards coupling, hidden populations or changes in gain.

## From a stable state to a choice

Two excitatory groups can also share one inhibitory pool. If both increase equally, the pool receives more input and opposes the common rise. If one increases while the other falls by the same amount, their summed input barely changes. Subtracting the two excitatory equations cancels equal shared inhibition. Recurrent excitation can amplify that difference until nonlinear saturation limits it.<sup>[5](#ref-5)</sup>

This separates two computations within one circuit. A common mode can regulate total activity while a difference mode selects a winner. A recurrent artificial network can learn similar modes. Its learned weights need not respect biological output signs, conduction delays or the particular intervention used here.

## Summary

The direct input fixes the initial slope. Connectivity and stability determine the eventual change. Strong recurrent excitation can make inhibitory feedback essential for stability. Driving inhibition can then reduce its sustained activity by withdrawing even more recurrent excitation. Check the operating range and the stimulated population before interpreting the sign.

## Active recall

<details>
<summary>1. Which dimension of the weight matrix identifies all outputs of one population?</summary>

Column $j$ contains $W_{ij}$ for all targets $i$ of source $j$. With the convention used here, a purely inhibitory source has nonpositive entries in that column.

</details>

<details>
<summary>2. At gain 1.4, is the circuit stable with and without responsive inhibition?</summary>

The intact trace is $-0.6$ and determinant $0.6$, so the fixed point is stable. With inhibition held fixed, the excitatory coefficient is $+0.4$ in units of the time constant, so an excitatory displacement grows.

</details>

<details>
<summary>3. At gain 1.5 with one extra unit of inhibitory drive, predict both steady changes.</summary>

$e_*=-1/0.5=-2\,\mathrm{Hz}$ and $i_*=-0.5/0.5=-1\,\mathrm{Hz}$. The inhibitory rate initially rises before falling.

</details>

<details>
<summary>4. Does an increase in directly stimulated cells rule out inhibition stabilisation?</summary>

No. Partial recruitment allows different responses in driven and undriven inhibitory groups. Compare the whole population under broad, weak stimulation and account for additional cell types.

</details>

<details>
<summary>5. Why can shared inhibition suppress common activity yet spare a difference signal?</summary>

Equal inhibitory terms add in the sum of two excitatory equations and cancel in their difference. Unequal projections or different response slopes break that exact cancellation.

</details>

## References

1. <a id="ref-1"></a>Henley C. [The neuron](https://openbooks.lib.msu.edu/neuroscience/chapter/the-neuron/) and [ionotropic receptors](https://openbooks.lib.msu.edu/neuroscience/chapter/neurotransmitter-action-ionotropic-receptors/). *Foundations of Neuroscience*. Michigan State University, 2021.
2. <a id="ref-2"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Rate models](https://neuronaldynamics.epfl.ch/online/Ch15.S3.html). *Neuronal Dynamics*, §15.3. Cambridge University Press, 2014.
3. <a id="ref-3"></a>Pouille F, Scanziani M. [Enforcement of temporal fidelity in pyramidal cells by somatic feed-forward inhibition (PDF)](https://itb.biologie.hu-berlin.de/~kempter/Hippocampus_Journal_Club/Articles/pouille01.pdf). *Science* 293, 1159–1163 (2001).
4. <a id="ref-4"></a>Sanzeni A et al. [Inhibition stabilization is a widespread property of cortical networks (PDF)](https://cdn.elifesciences.org/articles/54875/elife-54875-v1.pdf). *eLife* 9, e54875 (2020).
5. <a id="ref-5"></a>Gerstner W et al. [Competition through common inhibition](https://neuronaldynamics.epfl.ch/online/Ch16.S2.html) and [dynamics of decision making](https://neuronaldynamics.epfl.ch/online/Ch16.S3.html). *Neuronal Dynamics* (2014).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
