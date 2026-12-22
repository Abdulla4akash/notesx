---
subject: "Self Learning"
chapter: 15
title: "Modern Computational Neuroscience — What would falsify a neural model?"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="15">
<summary>Computational Neuroscience <span>15 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/" aria-current="page"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

A decoder identifies which visual stimulus a mouse saw from activity recorded during a choice. It works on new trials. Has the experiment identified a visual representation? The answer depends on what else predicted the label, which trials were held out and whether the proposed mechanism makes a distinct prediction when the task changes.

## Define the experiment before the model

Consider a mouse judging a visual stimulus and turning a wheel. Record spike times, stimulus onset and contrast, wheel motion, facial movement and outcome on a common clock. A **unit** is a cluster of electrical events assigned to a putative neuron by spike sorting. A recording channel can detect several neurons, and one neuron can appear on several channels. Check waveform stability, refractory-period violations and isolation before interpreting events as one cell’s output.

The International Brain Laboratory's 2025 brain-wide map pooled recordings from 139 mice across 12 laboratories. Its release reports 621,733 sorted units, of which 75,708 met the stated good-quality criteria. The data guide describes the selection and access procedure. These units span many recordings. Treating them as one simultaneously observed population would invent trial-by-trial relationships that were never measured.<sup>[1](#ref-1)</sup>

## What the instruments measure

