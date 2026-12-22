---
subject: "Self Learning"
chapter: 10
title: "Bayesian Neuroscience — How much should vision outweigh touch?"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="10">
<summary>Computational Neuroscience <span>10 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/" aria-current="page"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

An object looks 48 mm tall but feels 54 mm tall. A simple average gives 51 mm. If repeated visual measurements vary half as much in standard deviation as touch measurements, an observer minimising squared error under a particular noise model should report 49.2 mm. We can derive this prediction and design a test that could reject it.

## Invert the observation process

Let $x$ be the unknown physical height. **Haptic** information comes from touch and the sensed positions of the hand and fingers. Write $v$ and $h$ for internal visual and haptic measurements. Even with the same object, repeated presentations can produce different values because the sensory pathways are noisy.

A **generative model** specifies how the latent quantity $x$ produces observations. The **prior** $p(x)$ describes uncertainty before the current measurements. The **likelihood** is the observation density evaluated at the measured values, considered as a function of $x$. The **posterior** is the updated density over $x$.<sup>[1](#ref-1)</sup>

$$
p(x\mid v,h)=\frac{p(v,h\mid x)p(x)}{p(v,h)}.
$$

The denominator integrates the numerator over possible heights. It normalises the posterior and depends on the observations. It is constant across candidate heights within a trial. A likelihood may be compared across heights without first normalising it over height.

A posterior is a distribution. To make a report $a$, specify a **loss** $L(a,x)$ and minimise its posterior expectation. Squared error selects the posterior mean, absolute error selects a median, and exact classification under zero–one loss selects the most probable discrete class. Different actions can follow from the same beliefs.

## Combine independent measurements

Assume both signals concern the same object, are unbiased and have independent Gaussian errors conditional on $x$.

$$
v\mid x\sim\mathcal N(x,\sigma_v^2),
$$

$$
h\mid x\sim\mathcal N(x,\sigma_h^2).
$$

Start with a prior approximately flat across the plausible range. Maximising the posterior is equivalent to minimising the sum of the two squared residuals weighted by inverse variance. Define **precision** $\lambda_j=1/\sigma_j^2$. For independent observations the precisions add.<sup>[1](#ref-1), [2](#ref-2)</sup>

$$
\lambda_*=\lambda_v+\lambda_h,
$$

$$
\mu_*=\frac{\lambda_v v+\lambda_h h}{\lambda_*}.
$$

The posterior is Gaussian with mean $\mu_*$ and variance $1/\lambda_*$. The mode and mean coincide here. The fraction of visual influence is $w_v=\lambda_v/\lambda_*$. If a measurement becomes very noisy, its precision and weight tend to zero.

<details>
<summary>Where do the weights come from?</summary>

Take twice the negative log likelihood, dropping constants. Expand $\lambda_v(x-v)^2+\lambda_h(x-h)^2$. The coefficient of $x^2$ is $\lambda_*$. The linear term is $-2x(\lambda_vv+\lambda_hh)$. Completing the square gives $\lambda_*(x-\mu_*)^2$ plus a constant independent of height. For squared loss, the posterior risk is $\mathrm{Var}(x\mid v,h)+(a-\mu_*)^2$, so the best report is $\mu_*$.

</details>

## A conflict between cues

<figure class="cn-figure" data-figure="10-bayesian-neuroscience"><picture><img src="/computational-neuroscience/figures/10-bayesian-neuroscience.svg" alt="Two likelihoods centred at 48 and 54 millimetres combine into a narrower Gaussian near 49.2 millimetres."></picture></figure>

*Figure 1. Visual and haptic likelihoods shown with unit area over height, alongside the normalised posterior under a flat prior. The curve heights are densities.*

<div data-cn-labs data-pagefind-ignore></div>

At $\sigma_v=2\,\mathrm{mm}$ and $\sigma_h=4\,\mathrm{mm}$ the precisions are $0.25$ and $0.0625\,\mathrm{mm}^{-2}$. Vision receives four times the weight of touch, giving $0.8(48)+0.2(54)=49.2\,\mathrm{mm}$. The posterior standard deviation is $\sqrt{3.2}\approx1.79\,\mathrm{mm}$, smaller than either individual standard deviation.

Increase visual noise to $4\,\mathrm{mm}$. The expected report becomes 51 mm and the posterior standard deviation grows to $2.83\,\mathrm{mm}$. Raising visual noise further transfers dominance to touch. The movement of the mean and the change in precision are two predictions of one model.

Consider a different task with a learned Gaussian prior of mean 52 mm and standard deviation 3 mm. Add its precision $1/9$ to the denominator and $52/9$ to the numerator of the original estimate. The predicted report moves from $49.2$ to about $49.93\,\mathrm{mm}$. Prior knowledge exerts more relative influence when both cues are unreliable.

## When two cues share noise

Conditional independence is a claim about measurement errors given the object. The raw signals can be strongly correlated across differently sized objects even when their errors are independent. Estimate the residual covariance at fixed heights.

For a linear unbiased estimate $wv+(1-w)h$ with error covariance $c$, expanding its variance gives

$$
w^2\sigma_v^2+(1-w)^2\sigma_h^2+2w(1-w)c.
$$

Differentiation gives the minimum-variance visual weight when the measurements have nonzero difference variance.

$$
w=\frac{\sigma_h^2-c}{\sigma_v^2+\sigma_h^2-2c}.
$$

For equal noise variance $\sigma^2$ and correlation $\rho<1$, equal weighting gives variance $\sigma^2(1+\rho)/2$. Independent measurements halve variance. At $\rho=0.8$ the factor is $0.9$. Repeating nearly the same noise twice gives little benefit. Treating those cues as independent makes the inferred posterior too narrow.

Another failure arises when vision and touch may concern different objects. Introduce a hidden common-cause variable. A model can average a fused estimate and a separate-cue estimate according to their posterior causal probabilities. This hypothesis predicts less fusion at very large conflicts. The fixed Gaussian fusion model predicts a straight line in conflict size.

Körding and colleagues tested causal inference in human audiovisual localisation. Their model predicted nonlinear integration when participants had to infer whether a light and a sound arose from one source. That result motivates a separate test with large visual–haptic conflicts. It does not establish that both tasks use identical parameters.<sup>[4](#ref-4)</sup>

## Test the observer

Ernst and Banks measured human judgements of object height using vision, touch and both together. They varied the uncertainty in visual information and introduced small discrepancies between cues. The observed weighting and discrimination performance were close to the predictions of a reliability-based combination model under those task conditions.<sup>[2](#ref-2)</sup>

A rigorous comparison begins with single-cue trials. Fit **psychometric functions**, curves relating physical differences to the probability of choosing one stimulus. Estimate each cue's noise with an explicit model of the comparison. For two independent measurements with equal variance, their difference has twice that variance. Ignoring the comparison noise miscalibrates the absolute uncertainty.

Then freeze those estimates. On new combined trials, shift vision by a known amount while holding touch fixed. The slope of reported height against visual shift should equal $w_v$. Compare this to a fixed-weight rule and test predicted variability too. A model free to refit both weights at every noise level loses much of its predictive force.

## What could a neural circuit represent?

For a Gaussian likelihood, the information needed for fusion can be written as the pair $(\lambda,\lambda v)$. Independent streams contribute additively to both quantities. A circuit could sum these signals and divide one total by the other. A **probabilistic population code** is a hypothesis that a pattern of neural activity carries a distribution over a stimulus in a form usable by downstream cells.<sup>[3](#ref-3)</sup>

Decoding uncertainty from a population is a first test. A stronger one perturbs the proposed reliability signal while leaving stimulus evidence as unchanged as possible. The model predicts both a shift in cue weight and a change in combined uncertainty. A network trained directly on squared prediction error can approximate the same mean without explicitly storing a posterior. Behavioural agreement alone leaves those implementations unresolved.

## Summary

A generative model, prior and loss jointly determine a report. Independent Gaussian cues combine by adding precisions. Shared noise limits the benefit. Measure uncertainty in separate trials, predict both bias and variance under conflict, and distinguish behavioural optimality from a proposed neural representation.

## Active recall

<details>
<summary>1. If one cue has one third the standard deviation of the other, what weight does it receive under independence?</summary>

Its precision is nine times as high. The normalised weight is $9/(9+1)=0.9$.

</details>

<details>
<summary>2. Why can two precise cues yield a misleadingly narrow posterior?</summary>

Their errors may share a source. Ignoring positive conditional correlation counts some of the same evidence twice. The common-cause and unbiasedness assumptions may also fail.

</details>

<details>
<summary>3. If the posterior is skewed, should a report minimise absolute error by using its mean?</summary>

An absolute-error report uses a posterior median. The mean minimises expected squared error. They can differ for a skewed distribution.

</details>

<details>
<summary>4. How can you distinguish fixed weights from precision weighting?</summary>

Measure each cue alone at several noise levels. Predict combined-cue conflict slopes without refitting. A fixed visual weight predicts the same slope when visual precision changes.

</details>

<details>
<summary>5. Does a decoded posterior prove that downstream cells use Bayesian inference?</summary>

No. The analyst may recover a distribution that the organism never uses. Identify a proposed neural operation and test a perturbation that changes the predicted use of uncertainty.

</details>

## References

1. <a id="ref-1"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Decoding](https://neuronaldynamics.epfl.ch/online/Ch11.S3.html). *Neuronal Dynamics*, §11.3. Cambridge University Press, 2014.
2. <a id="ref-2"></a>Ernst MO, Banks MS. [Humans integrate visual and haptic information in a statistically optimal fashion](https://www.nature.com/articles/415429a). *Nature* 415, 429–433 (2002). [Article PDF](https://www.columbia.edu/cu/cns/resources/ErnstBanks.pdf).
3. <a id="ref-3"></a>Pouget A, Dayan P, Zemel RS. [Inference and computation with population codes (PDF)](https://www.cs.cmu.edu/afs/cs/academic/class/15883-f23/readings/pouget-2003.pdf). *Annual Review of Neuroscience* 26, 381–410 (2003).
4. <a id="ref-4"></a>Körding KP et al. [Causal inference in multisensory perception](https://pmc.ncbi.nlm.nih.gov/articles/PMC1978520/). *PLOS ONE* 2, e943 (2007).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
