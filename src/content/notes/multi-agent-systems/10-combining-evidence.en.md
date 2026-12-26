---
subject: "Self Learning"
chapter: 10
title: "Combining Evidence — When should the minority win?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="10">
<summary>Multi-Agent Systems <span>10 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/" aria-current="page"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Three inspectors report on a cracked tile. Two cameras classify it as cracked. A specialist reading a separate scan disagrees. The two cameras each classify six out of ten comparable tiles correctly. The specialist gets nine out of ten right. A maintenance agent orders a replacement by majority vote. A second agent asks how often this precise pattern would appear if the tile were intact.

## From probability to weight

Let $Y=1$ mean a crack and let the prior $\pi=P(Y=1)$ describe the inspection population before these reports arrive. **Odds** compare the probabilities of the two states. At a prior of one quarter the odds are one to three. A signal $a$ has **likelihood ratio** $L=P(a\mid Y=1)/P(a\mid Y=0)$. Bayes' rule for each state uses the same denominator $P(a)$. Dividing cancels it.

$$
\frac{P(Y=1\mid a)}{P(Y=0\mid a)}=\frac{\pi}{1-\pi}L.
$$

An observation twice as likely under a crack doubles the odds. It moves a prior of one quarter to two fifths. The same observation moves a prior of one half to two thirds. Probability changes depend on the starting point. The change in log odds is always $\log L$ for this fixed observation model.

Assume source $s$ reports the correct binary state with probability $r_s$ under either truth. A positive report contributes $\log[r_s/(1-r_s)]$. A negative report contributes its negative. A chance reader contributes zero. Below chance the sign reverses because the specified reader systematically favours the wrong state. Estimating this property on a handful of examples and reversing a real inspector would be risky.

