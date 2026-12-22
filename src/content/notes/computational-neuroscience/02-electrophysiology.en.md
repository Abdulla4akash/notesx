---
subject: "Self Learning"
chapter: 2
title: "Electrophysiology — From ion gradients to membrane voltage"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="02">
<summary>Computational Neuroscience <span>02 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/" aria-current="page"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

Hold a neuron at $-80\,\mathrm{mV}$ and open potassium channels. Potassium can leave the cell in one solution and enter it in another. The channel, voltage and ionic charge are identical. The difference is the concentration outside. To predict current, we need both the electrical force and the tendency of ions to diffuse.

## What a voltage measures

An **ion** carries a net electric charge. Sodium and potassium each carry one positive elementary charge. Chloride carries one negative charge. A neuron's fatty membrane separates two conducting solutions. Its interior resists the passage of hydrated ions. Protein pores called **channels** give selected ions a path across it. Their selectivity and probability of opening determine which ions can move.<sup>[1](#ref-1)</sup>

Define membrane potential $V=\phi_{\rm in}-\phi_{\rm out}$. An electrode inside the cell reads a negative voltage relative to the bath when the inside is electrically negative. Only a small excess of charge near each membrane surface is needed. The bulk solutions on either side remain almost electrically neutral. A voltage change can therefore be large even when the change in bulk concentration is negligible.<sup>[1](#ref-1), [2](#ref-2)</sup>

**Diffusion** produces a net flux from high to low concentration through an open pore. The electric field pulls a positive ion towards lower electrical potential. In a cell rich in potassium, outward diffusion leaves excess negative charge behind. This separation attracts potassium back. At the **equilibrium potential** of potassium the two tendencies cancel. Microscopic crossings continue in both directions.

## One permeant ion

In a dilute solution, the **Nernst equation** gives the voltage at which species $j$ has zero net passive flux.<sup>[2](#ref-2)</sup>

$$
E_j=\frac{RT}{z_jF}\ln\frac{c_{j,\rm out}}{c_{j,\rm in}}.
$$

Here $R$ is the gas constant, $T$ absolute temperature, $F$ the charge per mole of elementary charges and $z_j$ the signed charge number. Use the same concentration units on both sides. Strictly the ratio uses activities, effective concentrations that account for interactions. At $310\,\mathrm K$, $RT/F\approx26.7\,\mathrm{mV}$. For potassium, $z=+1$. With $140\,\mathrm{mM}$ inside and $4\,\mathrm{mM}$ outside, the ratio is $1/35$, giving $E_{\rm K}\approx-95.0\,\mathrm{mV}$. A concentration of 1 mM means one millimole per litre.

<details>
<summary>Why a logarithm and a signed charge?</summary>

Moving one mole from outside to inside costs chemical free energy $RT\ln(c_{\rm in}/c_{\rm out})$ in the ideal solution approximation. The electrical contribution is $zFV$. Set their sum to zero and solve for $V$. Multiplying the external concentration by a factor $k$ shifts the equilibrium potential by $(RT/zF)\ln k$. For a negative ion, doubling the external concentration shifts the potential downwards.

</details>

## Current reversal

A **conductance** measures how much current a path passes per unit driving voltage. Approximate an open population of potassium channels by a fixed $g_{\rm K}$. Throughout these notes, inward positive charge counts as positive current. Many physiology plots adopt the opposite convention.<sup>[2](#ref-2), [3](#ref-3)</sup>

$$
I_{\rm K}=g_{\rm K}(E_{\rm K}-V).
$$

The **reversal potential** is the zero crossing of a current as voltage varies. For a channel selective for one ion, it equals that ion's equilibrium potential. For a channel carrying several species, their currents can cancel while each species still flows.

<figure class="cn-figure" data-figure="02-electrophysiology"><picture><img src="/computational-neuroscience/figures/02-electrophysiology.svg" alt="Potassium current falls linearly with clamp voltage and crosses zero near minus 95 millivolts."></picture></figure>

*Figure 1. An illustrative potassium conductance of 5 nS. The line is the channel current. The marked point is the selected clamp voltage.*

<div data-cn-labs data-pagefind-ignore></div>

At $-80\,\mathrm{mV}$, the current is about $-74.9\,\mathrm{pA}$, so potassium leaves. Double external potassium to $8\,\mathrm{mM}$. The reversal shifts upwards by $18.5\,\mathrm{mV}$ to $-76.5\,\mathrm{mV}$ and the current becomes $+17.7\,\mathrm{pA}$. Potassium enters. Changing conductance alone would change the slope while preserving the zero crossing.

## A resting cell spends energy

The sodium–potassium pump consumes ATP, a cellular energy carrier, to move three sodium ions out and two potassium ions in per cycle. It sustains unequal concentrations against passive leaks and also transports net charge. On short timescales we can hold concentrations fixed and neglect the small direct pump current in a simplified model.<sup>[1](#ref-1), [2](#ref-2)</sup>

The insulating membrane stores charge. Its **capacitance** $C$ relates a change in charge to a change in voltage, $\Delta Q=C\Delta V$. Because current is charge per time, summing all membrane currents with an imposed inward current $I_{\rm app}$ gives

$$
C\frac{dV}{dt}=I_{\rm app}+\sum_j g_j(E_j-V).
$$

Set $I_{\rm app}=0$ and fix the conductances. At steady voltage the currents sum to zero. The resting solution is a conductance-weighted mean.

$$
V_\infty=\frac{\sum_j g_j E_j}{\sum_j g_j}.
$$

With potassium and sodium conductances of $9$ and $1\,\mathrm{nS}$ and reversals of $-95$ and $+60\,\mathrm{mV}$, respectively, $V_\infty=-79.5\,\mathrm{mV}$. Potassium carries $-139.5\,\mathrm{pA}$ and sodium carries $+139.5\,\mathrm{pA}$. The voltage is stationary while the gradients would slowly dissipate without active transport. A resting neuron is an open system maintained away from thermodynamic equilibrium.

## Two ways to interrogate a membrane

In **current clamp**, the experimenter prescribes current and measures voltage. Suppose the total conductance is $10\,\mathrm{nS}$ and capacitance is $200\,\mathrm{pF}$. A sustained $100\,\mathrm{pA}$ step shifts the passive equilibrium by $10\,\mathrm{mV}$. Initially the voltage is unchanged, so the added current charges the membrane at $0.5\,\mathrm{mV/ms}$. As voltage rises, incremental outward leak grows and slows the rise.<sup>[4](#ref-4)</sup>

The **time constant** $\tau=C/\sum_j g_j$ is $20\,\mathrm{ms}$. After one time constant, the voltage has covered $1-e^{-1}$ of the change, about $6.32\,\mathrm{mV}$. This gives an experimental route to $C$. Estimate conductance from the steady displacement, fit the decay time after the step and multiply. Voltage-dependent currents or poorly controlled dendrites can invalidate a single exponential.

In **voltage clamp**, feedback supplies the current required to hold a prescribed voltage. Once the capacitive transient has passed, the applied current balances the net ionic current. In our sign convention $I_{\rm app}=-I_{\rm ion}$. To isolate a particular component, change an ion concentration or block a channel and compare traces under the same command.<sup>[1](#ref-1), [3](#ref-3), [5](#ref-5)</sup>

The command voltage applies at the electrode. Williams and Mitchell recorded simultaneously at the cell body and a dendrite of rat cortical pyramidal neurons. Holding the cell body at one voltage left errors at distant synapses, distorting measured current amplitude and apparent reversal. A clean trace at the electrode can conceal a spatially varying voltage.<sup>[6](#ref-6)</sup>

## How a spike escapes the passive model

Hodgkin and Huxley used voltage-clamp measurements in squid giant axon to quantify an early inward component and a delayed outward component during appropriate depolarising steps. Their model let the corresponding sodium and potassium conductances change with voltage and time.<sup>[3](#ref-3), [5](#ref-5)</sup>

During an **action potential**, initial depolarisation opens voltage-sensitive sodium channels. Inward sodium current causes further depolarisation, recruiting more channels. This positive feedback accelerates the upstroke. As $V$ approaches $E_{\rm Na}$ the driving force shrinks. Sodium channels also inactivate, becoming temporarily unavailable. Delayed potassium channel opening then favours outward current and repolarisation. Residual potassium conductance can pull voltage below rest before it decays.<sup>[1](#ref-1), [3](#ref-3)</sup>

A second pulse delivered too soon encounters fewer available sodium channels and often more potassium conductance. This history dependence explains a **refractory period**, when another spike is impossible or harder to evoke. The pump maintains the gradients across many spikes. Changes in channel state account for the rapid falling phase of an individual spike.

## Summary

Gradients set reversal potentials. Conductance and displacement from reversal set current. Capacitance turns net current into voltage change. A passive cell relaxes towards a weighted mean. Fast regenerative and slower opposing conductances generate spikes and leave a temporary memory of firing.

## Active recall

<details>
<summary>1. Why can potassium enter a cell where its concentration is already higher?</summary>

A sufficiently negative interior makes inward electrical work outweigh the chemical cost. With $V<E_{\rm K}$ the inward-positive potassium current is positive.

</details>

<details>
<summary>2. What happens to the chloride equilibrium potential if external chloride doubles at 310 K?</summary>

With $z=-1$ the shift is $-26.7\ln 2\approx-18.5\,\mathrm{mV}$. The direction reverses relative to potassium.

</details>

<details>
<summary>3. A 50 pA step gives a passive 5 mV displacement and a 12 ms time constant. What are the conductance and capacitance?</summary>

$g=50/5=10\,\mathrm{nS}$. Hence $C=g\tau=120\,\mathrm{pF}$. These estimates assume the step leaves conductances fixed.

</details>

<details>
<summary>4. At constant voltage the clamp supplies 60 pA inward. What can you infer about individual ions?</summary>

The total opposing current is $60\,\mathrm{pA}$ outward. Many combinations of inward and outward components give that result. Isolation requires another manipulation.

</details>

<details>
<summary>5. Why might two identical pulses evoke different responses even at the same starting voltage?</summary>

Sodium inactivation and potassium activation can differ after a preceding spike. Voltage alone does not specify the state of the excitable membrane.

</details>

## References

1. <a id="ref-1"></a>Henley C. *Foundations of Neuroscience*. Michigan State University, 2021. [Membrane potential](https://openbooks.lib.msu.edu/neuroscience/chapter/membrane-potential/), [the membrane at rest](https://openbooks.lib.msu.edu/neuroscience/chapter/the-membrane-at-rest/), [voltage clamp](https://openbooks.lib.msu.edu/neuroscience/chapter/voltage-clamp/) and [action potentials](https://openbooks.lib.msu.edu/neuroscience/chapter/action-potentials/).
2. <a id="ref-2"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Equilibrium potential](https://neuronaldynamics.epfl.ch/online/Ch2.S1.html). *Neuronal Dynamics*, §2.1. Cambridge University Press, 2014.
3. <a id="ref-3"></a>Hodgkin AL, Huxley AF. [A quantitative description of membrane current and its application to conduction and excitation in nerve (PDF)](https://materias.df.uba.ar/dnla2019c1/files/2019/03/hodgkin1952.pdf). *Journal of Physiology* 117, 500–544 (1952).
4. <a id="ref-4"></a>Gerstner W et al. [Integrate-and-fire models](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html) and [limitations](https://neuronaldynamics.epfl.ch/online/Ch1.S4.html). *Neuronal Dynamics*, §§1.3–1.4 (2014).
5. <a id="ref-5"></a>Hodgkin AL. [The ionic basis of nervous conduction (PDF)](https://www.nobelprize.org/uploads/2018/06/hodgkin-lecture.pdf). Nobel Lecture, 11 December 1963.
6. <a id="ref-6"></a>Williams SR, Mitchell SJ. [Direct measurement of somatic voltage clamp errors in central neurons](https://www.nature.com/articles/nn.2137). *Nature Neuroscience* 11, 790–798 (2008).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