The project used **Neuropixels** probes. These silicon shanks carry closely spaced electrodes that measure extracellular voltage, the electrical potential outside cells. An action potential produces a brief waveform on nearby contacts. Its shape across contacts helps separate units. The original probe described by Jun and colleagues could record 384 channels simultaneously from a larger set of sites. The number of channels is a hardware specification. The number of well-isolated cells depends on the recording.<sup>[2](#ref-2)</sup>

**Calcium imaging** measures a different signal. A fluorescent indicator changes brightness when it binds calcium. Spiking can raise intracellular calcium, but both calcium clearance and indicator kinetics shape the trace. In mouse visual cortex, Huang and colleagues compared fluorescence with simultaneous electrical recordings. Under conditions typical of population imaging, their inference methods missed many isolated spikes.<sup>[3](#ref-3)</sup>

This matters for model comparison. To predict fluorescence from a spiking model, include a calcium and indicator response in the observation model. A slow fluorescence transient can otherwise look like prolonged neural firing. Comparing inferred spike timing at millisecond resolution would require independent evidence that the measurement supports that precision.

## Specify the target

Choose a scientific target. An **encoding** question asks how well a stimulus and preceding behaviour predict a unit's next spike count. A **decoding** question asks how well activity predicts the stimulus or future action. A **causal** question asks what happens to behaviour if a circuit is perturbed. The same data can support different answers to the first two while leaving the third open.

For a concrete analysis, define a 100 ms window after stimulus onset and report how often movement begins within it. Use only information available by the stated prediction time. A smoothing kernel centred on a sample can import future activity. A decoder advertised as predicting movement before onset must exclude that leakage.

## A competing explanation

Musall and colleagues measured neural activity and movements in task-performing mice. Movements outside the instructed response accounted for substantial cortical activity, and some aligned systematically with trial events. Neurons with similar trial averages could have different relationships to movement on individual trials.<sup>[4](#ref-4)</sup>

Suppose a stimulus usually evokes a particular turn. A neuron responsive only to the turn then predicts the stimulus. Randomly splitting trials preserves the association. Generalisation to another trial from the same distribution is real, yet the interpretation as direct visual tuning is underdetermined.

Use a synthetic example with balanced signs $S,M\in\{-1,+1\}$ for stimulus and movement. Both have mean zero and variance one. Write $\rho=\mathbb E[SM]$. The probability of matching signs is $(1+\rho)/2$. Generate a centred continuous neural response

$$
Y=M+\epsilon,
$$

where noise is independent, has zero mean and variance $\nu$. There is no direct stimulus term in this constructed response. Train a linear stimulus-only model at $\rho_{\rm train}=0.8$. With abundant training data its least-squares coefficient is $\mathbb E[SY]/\mathbb E[S^2]=0.8$. Freeze the prediction $\hat Y=0.8S$.

## Test under a changed association

Measure performance with the population coefficient of determination against the zero-mean baseline.

$$
R^2=1-\frac{\mathbb E[(Y-\hat Y)^2]}{\mathrm{Var}(Y)}.
$$

On a test distribution with correlation $\rho$, the residual variance is $1+\nu+0.64-1.6\rho$. Therefore the stimulus-only score is

$$
R_S^2=\frac{1.6\rho-0.64}{1+\nu}.
$$

A movement model $\hat Y=M$ has score $R_M^2=1/(1+\nu)$ throughout this manipulation.

<figure class="cn-figure" data-figure="15-modern-computational-neuroscience"><picture><img src="/computational-neuroscience/figures/15-modern-computational-neuroscience.svg" alt="The stimulus model loses predictive accuracy as movement decouples from stimulus. The movement model stays at the same score."></picture></figure>

*Figure 1. Exact population scores for synthetic data. Training correlation stays at 0.8. Vary the test association and noise variance without refitting either model.*

<div data-cn-labs data-pagefind-ignore></div>

At $\nu=0.25$ the stimulus predictor scores $0.512$ on fresh trials from the training distribution. Decouple movement from stimulus so $\rho=0$. Its score falls to $-0.512$. Predicting the mean now wins. The movement model retains $0.8$. A negative test score is possible because predictions were fixed elsewhere.

This comparison tests transport to a deliberately altered association. In an animal, counterbalance the mapping between stimulus and required action across blocks. Record whether the animal learned both mappings and match contrast and reward statistics. A mapping reversal can itself change neural strategy, so model the block context as a competing explanation.

<details>
<summary>Why can correlation and explained variance disagree?</summary>

For noiseless $Y=M$, the prediction $3M$ has Pearson correlation one with $Y$. Yet its squared error is four times the variance of $Y$, so $R^2=-3$. Correlation ignores positive rescaling and shifts. Calibrate the readout on training data if absolute amplitude matters. Calibrating on the test set changes the evaluation.

</details>

## What a population trajectory represents

Stack simultaneous responses in a matrix with observations as rows and neurons as columns. **Principal component analysis** finds orthogonal directions of maximum variance in the centred training matrix. Projecting a trial through these directions yields a low-dimensional trajectory. Large movement-related variation can dominate these axes even when a smaller component predicts sensory discrimination.<sup>[5](#ref-5)</sup>

A **latent dynamical model** posits a hidden state $\mathbf z_t$, a transition rule and an observation model. A linear example is

$$
\mathbf z_{t+1}=A\mathbf z_t+\mathbf u_t,
$$

$$
\mathbf y_t=C\mathbf z_t+\boldsymbol\epsilon_t.
$$

The coordinates are not unique. For any invertible $T$, let $\mathbf z'_t=T\mathbf z_t$. Replace $A$ by $TAT^{-1}$, $C$ by $CT^{-1}$ and the input by $T\mathbf u_t$. Transform the initial state and any state noise consistently. The observations remain identical. A named axis such as “decision variable” needs an independent constraint. Eigenvalues of the transition matrix survive this change of coordinates.

A low-dimensional loop can arise from autonomous dynamics, a repeated sequence of inputs or averaging trials with different time courses. Test the model’s forecast on uninterrupted held-out trials. Perturb the proposed state and compare the predicted recovery path with the observed one.

## Compare artificial and biological representations

Yamins and colleagues trained hierarchical models for object recognition and used their features to predict responses in macaque visual cortex. Performance on the recognition task was related to neural predictivity, with different stages providing useful predictions for different cortical areas.<sup>[6](#ref-6)</sup>

To compare two candidate networks, freeze their features, use identical images and fit a regularised readout from each feature space to neural responses. Include a simpler baseline such as local contrast filters. Select layer and regularisation on validation images. Hold out whole object identities if the claim concerns new objects. Holding out only new views of familiar objects tests a narrower claim.

**Representational similarity analysis** compares a matrix of pairwise dissimilarities between population responses with the corresponding matrix for a model.<sup>[7](#ref-7)</sup> Use the same stimuli in both matrices. Equal Euclidean distances survive rotation and translation, so a match cannot establish neuron-to-unit correspondence. Predictive agreement can constrain a representation while leaving its learning rule, recurrence and biological wiring unresolved.

## Build a defensible evaluation

1. **Split by the claimed generalisation.** Hold out trials for repeatability, sessions for recording drift, animals for population transfer and laboratories for protocol transfer. Fit normalisation, feature selection and dimensionality reduction inside each training split. Use inner validation for hyperparameters and an untouched outer test for reporting.<sup>[8](#ref-8)</sup>
2. **Match the observation model.** For spike counts, compare held-out log likelihood with a rate baseline and inspect residual dispersion. For continuous responses, report calibrated error as well as correlation. Separate each predictor's contribution by refitting a model without it.
3. **Quantify reliability.** Repeated presentations estimate trial variability. In the additive example the best predictor of the repeatable component explains only $1/(1+\nu)$ of single-trial variance. This **noise ceiling** depends on the observation, trial averaging and available inputs. Report how it was estimated.<sup>[9](#ref-9)</sup>
4. **Respect dependence.** Thousands of cells in one animal do not supply thousands of independent animals. Report per-animal effects and uncertainty using the sampling structure. Preserve trial blocks when constructing a shuffled control.
5. **Make the analysis reproducible.** Record the dataset release, inclusion criteria, event alignment, exclusions, split identifiers, software versions and random seeds. Save test predictions alongside aggregate scores. Include failures and checks against a constant or shuffled predictor.

## Test a causal prediction

Suppose a model claims that a particular cortical area supplies early sensory evidence to a downstream accumulator. It predicts that suppressing the area briefly during evidence arrival should reduce the effect of a simultaneous visual pulse on choice. The same intervention after commitment should have a smaller sensory effect.

Randomise intervention timing and include light-only controls. Verify suppression locally, measure movement onset and test downstream evidence sensitivity. A selective deficit in movement execution would challenge the sensory account. A null result with effective suppression constrains necessity under those conditions, while redundant pathways could still compensate. The useful outcome is a prediction that distinguishes explanations that fitted the original data equally well.

## Summary

Define the target and the independent unit of evidence. Compare sensory, behavioural and joint models on a split that tests the intended claim. Account for noise and non-unique representations. A changed task or timed perturbation can separate mechanisms that ordinary held-out prediction leaves indistinguishable.

## Active recall

<details>
<summary>1. Why can a stimulus decoder generalise across random trials while relying entirely on movement?</summary>

The stimulus–movement association persists in both splits. Movement-responsive activity then predicts the label. Counterbalance the action mapping and test transfer without retraining the original decoder.

</details>

<details>
<summary>2. At what test correlation does the frozen stimulus predictor tie the mean baseline?</summary>

Set $1.6\rho-0.64=0$, giving $\rho=0.4$. Noise variance changes the score magnitude but leaves this crossing unchanged for finite variance.

</details>

<details>
<summary>3. If two latent models differ by an invertible change of basis, what can be compared?</summary>

They have identical predicted observations after consistent transformation. Compare invariant quantities such as eigenvalues, or use independently measured inputs and interventions to anchor particular coordinates.

</details>

<details>
<summary>4. Why should a model layer be chosen inside the training procedure?</summary>

Searching layers on the final test set selects positive noise fluctuations. Use validation data for layer selection, then evaluate the frozen choice once on independent examples.

</details>

<details>
<summary>5. A perturbation lowers accuracy and slows movement. Does that isolate a sensory mechanism?</summary>

No. The effect could arise during sensory encoding, accumulation, movement or a change in arousal. Vary timing, verify the neural effect and compare sensitivity to evidence with motor performance under matched demands.

</details>

## References

1. <a id="ref-1"></a>International Brain Laboratory et al. [A brain-wide map of neural activity during complex behaviour](https://www.nature.com/articles/s41586-025-09235-0). *Nature* 645, 177–191 (2025). [Brain Wide Map release and quality criteria](https://docs.internationalbrainlab.org/notebooks_external/2025_data_release_brainwidemap.html).
2. <a id="ref-2"></a>Jun JJ et al. [Fully integrated silicon probes for high-density recording of neural activity](https://www.nature.com/articles/nature24636). *Nature* 551, 232–236 (2017).
3. <a id="ref-3"></a>Huang L et al. [Relationship between simultaneously recorded spiking activity and fluorescence signal in GCaMP6 transgenic mice (PDF)](https://cdn.elifesciences.org/articles/51675/elife-51675-v1.pdf). *eLife* 10, e51675 (2021).
4. <a id="ref-4"></a>Musall S, Kaufman MT, Juavinett AL, Gluf S, Churchland AK. [Single-trial neural dynamics are dominated by richly varied movements](https://www.nature.com/articles/s41593-019-0502-4). *Nature Neuroscience* 22, 1677–1686 (2019).
5. <a id="ref-5"></a>Cunningham JP, Yu BM. [Dimensionality reduction for large-scale neural recordings](https://www.nature.com/articles/nn.3776). *Nature Neuroscience* 17, 1500–1509 (2014).
6. <a id="ref-6"></a>Yamins DLK et al. [Performance-optimized hierarchical models predict neural responses in higher visual cortex (PDF)](https://www.cs.jhu.edu/~ayuille1/courses/Stat271-Fall15/PNAS-2014-Yamins-8619-24.pdf). *Proceedings of the National Academy of Sciences* 111, 8619–8624 (2014).
7. <a id="ref-7"></a>Kriegeskorte N, Mur M, Bandettini P. [Representational similarity analysis. Connecting the branches of systems neuroscience](https://pmc.ncbi.nlm.nih.gov/articles/PMC2605405/). *Frontiers in Systems Neuroscience* 2, 4 (2008).
8. <a id="ref-8"></a>Varoquaux G et al. [Assessing and tuning brain decoders. Cross-validation, caveats, and guidelines](https://arxiv.org/abs/1606.05201). *NeuroImage* 145, 166–179 (2017).
9. <a id="ref-9"></a>Schoppe O, Harper NS, Willmore BDB, King AJ, Schnupp JWH. [Measuring the performance of neural models](https://www.frontiersin.org/journals/computational-neuroscience/articles/10.3389/fncom.2016.00010/full). *Frontiers in Computational Neuroscience* 10, 10 (2016).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
