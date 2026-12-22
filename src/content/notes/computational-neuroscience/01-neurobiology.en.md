---
subject: "Self Learning"
chapter: 1
title: "Neurobiology — The Biological Substrate of Computation"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="01">
<summary>Computational Neuroscience <span>01 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/" aria-current="page"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

A **neuron** is a cell specialised for signalling. An input can leave its resting voltage unchanged yet prevent another input from triggering a **spike**, a brief electrical impulse. The key is how readily current can cross the cell membrane.

<figure class="cn-figure" data-figure="neuron"><picture><source media="(max-width: 580px)" srcset="/computational-neuroscience/figures/neuron.svg#portrait"><img src="/computational-neuroscience/figures/neuron.svg" alt="A branching dendritic tree surrounds the soma and nucleus. The axon initial segment leads into a myelinated axon, interrupted at nodes of Ranvier, then branches into terminals."></picture><button class="cn-labels" type="button" hidden>Hide labels</button></figure>

*Figure 1. A multipolar neuron has several dendrites and one axon. The arrow shows spike direction. Distances are schematic.*

## From nerves to circuits

The **central nervous system** (CNS) comprises the brain and spinal cord. The **peripheral nervous system** (PNS) connects them to the body. Each peripheral nerve bundles fibres together. Sensory fibres carry signals towards the CNS. Motor fibres carry commands to muscles.<sup>[1](#ref-1)</sup>

Neurons communicate at junctions called **synapses**. Connected neurons form a **circuit**. Touching a hot pan activates sensory neurons. Local spinal neurons, or **interneurons**, recruit motor neurons that flex the arm and inhibit those that extend it. The arm withdraws.<sup>[1](#ref-1)</sup>

## Dendrites and the soma

The **cell membrane** separates fluids containing **ions**, electrically charged particles. Pumps expend energy to maintain unequal ion concentrations. Selective pores called **ion channels** let particular ions cross. Their movement changes the **membrane potential** $V$, the voltage inside relative to outside. Its baseline is the resting potential.<sup>[2](#ref-2)</sup>

**Dendrites** are branches that receive synaptic inputs. Voltage changes usually weaken as they spread because current leaks through the membrane. Responses combine across sites (**spatial summation**) and across time if successive responses overlap (**temporal summation**).<sup>[3](#ref-3)</sup>

Polsky and colleagues stimulated pairs of sites on rat cortical pyramidal neurons, named for their pyramid-shaped cell bodies. Nearby inputs on one branch combined along an S-shaped curve. Inputs on separate branches added approximately linearly. This supports a model with local nonlinearities before global summation.<sup>[4](#ref-4)</sup>

<details>
<summary>What does a branch nonlinearity change?</summary>

Give each branch the response $h(s)=\max(0,s-1)$ to $s$ active contacts. Two contacts on one branch yield $h(2)+h(0)=1$. Split across branches, they yield $2h(1)=0$. Both have the same total input. This is a toy model.

**Hypothesis.** Clustering could increase spike probability. To test this, match the individual voltage responses at the cell body and compare spike counts for paired inputs on one branch versus two.

</details>

The **soma**, or cell body, houses the nucleus containing DNA and produces proteins, including replacement channels. The soma also receives inputs. Current spreads through the cell interior towards the axon.<sup>[2](#ref-2)</sup>

## Axons and myelin

An **axon** conducts spikes to its tips, called terminals. In many neurons, **depolarisation** (a less negative voltage) at the axon’s initial segment opens voltage-sensitive sodium channels. Sodium entry further depolarises the membrane, opening more channels. Above threshold, this feedback generates a spike, also called an **action potential**. Sodium channels then inactivate and potassium flows out, lowering the voltage.<sup>[2](#ref-2)</sup>

Local current depolarises the next stretch of axon, regenerating the spike. Some axons have insulating membrane wraps called **myelin**. These reduce leakage, letting current spread farther, and lower capacitance, the charge required per volt. Spikes regenerate at exposed gaps called **nodes of Ranvier**. This faster propagation is **saltatory conduction**.<sup>[3](#ref-3)</sup>

**Glial cells** maintain the signalling environment. Oligodendrocytes form CNS myelin and Schwann cells form PNS myelin. Astrocytes remove excess chemical messengers and absorb potassium released during firing, stabilising resting voltage. Microglia survey tissue and engulf debris.<sup>[2](#ref-2)</sup>

## Two kinds of synapse

At an **electrical synapse**, gap junctions connect cell interiors through channels. Current passes directly, often in either direction, with little delay. At a **chemical synapse**, a messenger crosses a gap between cells.<sup>[5](#ref-5)</sup>

<figure class="cn-figure" data-figure="synapse"><picture><source media="(max-width: 580px)" srcset="/computational-neuroscience/figures/synapse.svg#portrait"><img src="/computational-neuroscience/figures/synapse.svg" alt="Three stages at a chemical synapse. Calcium enters the sending terminal, a vesicle fuses and releases transmitter, then transmitter binds a receptor and ions cross the receiving membrane."></picture></figure>

*Figure 2. A fast chemical synapse. The sending (presynaptic) terminal sits above the receiving (postsynaptic) membrane.*

1. **Calcium entry.** A spike opens voltage-gated calcium channels in the terminal. Calcium ions flow in.
2. **Release.** Calcium can trigger fusion of a membrane-bound packet, or **vesicle**, with the terminal membrane. Its chemical messenger, a **neurotransmitter**, diffuses across the gap called the synaptic cleft.
3. **Reception.** Transmitter binds a **receptor**, a protein that recognises it. An **ionotropic** receptor is itself a channel. Here, sodium enters through it. A **metabotropic** receptor triggers chemical reactions that can modulate channels. Uptake, diffusion or enzymatic breakdown clears transmitter.<sup>[5](#ref-5)</sup>

## Excitation and inhibition

An **excitatory** input increases the probability of a spike. An **inhibitory** input decreases it. In the mature mammalian brain, glutamate usually excites through AMPA receptors, which pass sodium and potassium. Gamma-aminobutyric acid (GABA) usually inhibits through $\mathrm{GABA_A}$ receptors, which mainly pass chloride. The effect depends on receptor type, ion gradients and voltage.<sup>[5](#ref-5)</sup>

Approximate inward current through a population of open channels by

$$
I=g(E-V).
$$

**Conductance** $g$ measures how readily current flows. The **reversal potential** $E$ is the voltage at which net current through those channels vanishes. When $E$ equals resting voltage, opening these channels at rest gives $I=0$. Once excitation raises $V$, the same channels carry outward current that opposes the rise. This is **shunting inhibition**.<sup>[6](#ref-6)</sup>

<details>
<summary>Can an inhibitory input depolarise a neuron?</summary>

Yes. If resting voltage is −70 millivolts (mV) and threshold is −50 mV, channels reversing at −60 mV depolarise the resting cell. Near threshold, the same channels carry outward current and can prevent a spike.

</details>

## A timing experiment

**Simplified model.** The cell has one voltage. Excitation (E) starts at 0 ms. Inhibition (I) can start later. Each lasts 40 ms. Crossing −50 mV predicts a first spike. The passive trace omits spikes, resets and dendritic geometry.

<div data-cn-integration data-pagefind-ignore></div>

**Try it.** With excitation fixed at 5 nanosiemens (nS), adding 10 nS of simultaneous inhibition lowers the peak from −47.8 to −56.1 mV. Delay inhibition by 30 ms. Threshold crossing now precedes inhibition.

<details>
<summary>Derive the voltage trace</summary>

For capacitance $C=200$ pF, sum currents from background leak (L), excitation (E) and inhibition (I).<sup>[6](#ref-6)</sup>

$$
C\frac{dV}{dt}=\sum_{j}g_j(E_j-V).
$$

Use $g_L=10$ nS, $E_L=E_I=V(0)=-70$ mV and $E_E=0$ mV. For fixed conductances with total $G=\sum_j g_j$, setting $dV/dt=0$ gives the equilibrium $V_\infty$. The time constant $\tau$ sets the approach rate.

$$
V_\infty=\frac{\sum_j g_jE_j}{G},\quad \tau=\frac{C}{G}.
$$

$$
V(t+s)=V_\infty+[V(t)-V_\infty]e^{-s/\tau}.
$$

Picofarads (pF) divided by nanosiemens give milliseconds. Restart each interval at the preceding interval’s final voltage.

</details>

## Circuit timing

In **feedforward inhibition**, one pathway excites a target directly and recruits an interneuron that inhibits the same target. The extra synapse delays inhibition, briefly allowing excitation to sum. Pouille and Scanziani measured an integration window under 2 ms in rat hippocampal pyramidal cells.<sup>[7](#ref-7)</sup> The demonstration uses illustrative timings.

## Biological and artificial neurons

A standard dense unit computes $y=\phi(\mathbf w^\top\mathbf x+b)$ from inputs $\mathbf x$, weights $\mathbf w$, bias $b$ and activation function $\phi$. Both systems combine inputs and apply a nonlinearity.<sup>[8](#ref-8)</sup>

| Property | Spiking neuron | Dense unit |
| --- | --- | --- |
| Input effect | Depends on voltage and channel state | Fixed weight per feature during inference |
| Integration | Interactions within and across branches | One weighted sum plus bias |
| Memory | Voltage reflects recent inputs | No internal state between evaluations |
| Output | Spike times along an axon | One scalar per evaluation |

A fixed negative weight cannot express how a shunt’s current varies with voltage. Model voltage as a state variable to capture shunting. To predict the effect of moving a synapse, also represent branch location.

## Summary

Dendrites combine inputs across space and time. Axons regenerate spikes. Glia shape conduction and the chemical environment. Inhibition can change conductance without changing resting voltage. Circuit delays determine whether it arrives in time.

## Active recall

<details>
<summary>1. Why might moving one of two inputs to another branch change their combined effect?</summary>

Nearby inputs can jointly recruit voltage-sensitive channels on one branch. Separating them can remove that local interaction even when both inputs retain the same strength. A single weighted sum with unchanged weights predicts no difference.

</details>

<details>
<summary>2. What changes if an axon loses myelin but retains its nodes?</summary>

More current leaks away and more charge is needed to change the exposed membrane voltage. The next node can reach threshold later or fail to reach it, slowing or blocking propagation.

</details>

<details>
<summary>3. A spike reaches a terminal, but calcium entry is blocked. Which transmission step fails?</summary>

The normal trigger for synchronous vesicle fusion is lost, so spike-evoked transmitter release falls sharply. Electrical coupling through gap junctions bypasses this vesicle step.

</details>

<details>
<summary>4. At −55 mV, what inward current does a 10 nS shunt with reversal −70 mV carry?</summary>

$I=10(-70+55)=-150$ pA, equivalent to 150 picoamperes outward. At −70 mV that same conductance carries zero net current. The sign follows the driving force $E-V$.

</details>

<details>
<summary>5. Why can delayed inhibition lower the final voltage yet fail to prevent the first spike?</summary>

With 5 nS excitation alone, $V_\infty=-46.67$ mV and $\tau=13.33$ ms. Solving $V(t)=-50$ mV gives $t=(200/15)\ln 7\approx25.95$ ms. Inhibition starting at 30 ms acts after that crossing. The final voltage cannot tell us whether a crossing occurred earlier.

</details>

## References

1. <a id="ref-1"></a>Betts JG et al. *Anatomy and Physiology 2e*. OpenStax, 2022. [Nervous system organisation](https://openstax.org/books/anatomy-and-physiology-2e/pages/12-1-basic-structure-and-function-of-the-nervous-system), [nervous tissue](https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue) and [motor responses](https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses).
2. <a id="ref-2"></a>Henley C. *Foundations of Neuroscience*. Michigan State University, 2021. [The neuron](https://openbooks.lib.msu.edu/neuroscience/chapter/the-neuron/), [membrane potential](https://openbooks.lib.msu.edu/neuroscience/chapter/membrane-potential/), [action potentials](https://openbooks.lib.msu.edu/neuroscience/chapter/action-potentials/) and [glial cells](https://openbooks.lib.msu.edu/neuroscience/chapter/glial-cells/).
3. <a id="ref-3"></a>Gerstner W, Kistler WM, Naud R, Paninski L. *Neuronal Dynamics*. Cambridge University Press, 2014. [Dendrites](https://neuronaldynamics.epfl.ch/online/Ch3.S2.html) and [axons](https://neuronaldynamics.epfl.ch/online/Ch3.S3.html).
4. <a id="ref-4"></a>Polsky A, Mel BW, Schiller J. [Computational subunits in thin dendrites of pyramidal cells](https://doi.org/10.1038/nn1253). *Nature Neuroscience* 7, 621–627 (2004).
5. <a id="ref-5"></a>Henley C. *Foundations of Neuroscience*. [Synapse structure](https://openbooks.lib.msu.edu/neuroscience/chapter/synapse-structure/), [release](https://openbooks.lib.msu.edu/neuroscience/chapter/neurotransmitter-release/), [ionotropic receptors](https://openbooks.lib.msu.edu/neuroscience/chapter/neurotransmitter-action-ionotropic-receptors/), [metabotropic receptors](https://openbooks.lib.msu.edu/neuroscience/chapter/neurotransmitter-action-g-protein-coupled-receptors/) and [clearance](https://openbooks.lib.msu.edu/neuroscience/chapter/neurotransmitter-clearance/).
6. <a id="ref-6"></a>Gerstner W et al. *Neuronal Dynamics*. [Membrane equation](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html), [shunting inhibition](https://neuronaldynamics.epfl.ch/online/Ch1.S4.html) and [synaptic currents](https://neuronaldynamics.epfl.ch/online/Ch3.S1.html).
7. <a id="ref-7"></a>Pouille F, Scanziani M. [Enforcement of temporal fidelity in pyramidal cells by somatic feed-forward inhibition (PDF)](https://itb.biologie.hu-berlin.de/~kempter/Hippocampus_Journal_Club/Articles/pouille01.pdf). *Science* 293, 1159–1163 (2001). DOI 10.1126/science.1060342.
8. <a id="ref-8"></a>Goodfellow I, Bengio Y, Courville A. [Deep feedforward networks](https://www.deeplearningbook.org/contents/mlp.html). *Deep Learning*, chapter 6. MIT Press, 2016.

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/integration.js"></script>
