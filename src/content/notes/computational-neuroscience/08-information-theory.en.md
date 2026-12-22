---
subject: "Self Learning"
chapter: 8
title: "Information Theory — How many bits does a spike convey?"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="08">
<summary>Computational Neuroscience <span>08 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/" aria-current="page"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

In the timing example, a spike within 40 ms predicts which of two stimuli occurred on fourteen of sixteen trials. Does that mean the neuron transmits 0.875 bits? Accuracy counts correct decisions under one rule. Information measures the average change in uncertainty after observing a response. Its value also depends on how often each stimulus occurs.

## Uncertainty in bits

Let a discrete stimulus $S$ have probabilities $p(s)$. The **surprisal** of observing $s$ is $-\log_2 p(s)$. Independent events have multiplicative probabilities, so their surprisals add. A one-in-eight outcome contributes three bits. A certain event contributes zero. The **entropy** is the expectation of surprisal.<sup>[1](#ref-1)</sup>

$$
H(S)=-\sum_s p(s)\log_2 p(s).
$$

Use the limit $0\log_2 0=0$. Entropy is largest for a uniform distribution on a fixed alphabet. Two equally probable stimuli give one bit. If one occurs on 90% of trials, the uncertainty falls to about $0.469$ bits. A classifier that always chooses the frequent stimulus achieves 90% accuracy before recording a single spike.

Write $H_b(p)$ for binary entropy with probabilities $p$ and $1-p$. A response $R$ can itself have high entropy. For example, a neuron that spikes independently with probability one half in every trial has one bit of response entropy. None of this variability distinguishes stimuli.

## Information shared with a response

After observing $R=r$, the distribution over stimuli becomes $p(s\mid r)$. Compute its entropy and average over responses to obtain **conditional entropy** $H(S\mid R)$. **Mutual information** is the reduction in uncertainty on average.<sup>[1](#ref-1)</sup>

$$
I(S;R)=H(S)-H(S\mid R).
$$

By writing joint probabilities as products of conditional and marginal probabilities, the same quantity is

$$
I(S;R)=H(R)-H(R\mid S).
$$

The second form suggests an experiment. Estimate response diversity across the full stimulus ensemble. Subtract the average diversity remaining when the same stimulus is repeated. This residual is sometimes called noise entropy. It includes variation from any unobserved variable, such as movement, as well as stochastic neural events.

<details>
<summary>Why is the average nonnegative?</summary>

Expand the difference as the average over $r$ of $D_{\rm KL}(p(S\mid r)\Vert p(S))$. The Kullback–Leibler divergence between distributions $P$ and $Q$ is $\sum_s P(s)\log_2(P(s)/Q(s))$. Jensen's inequality applied to $-\log$ gives a nonnegative value, with equality for identical distributions. An individual response can increase uncertainty. Averaging over all outcomes gives a nonnegative reduction.

</details>

## A noisy binary response

Label the stimuli 0 and 1 with $P(S=1)=p$. A channel reports the correct label with probability $1-\varepsilon$ and flips it with probability $\varepsilon$, independently of the label. This **binary symmetric channel** is a deliberately small model of detection errors. The response probability is

$$
q=P(R=1)=\varepsilon+p(1-2\varepsilon).
$$

Both stimulus conditions give the same conditional response entropy $H_b(\varepsilon)$. Consequently,

$$
I(S;R)=H_b(q)-H_b(\varepsilon).
$$

<figure class="cn-figure" data-figure="08-information-theory"><picture><img src="/computational-neuroscience/figures/08-information-theory.svg" alt="Mutual information is maximal at zero and certain inversion, and falls to zero when the flip probability is one half."></picture></figure>

*Figure 1. The curve varies the flip probability at a fixed stimulus prior. The marked point shows one calculation in bits per trial.*

<div data-cn-labs data-pagefind-ignore></div>

At equal priors and $\varepsilon=0.1$, the output is balanced and $I=1-H_b(0.1)\approx0.531$ bits. At $\varepsilon=0.5$ both inputs generate the same response distribution, so information vanishes. At $\varepsilon=1$ every response is reversed. An observer who knows the mapping can invert it perfectly. A decoder that takes the label literally is wrong every time.

Now keep the error at 10% and change $p$ to $0.1$. Then $q=0.18$ and $I\approx0.211$ bits. The probability of reporting the correct input remains 90%. The two experiments began with different uncertainties. The maximum mutual information over input distributions is the **channel capacity**. Here balanced inputs achieve it because they maximise $H_b(q)$.

## Revisit the spike raster

For the sixteen trials in Lesson 04, define $R=1$ if an early spike occurs and $S=1$ for stimulus A. Treat the observed frequencies as a distribution for this calculation. There are seven correct and one incorrect response for each label. Thus $p=0.5$ and $\varepsilon=1/8$. The empirical information is $1-H_b(1/8)\approx0.456$ bits per trial.

The total 100 ms count is always two and has zero entropy. It cannot distinguish the stimuli. Both early detection and total counting are functions of the complete train. The **data-processing inequality** states that if $S\to R\to D$ and the downstream operation uses only $R$, then $I(S;D)\leq I(S;R)$. A new representation can make information easier for a restricted decoder to use while discarding other distinctions.<sup>[1](#ref-1)</sup>

## Populations can share or hide information

Suppose two neurons both copy a fair stimulus bit exactly. Each conveys one bit and the pair jointly conveys one. Adding their individual information double-counts the same distinction. This example exhibits **redundancy**.

For the opposite extreme, draw an independent fair bit $U$. Set the first response to $U$ and the second to $U\oplus S$, where $\oplus$ means exclusive OR. Each response alone is independent of $S$. Together they determine it because applying exclusive OR again cancels $U$. This is pure **synergy** in a two-response example. A linear decision boundary on the two binary coordinates cannot separate the two parity classes. Joint information is available to a suitable nonlinear readout.

## Estimation has a sample cost

Divide 100 ms into twenty 5 ms bins and record whether each contains a spike. There are $2^{20}$ possible words. With few repetitions most are unseen. Estimating entropy by plugging observed frequencies into its formula tends to underestimate diversity. Conditional histograms often have even fewer samples, producing spurious positive information when the two entropy estimates are subtracted.<sup>[2](#ref-2)</sup>

A severe example uses a different response word on every trial. In the empirical table, each observed word identifies exactly one stimulus. Estimated conditional stimulus entropy is zero even if the words were random. Shuffle stimulus labels while respecting the experimental blocks, compare estimates over increasing sample sizes and report sensitivity to bin width. A shuffled baseline diagnoses bias but cannot guarantee an unbiased correction.

Strong and colleagues analysed spike words from the motion-sensitive H1 neuron in the fly visual system. Repeated motion allowed them to estimate response variability at matched stimulus times. They examined finite-sample and word-duration effects to estimate information per unit time.<sup>[3](#ref-3)</sup> Dividing a short-window estimate by duration can be misleading when successive windows carry overlapping information.

An **efficient coding** hypothesis must specify which stimulus distribution, constraints and objective matter. Maximising bits per spike under an energy constraint can favour a different code from maximising bits per second under a latency constraint. Information alone assigns no special value to a rare but behaviourally urgent event.

## Summary

Mutual information compares uncertainty before and after observing a response. It depends on the stimulus distribution and the whole conditional response distribution. Timing and cell identity can reveal distinctions lost by pooling. Rare response patterns make empirical estimates fragile, so check sampling before interpreting bits.

## Active recall

<details>
<summary>1. A neuron fires randomly on half of all trials, independently of the stimulus. What are its response entropy and information?</summary>

The binary response entropy is one bit. Conditional response entropy is also one bit. Their difference is zero.

</details>

<details>
<summary>2. With balanced stimuli and a flip probability of 0.9, why is information positive?</summary>

Inverting the output reduces the error to 0.1. The channel carries $1-H_b(0.9)\approx0.531$ bits, just as at 0.1.

</details>

<details>
<summary>3. Can a neuron convey more than one bit about a binary stimulus by firing ten spikes?</summary>

No. Information is bounded by stimulus entropy, at most one bit here. The spike train may carry other information about unmodelled variables.

</details>

<details>
<summary>4. Why does a pair of individually uninformative cells sometimes yield perfect decoding?</summary>

Their joint relationship can depend on the stimulus while both marginal distributions stay fixed. In the parity example, equality of the responses signals zero and inequality signals one.

</details>

<details>
<summary>5. A finer bin size doubles estimated information on the same small dataset. What should be checked first?</summary>

Count occupied and repeated words. Examine a label-shuffled control, vary sample size and verify held-out predictive performance. Finer bins increase the number of patterns and can magnify estimation bias.

</details>

## References

1. <a id="ref-1"></a>Polyanskiy Y. [Information measures, entropy and mutual information](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/). *Information Theory*, 6.441, chapters 1–3. MIT OpenCourseWare, 2016.
2. <a id="ref-2"></a>Panzeri S, Senatore R, Montemurro MA, Petersen RS. [Correcting for the sampling bias problem in spike train information measures (PDF)](https://www.hms.harvard.edu/bss/neuro/bornlab/nb204/statistics/panzeri-etal-petersen-information-jnp2007.pdf). *Journal of Neurophysiology* 98, 1064–1072 (2007).
3. <a id="ref-3"></a>Strong SP, Koberle R, de Ruyter van Steveninck RR, Bialek W. [Entropy and information in neural spike trains (PDF)](https://www.princeton.edu/~wbialek/our_papers/strong%2Bal_98a.pdf). *Physical Review Letters* 80, 197–200 (1998).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
