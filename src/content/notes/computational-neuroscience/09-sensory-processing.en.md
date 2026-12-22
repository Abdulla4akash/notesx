---
subject: "Self Learning"
chapter: 9
title: "Sensory Processing — Why a larger light can evoke fewer spikes"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="09">
<summary>Computational Neuroscience <span>09 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/" aria-current="page"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

A small bright disc centred on a retinal neuron’s preferred location increases its firing. Enlarge the disc without dimming its centre and firing can fall. A detector that simply counts absorbed photons would predict the opposite. The missing operation is a comparison between regions of the visual field.

## Convert light into current

The **retina** is a layered sheet of neural tissue at the back of the eye. Its photoreceptors, rods and cones, convert light into an electrical response. This conversion of physical energy into a cellular signal is **sensory transduction**. Rods support vision at low light levels. Cones support fine spatial vision and comparisons across wavelength ranges.<sup>[1](#ref-1)</sup>

In darkness, the signalling molecule cyclic GMP keeps channels open in the photoreceptor’s outer segment. Sodium and calcium enter, opposing potassium leaving elsewhere. The relatively depolarised cell continuously releases glutamate. Light activates a pigment and an intracellular cascade that lowers cyclic GMP. Channels close, inward current decreases and the photoreceptor hyperpolarises. Glutamate release falls. Light has reduced transmitter output.<sup>[1](#ref-1)</sup>

This first signal is **graded**. Its amplitude varies with stimulation. Bipolar cells relay it to retinal ganglion cells, whose axons send spikes along the optic nerve. Horizontal cells link neighbouring photoreceptor pathways. Amacrine cells shape transmission in the inner retina, including its timing. The signal has already passed through a circuit before it reaches the brain via the optic nerve.<sup>[1](#ref-1)</sup>

## Preserve or invert the sign

In the cone pathway, **OFF bipolar cells** have ion channels that glutamate opens. Less glutamate reduces their inward current. **ON bipolar cells** use a glutamate receptor coupled to a signalling pathway that closes cation channels. Reducing glutamate relieves this closure, so these cells depolarise when light increases. One transmitter change can therefore carry opposite signs in different targets.<sup>[1](#ref-1)</sup>

A **receptive field** describes which features of a stimulus influence a neuron's response. For a retinal ganglion cell, map it by presenting small spots at multiple positions and measuring changes from baseline. An ON-centre cell can increase firing to a brightness increment near the centre and decrease it to an increment in the surrounding region. OFF-centre cells show the opposite preference. Kuffler documented antagonistic regions in cat retinal recordings.<sup>[2](#ref-2)</sup>

Horizontal interactions contribute to surround effects, and additional circuitry can shape them. A spatial response map by itself cannot assign a unique synapse to each negative region. The same measured filter can arise from different combinations of excitation, inhibition and withdrawal of excitation.

## A filter for spatial contrast

Let $c(\mathbf r)$ be local contrast, the luminance difference from a uniform background divided by background luminance. Approximate an ON-centre receptive field by a narrow positive Gaussian minus a broad Gaussian. Let $r$ denote radial distance in degrees of visual angle. Define the unit-integral two-dimensional Gaussian

$$
G_\sigma(r)=\frac{e^{-r^2/(2\sigma^2)}}{2\pi\sigma^2}.
$$

The spatial filter is $K=G_{\sigma_c}-kG_{\sigma_s}$, with $\sigma_s>\sigma_c$ and surround strength $k\geq0$. The linear drive is the integral of $Kc$ over the visual field. Since each Gaussian integrates to one, uniform contrast gives a drive proportional to $1-k$. With $k=1$ the uniform component cancels exactly.

This **difference of Gaussians** is a descriptive approximation. Enroth-Cugell and Robson found approximately linear spatial summation in one class of cat retinal ganglion cells and marked nonlinearities in another. The difference model captured spatial sensitivity in the approximately linear class.<sup>[3](#ref-3)</sup>

## Grow a bright disc

Apply unit contrast within radius $R$ and zero outside. Define $A(R,\sigma)$ as the fraction of a Gaussian within the disc.

$$
A(R,\sigma)=1-e^{-R^2/(2\sigma^2)}.
$$

The drive is the centre fraction minus the weighted surround fraction.

$$
D(R)=A(R,\sigma_c)-kA(R,\sigma_s).
$$

<figure class="cn-figure" data-figure="09-sensory-processing"><picture><img src="/computational-neuroscience/figures/09-sensory-processing.svg" alt="The response to a growing disc rises to a maximum near 2.22 degrees and returns towards zero as the surround fills."></picture></figure>

*Figure 1. Illustrative ON-centre model with widths 1 and 3 degrees. The curve gives linear drive relative to background, before conversion into spikes.*

<div data-cn-labs data-pagefind-ignore></div>

At $R=2^\circ$ the disc covers about $86.5\%$ of the centre weight and $19.9\%$ of the surround weight. For equal total strengths, the net drive is $0.665$. It peaks near $2.22^\circ$. Increasing the radius further adds little centre drive while progressively recruiting the broad surround. A very large disc approaches uniform illumination.

Reduce $k$ to zero. The response now rises monotonically towards one. Increase it above one. A large field produces a negative drive, which could reduce an existing baseline firing rate. A spike rate itself cannot become negative. The model deliberately separates the signed filter output from the firing process.

<details>
<summary>Why does the response peak at a particular radius?</summary>

A thin ring of width $dr$ has area $2\pi r\,dr$. Integrating $2\pi rG_\sigma(r)$ from zero to $R$ yields $A$. Differentiation gives $D'(R)=2\pi R K(R)$. The best nonzero radius is where the added ring changes from net excitation to net suppression. For $k=1$, $\sigma_c=1$ and $\sigma_s=3$, solving $K(R)=0$ gives $R^2=(9/4)\ln9$ in squared degrees.

</details>

## Estimate a filter from spikes

Present a sequence of random contrast patterns. For each possible response time, stack the preceding pixels and time lags into a vector $\mathbf x$. A **linear–nonlinear model** predicts rate $\lambda=f(\mathbf w^\top\mathbf x+b)$, where $\mathbf w$ is a space–time filter, $b$ sets the operating point and $f$ enforces a nonnegative output. A Poisson observation model can then generate counts.<sup>[4](#ref-4)</sup>

The **spike-triggered average** takes the mean stimulus history preceding a spike and subtracts the overall mean history. For zero-mean isotropic Gaussian stimuli and a single filter, components orthogonal to the filter are independent of its projection. Their conditional averages vanish. The remaining vector points along the filter axis when the response has a nonzero first moment along that axis.<sup>[4](#ref-4)</sup>

Two failure modes are instructive. Correlated pixels can blur the estimate, because neighbouring features accompany the one that drives the cell. Whitening or an explicit covariance correction helps under the Gaussian model. An even nonlinearity such as $f(z)=z^2$ with zero bias responds to both signs equally. The average can vanish despite strong selectivity. Compare spike-triggered covariance with stimulus covariance, then evaluate on held-out patterns.

## Gain depends on context

A fixed filter cannot explain every change in sensitivity. **Adaptation** changes responses according to recent stimulus statistics. **Divisive normalisation** models gain by dividing a local drive by a constant plus pooled activity. For nonnegative channel drives $a_j$ and nonnegative pooling weights $v_j$, one example uses squared activity in the numerator and denominator.<sup>[5](#ref-5)</sup>

$$
r_i=r_{\max}\frac{a_i^2}{\sigma^2+\sum_j v_j a_j^2}.
$$

Here $\sigma$ sets a gain scale unrelated to receptive-field width. If the preferred and neighbouring drives both equal one, both weights equal one and $\sigma=1$, the preferred response is $r_{\max}/3$. Removing the neighbour raises it to $r_{\max}/2$. Test this mechanism by varying the neighbour while holding the preferred pattern fixed.

Convolutional networks reuse filters across positions and combine them with nonlinearities. A bank of translated receptive fields shares that mathematical structure. Biological spatial resolution varies across the retina, response history matters and distinct cell types sample the same location. A single translation-invariant layer omits these differences.

## Summary

Light reduces photoreceptor glutamate release. Different receptors split that signal into ON and OFF pathways. A centre–surround filter compares weighted regions, so a larger spot can evoke a smaller response. Estimate filters under controlled statistics, test their nonlinearities and distinguish additive surround effects from changes in gain.

## Active recall

<details>
<summary>1. Why can light depolarise an ON bipolar cell while hyperpolarising its upstream cone?</summary>

Light reduces cone glutamate release. In the ON pathway this relieves receptor-mediated closure of cation channels. Inward current increases and the bipolar cell depolarises.

</details>

<details>
<summary>2. What happens to the large-disc response when the integrated surround strength is 0.7?</summary>

Both Gaussian fractions approach one, leaving $1-0.7=0.3$ units of positive drive for unit contrast.

</details>

<details>
<summary>3. What determines whether adding the next thin ring raises firing in a monotone model?</summary>

The sign of $K(R)$ determines the marginal drive for positive contrast. A strictly increasing output function preserves that sign unless the cell is effectively saturated.

</details>

<details>
<summary>4. A responsive cell has a near-zero spike-triggered average under white Gaussian stimulation. Is it unselective?</summary>

It may respond equally to opposite projections. Compare conditional second moments or fit a nonlinear model, then test its predictions on independent stimuli.

</details>

<details>
<summary>5. How would you distinguish a constant subtractive surround from divisive gain control?</summary>

Measure the centre response across several contrasts with and without a fixed surround. Subtraction predicts an offset in linear drive. Division predicts a change in sensitivity that depends on the pooled denominator. Fit the same output nonlinearity in both comparisons.

</details>

## References

1. <a id="ref-1"></a>Henley C. [Vision, the retina](https://openbooks.lib.msu.edu/neuroscience/chapter/vision-the-retina/). *Foundations of Neuroscience*. Michigan State University, 2021.
2. <a id="ref-2"></a>Kuffler SW. [Discharge patterns and functional organization of mammalian retina (PDF)](https://snastase.github.io/files/Kuffler_1953.pdf). *Journal of Neurophysiology* 16, 37–68 (1953).
3. <a id="ref-3"></a>Enroth-Cugell C, Robson JG. [The contrast sensitivity of retinal ganglion cells of the cat (PDF)](https://www.cns.nyu.edu/~tony/vns/readings/enroth-cugell-robson-1966.pdf). *Journal of Physiology* 187, 517–552 (1966).
4. <a id="ref-4"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Receptive fields and linear–nonlinear Poisson models](https://neuronaldynamics.epfl.ch/online/Ch11.S2.html). *Neuronal Dynamics*, §11.2. Cambridge University Press, 2014.
5. <a id="ref-5"></a>Carandini M, Heeger DJ. [Normalization as a canonical neural computation (PDF)](https://www.cns.nyu.edu/heegerlab/content/publications/Carandini-NRN2012.pdf). *Nature Reviews Neuroscience* 13, 51–62 (2012).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