The symmetry assumption does real work. An inspector who always says intact achieves 90% overall accuracy in a population with 10% cracked tiles. Its negative report has likelihood ratio one. Estimate separate error rates under each truth whenever possible. Dawid and Skene model observers with response probabilities conditional on the latent correct category. A confusion matrix supplies the relevant column for each hypothesis.<sup>[1](#ref-1)</sup>

## Adding independent reports

Assume conditional independence given each true state. This permits multiplication of the likelihoods in each row of the comparison. Let $b_s$ be one for a positive report and minus one for a negative report. Taking natural logarithms gives posterior log odds

$$
\ell=\log\frac{\pi}{1-\pi}+\sum_s b_s\log\frac{r_s}{1-r_s}.
$$

Recover probability with $1/(1+\exp(-\ell))$. Products become sums so the order of reading is irrelevant. Independence conditional on truth is usually the first doubtful assumption. Two different cameras can share a lighting fault even after conditioning on the presence of a crack. In that case the second increment must use its likelihood conditional on the first report.

## Experiment

<figure class="cn-figure" data-figure="10-combining-evidence"><picture><img src="/multi-agent-systems/figures/10-combining-evidence.svg" alt="The posterior probability of a crack falls as the dissenting inspector becomes more accurate, crossing the decision threshold."></picture></figure>

*Figure 1. Two positive reports at 60% and one negative at 90% yield a 20% probability of a crack from an even prior.*

<div data-cn-labs data-pagefind-ignore></div>

The illustrative model stores the three directions and their symmetric accuracies. It fixes the prior at one half and omits uncertainty about those accuracies. Each positive camera multiplies the odds by $0.6/0.4=1.5$. The specialist multiplies them by one ninth. Final odds are $2.25/9=0.25$, giving a probability of $0.25/1.25=0.2$. Under equal costs for the two mistakes, keep the tile.

As a cross-check, multiply the likelihoods directly. If cracked, the observed pattern has probability $0.6^2(0.1)=0.036$. If intact, it has probability $0.4^2(0.9)=0.144$. Their ratio again gives one quarter. To find the crossing, the specialist must exactly cancel odds of 2.25. Its break-even accuracy is $2.25/3.25$, about 69.2%. A vote cannot react to this change of reliability while the labels stay fixed.

If missing a crack costs ten times as much as replacing a sound tile, keeping it now costs two expected units against 0.8 for replacement. Both agents would replace it for quite different reasons. Agreement on an action at one price fails to identify the beliefs behind it.

## Do readers use the stated accuracy?

Guo and colleagues test hints on four-option questions with Qwen 3.5 2B and Gemma 4 E2B. They use nine declared accuracies on separate sets of 200 question–target pairs per model. Their source chooses uniformly among the three wrong options on failure. Thus the shift for the hinted answer should be $\log[3r/(1-r)]$ if the reader accepts the description and starts with its unhinted probabilities. Chance is one quarter.<sup>[2](#ref-2)</sup>

Raising declared correctness from 5% to 95% increases the benchmark shift by 5.89 log-odds units. The measured mean increases are 1.46 for Qwen and 0.40 for Gemma in their Figure 6 comparison. Both underweight the change in reliability. Positive shifts even for below-chance hints show why a smaller slope need not mean cautious behaviour at every setting. These are changes in sampled answer distributions. Treating them as access to private beliefs would require a further argument.<sup>[2](#ref-2)</sup>

A repeated label, a recent message or a fluent explanation can compete with reliability. Carletti and colleagues compare explicit reliability warnings and temporal cues in conflicts between numerical series and textual summaries. Liu and colleagues move relevant documents within a fixed retrieval context. To isolate fluency, rewrite one report while preserving its facts and randomise its position. To isolate frequency, repeat a report with its origin clearly marked. A new observation would alter the normative answer as well.<sup>[3](#ref-3), [4](#ref-4)</sup>

## Pooling forecasts

When experts submit posterior probabilities, their common prior may already be present in every number. A **linear pool** averages the probabilities using nonnegative weights summing to one. A **logarithmic pool** takes a weighted geometric mean of each outcome's probability and normalises across outcomes. For binary forecasts strictly inside the interval, this averages the log odds.<sup>[5](#ref-5)</sup>

Give equal weight to 0.9 and 0.5. The linear pool gives 0.7. The logarithmic pool takes the square root of the product of odds nine and one, giving odds three and probability 0.75. Duplicating an identical forecast with its weight split between copies changes neither pool. Combining two independent likelihoods can instead increase certainty. Ask whether the inputs are alternative opinions or distinct measurements.

## Scoring the result

A loss is **strictly proper** when reporting the true distribution uniquely minimises expected loss. For a binary probability $q$ and realised label $y$, use the single-event Brier loss $(q-y)^2$. Under event probability $p$ its expectation is $p(1-p)+(q-p)^2$. The second term is the price of misreporting. Summing over both binary categories would double this convention.<sup>[6](#ref-6)</sup>

**Calibration** asks whether events forecast near 0.2 occur about one fifth of the time. Inspect frequencies within bins and report their sample sizes. A constant forecast at the population rate can be calibrated while never distinguishing tiles. If the system abstains around one half, report **coverage**, the fraction answered, and **selective accuracy**, the correct fraction among answers. Compare at equal coverage since rejecting difficult cases can raise accuracy on its own.<sup>[7](#ref-7), [8](#ref-8)</sup>

**Open question.** Does a reliability table improve decisions on a new camera batch? Freeze the table before testing. Compare Brier loss and replacement cost separately under the new mixture of defects.

Audit calibration separately on the cases that reach the specialist. Suppose the controller asks for a scan only when the two cameras disagree. The specialist then sees a harder population than the one used to estimate its accuracy. Log the referral decision and send a random sample of agreements for inspection too. Otherwise the system may never discover a class of cracks that both cameras consistently overlook.

## Summary

The specialist outweighs two weaker cameras under independent symmetric errors. A prior, a reporting model and a loss function determine whether that changes the action. Score the probability as well as the eventual choice.

## Active recall

<details>
<summary>1. Why add log likelihood ratios?</summary>

Conditional independence factors the joint likelihood in each state. Taking logs turns their ratio into a sum.

</details>

<details>
<summary>2. What if the specialist becomes a chance reader?</summary>

Its likelihood ratio becomes one. The cameras alone give odds 2.25, or about 69.2% for a crack.

</details>

<details>
<summary>3. What is the binary Brier loss if a crack is found?</summary>

With forecast 0.2 and outcome one, the squared error is 0.64.

</details>

<details>
<summary>4. Why is chance 25% in the hint study?</summary>

There are four alternatives and errors are distributed uniformly among the other three. At one quarter every label has the same likelihood.

</details>

<details>
<summary>5. Why can a well-calibrated camera be unhelpful?</summary>

Always predicting the observed base rate can be calibrated while giving no information about which tile is damaged.

</details>

## References

1. <a id="ref-1"></a>A. P. Dawid and A. M. Skene. [Maximum Likelihood Estimation of Observer Error-Rates Using the EM Algorithm](https://crowdsourcing-class.org/readings/downloads/ml/EM.pdf). Applied Statistics 28 (1979).
2. <a id="ref-2"></a>Anxin Guo et al. [How Much Do You Trust A Dog? Quantifying Hint-Following in Reasoning Language Models](https://arxiv.org/abs/2610.32055). arXiv:2610.32055 (2026).
3. <a id="ref-3"></a>Mattia Carletti et al. [When Text and Numbers Disagree: Evidence Arbitration in Large Language Models](https://arxiv.org/abs/2608.20116). arXiv:2608.20116 (2026).
4. <a id="ref-4"></a>Nelson F. Liu et al. [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172). arXiv:2307.03172 (2023).
5. <a id="ref-5"></a>Günther Koliander et al. [Fusion of Probability Density Functions](https://arxiv.org/abs/2202.11633). arXiv:2202.11633 (2022).
6. <a id="ref-6"></a>Tilmann Gneiting and Adrian E. Raftery. [Strictly Proper Scoring Rules, Prediction, and Estimation](https://sites.stat.washington.edu/people/raftery/Research/PDF/Gneiting2007jasa.pdf). Journal of the American Statistical Association 102 (2007).
7. <a id="ref-7"></a>Chuan Guo et al. [On Calibration of Modern Neural Networks](https://arxiv.org/abs/1706.04599). arXiv:1706.04599 (2017).
8. <a id="ref-8"></a>Yonatan Geifman and Ran El-Yaniv. [Selective Classification for Deep Neural Networks](https://arxiv.org/abs/1705.08500). arXiv:1705.08500 (2017).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
