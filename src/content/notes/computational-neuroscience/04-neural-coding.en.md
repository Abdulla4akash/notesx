---
subject: "Self Learning"
chapter: 4
title: "Neural Coding — What survives a spike count?"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="04">
<summary>Computational Neuroscience <span>04 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/" aria-current="page"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

Two stimuli each evoke exactly two spikes per trial. A classifier given the total count performs at chance. A classifier given the time of the first spike gets fourteen of sixteen trials right. What information did the count discard, and could another neuron use the difference?

## Specify the observation

A **spike train** is an ordered sequence of event times $t_1,t_2,\ldots$. For a recording of one sorted unit, the working assumption is that each detected event came from the same neuron. False detections, merged cells and missed spikes can all change the apparent code. The idealised representation

$$
y(t)=\sum_k\delta(t-t_k)
$$

assigns unit area to each event. Integrating over a window gives its count $N$. The impulse height has no physiological meaning. All downstream conclusions depend on the observation window and the clock used to align trials.<sup>[1](#ref-1)</sup>

An **encoding model** specifies a conditional distribution $p(r\mid s)$ of responses $r$ under stimulus condition $s$. A **decoder** estimates a stimulus or action from a measured response. A decoder can succeed by exploiting a correlated movement. Its accuracy alone cannot establish the mechanism by which the brain reads the activity.<sup>[2](#ref-2)</sup>

## Three meanings of rate

For one trial of duration $T$ seconds, $N/T$ estimates a temporal average. Two spikes in $100\,\mathrm{ms}$ give $20\,\mathrm{Hz}$. A short window resolves changes but produces noisy estimates. In $10\,\mathrm{ms}$ the smallest nonzero rate from a count is already $100\,\mathrm{Hz}$.

A **peristimulus time histogram** aligns repeated trials to an event such as stimulus onset. In each bin of width $\Delta t$, sum counts over $M$ trials and divide by $M\Delta t$. If 12 spikes occur across 40 trials in a 5 ms bin, the estimated trial-averaged rate is $60\,\mathrm{Hz}$. Widening bins reduces fluctuation but blurs narrow peaks. Misaligned stimulus clocks can produce the same blurring.<sup>[1](#ref-1)</sup>

A third estimate averages across cells at one moment. This is useful for a population with similar selectivity. Pooling a cell that prefers leftward motion with another that prefers rightward motion can remove the very contrast the system needs. A readout that retains cell identity can assign opposite signs to the two responses.

## A timing decoder

Consider two equally frequent stimuli A and B. Each synthetic trial contains a first spike between 12 and 67 ms, followed by a later spike after 75 ms. Use the fixed rule “choose A if at least one spike has occurred by time $T$, otherwise choose B”. Only the observed prefix of a trial is available at the decision.

<figure class="cn-figure" data-figure="04-neural-coding"><picture><img src="/computational-neuroscience/figures/04-neural-coding.svg" alt="Sixteen rows show two spikes each. Seven of the first eight rows and one of the last eight have a spike by 40 milliseconds."></picture></figure>

*Figure 1. Synthetic raster. Each row is one trial, each tick one spike. The vertical cut marks the decision time. Rows are grouped by true stimulus.*

<div data-cn-labs data-pagefind-ignore></div>

At $T=40\,\mathrm{ms}$, seven of eight A trials have a spike and seven of eight B trials have none. Accuracy is $14/16=87.5\%$. At $100\,\mathrm{ms}$ every trial meets the rule and accuracy is $50\%$. In fact any decoder restricted to the full-window count must guess between identical observations.

Waiting longer did not erase the earlier spike times from the recording. Replacing the full sequence by a new count erased the distinction. A decoder with memory could retain the early decision. A biological circuit would also need a reference for onset, perhaps a rapid response from another pathway. If onset varies unpredictably, a relative latency between cells might be more robust.<sup>[1](#ref-1)</sup>

<details>
<summary>Why does the best timing threshold need fresh trials?</summary>

Choosing the cut that maximises accuracy on these sixteen rows uses their labels. Even unrelated times can look informative after searching many cuts. Select the cut on training trials, freeze it and evaluate on independent trials. If responses drift by session, hold out entire sessions. Randomly interleaving neighbouring trials can share slow fluctuations across the split.

</details>

## A baseline for variability

In a **homogeneous Poisson process**, disjoint intervals have independent counts and the event rate $\lambda$ is constant. Then $N\sim\mathrm{Poisson}(\lambda T)$ and

$$
\mathbb E[N]=\mathrm{Var}(N)=\lambda T.
$$

At $20\,\mathrm{Hz}$ in $100\,\mathrm{ms}$ the mean is two, yet $P(N=0)=e^{-2}\approx0.135$. The probability of waiting longer than $t$ seconds for the next spike is precisely the probability of zero events, $e^{-\lambda t}$. Thus the waiting time is exponential. Its standard deviation equals its mean.<sup>[3](#ref-3)</sup>

The **Fano factor** divides count variance across matched trials by mean count. The **coefficient of variation** of interspike intervals divides interval standard deviation by its mean. Both equal one for the stationary Poisson model in the population limit. They measure different things. A fixed count with jittered timing gives a Fano factor of zero and variable intervals. Our raster was constructed this way.

A refractory period suppresses very short intervals. Slow changes in arousal can inflate count variance. If trial-specific expected count $\Lambda$ fluctuates and counts are conditionally Poisson, the law of total variance gives

$$
\mathrm{Var}(N)=\mathbb E[\Lambda]+\mathrm{Var}(\Lambda).
$$

Excess variability can therefore reflect unmeasured state. Compare repeated trials under matched conditions and inspect dependence on window length before assigning a single source of noise.

## From tuning to a population estimate

A **tuning curve** $f_i(s)$ is the expected firing rate of neuron $i$ as a function of stimulus. Suppose two independent cells give expected counts $(4,1)$ for A and $(1,4)$ for B in a fixed window. Under conditional Poisson noise the log likelihood ratio for observed counts $(n_1,n_2)$ simplifies to

$$
\log\frac{p(\mathbf n\mid A)}{p(\mathbf n\mid B)}=(n_1-n_2)\ln4.
$$

The factorial terms cancel and the expected totals agree. With equal priors and equal error costs, choose A when the first count is larger. Observing $(3,1)$ favours A by $16:1$. The log likelihood ratio is a linear readout because of the chosen noise model. Shared variability can change the optimal weights or require a nonlinear decision boundary.<sup>[2](#ref-2)</sup>

## What the recording establishes

Mainen and Sejnowski repeatedly injected current into neurons in rat neocortical slices. Fluctuating stimuli elicited much more reproducible spike timing than constant stimuli, with submillisecond precision under suitable conditions. The preparation demonstrated that the spike generator can preserve rapid fluctuations. It leaves open which natural stimuli evoke comparable precision and whether downstream circuits exploit it.<sup>[4](#ref-4)</sup>

A direct test would jitter spikes while preserving the count in each trial, then measure the effect on a specified downstream response. Compare several jitter widths. Loss of performance at a particular width identifies a useful scale for that readout. The result depends on the target, alignment and intervention.

## Summary

Specify the stimulus, time reference, recorded cells and permitted readout. Counts, latencies and population patterns retain different distinctions. A Poisson model supplies testable variability predictions. Independent data measure how reliably a decoder generalises. Perturbations address whether a circuit uses the proposed code.

## Active recall

<details>
<summary>1. Can two stimuli have identical average rates but different peristimulus histograms?</summary>

Yes. Move both spikes earlier on every A trial while keeping the full-window count fixed. The average counts agree but peaks occur in different bins.

</details>

<details>
<summary>2. Five spikes occur in a 10 ms bin across 25 trials. What is the histogram estimate?</summary>

$5/(25\times0.010)=20\,\mathrm{Hz}$. Dividing only by bin width would report the sum across trials.

</details>

<details>
<summary>3. Why does a Fano factor near one fail to prove Poisson firing?</summary>

It checks only two count moments at the chosen window length. Test interval distributions, serial dependence and disjoint-window counts. Several non-Poisson processes can match the same moments.

</details>

<details>
<summary>4. The two-cell example produces counts (2, 3). What are the likelihood odds?</summary>

The log likelihood ratio is $-\ln4$. The likelihood favours B by four to one. A sufficiently strong prior for A could still change the final decision.

</details>

<details>
<summary>5. Why might early spikes predict choice even if they play no role in deciding?</summary>

A third variable such as arousal can affect early activity and choice together. Control covariates, test transfer to other conditions and perturb the candidate signal at the relevant time.

</details>

## References

1. <a id="ref-1"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Mean firing rate](https://neuronaldynamics.epfl.ch/online/Ch7.S2.html) and [the problem of neural coding](https://neuronaldynamics.epfl.ch/online/Ch7.S6.html). *Neuronal Dynamics*, chapter 7. Cambridge University Press, 2014.
2. <a id="ref-2"></a>Gerstner W et al. [Encoding models in systems neuroscience](https://neuronaldynamics.epfl.ch/online/Ch11.S2.html), [decoding](https://neuronaldynamics.epfl.ch/online/Ch11.S3.html) and [evaluating goodness of fit](https://neuronaldynamics.epfl.ch/online/Ch10.S3.html). *Neuronal Dynamics* (2014).
3. <a id="ref-3"></a>Gerstner W et al. [Mean firing rate and Fano factor](https://neuronaldynamics.epfl.ch/online/Ch7.S2.html), [interval distribution and coefficient of variation](https://neuronaldynamics.epfl.ch/online/Ch7.S3.html) and [renewal statistics](https://neuronaldynamics.epfl.ch/online/Ch7.S5.html). *Neuronal Dynamics* (2014).
4. <a id="ref-4"></a>Mainen ZF, Sejnowski TJ. [Reliability of spike timing in neocortical neurons (PDF)](https://papers.cnl.salk.edu/PDFs/Reliability%20of%20Spike%20Timing%20in%20Neocortical%20Neurons%201995-3393.pdf). *Science* 268, 1503–1506 (1995).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
