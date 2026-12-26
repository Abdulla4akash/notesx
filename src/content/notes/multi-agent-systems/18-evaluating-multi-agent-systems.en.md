---
subject: "Self Learning"
chapter: 18
title: "Evaluating Multi-Agent Systems — What would count as a gain?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="18">
<summary>Multi-Agent Systems <span>18 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/" aria-current="page"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

A team answers 620 of a thousand timetable questions correctly. A vote on independent samples answers 660. With three times the token allowance the team reaches 860 and the vote reaches 780. One researcher reports that debate loses four percentage points. Another reports a gain of eight. Both calculations are right for these illustrative runs. Neither report alone tells a reader which controller to buy or why the ranking changed.

## Define the comparison

Start with a population of requests, a resource constraint and a **primary outcome**, the quantity that determines the main conclusion. Suppose an operator receives a fixed mix of timetable questions and must answer each within three thousand tokens. Define the outcome as the fraction of all assigned questions answered correctly within the allowance. Treat timeouts and invalid outputs as failures. If abstention is a legitimate service, specify its utility and report coverage separately.

An **estimand** states precisely what difference is being estimated. Here it is expected team accuracy minus expected voting accuracy at the specified budget, averaging over new question families and generation randomness. A different question asks whether showing peer messages improves an agent's second answer given the same initial proposals. That comparison can hold proposals fixed even when the best independent use of the budget would generate more of them.

Preregister the primary contrast, budget, stopping rule, exclusions, tie policy, sampling unit and planned interval before examining test outcomes. Include the minimum improvement worth buying and any comparisons that will receive separate confirmatory claims. Pilots can determine feasible token limits on separate data. Record deviations and label analyses suggested by the results as exploratory. The debate over preregistration in NLP includes both its role in distinguishing planned tests and its practical costs during iterative research.<sup>[4](#ref-4), [5](#ref-5)</sup>

## Spend the same resources

Include a single strong call with the same tools, self-consistency with as many sampled paths as the allowance buys, and the cheapest applicable rule requiring no language model. A timetable parser can select the entry matching station, date and destination. If it receives structured records while the team must read photographs, give both a common extraction stage or report the information difference. Wang and colleagues' sampled reasoning paths make independent aggregation a substantive baseline.<sup>[2](#ref-2)</sup>

Count prompt and completion tokens for every participant, including repeated transcripts, hidden reasoning where metered, tool outputs, retries, reviewers and the final judge. Record money, elapsed time and concurrency separately. PACE distinguishes several dimensions of resource matching. Token equality across tokenisers need not imply equal monetary cost or latency. A per-question cap and an average allowance differ when a method moves saved calls to harder items.<sup>[1](#ref-1)</sup>

Measure the whole accuracy–cost curve on a declared grid. Optimise each method's allocation on development data with comparable tuning effort. Freeze the policies and report realised costs as well as caps. A method that often finishes early should receive credit for the saving. Joining measured points by a line helps the eye. Actual performance at an intermediate budget may jump when another complete call becomes affordable.

## Pair the histories

Save initial responses once per item and seed. Branch each history into an immediate vote, a private re-ask, an answer-only exchange and an exchange with arguments. Include length-matched unrelated reasoning and neutral filler. Randomise position and attribution of messages within blocks. A regenerated initial pool in each arm would let one method win by drawing an easier starting set. Hao and colleagues' controlled comparison illustrates the importance of measuring revision without peer information.<sup>[3](#ref-3)</sup>

For every pair count wins $G$ where the team alone is right and losses $L$ where the vote alone is right. Concordant pairs cancel, leaving difference $(G-L)/N$ on $N$ items. In the small-budget example suppose 560 are right under both methods. The team repairs sixty and spoils one hundred. The remaining 280 fail under both. A net loss of forty hides 160 changed outcomes. Keep the transitions even if the headline difference rounds to zero.

## Experiment

<figure class="cn-figure" data-figure="18-evaluating-multi-agent-systems"><picture><img src="/multi-agent-systems/figures/18-evaluating-multi-agent-systems.svg" alt="Team and vote accuracy curves cross at five thousand tokens. The vote leads at three thousand and the team at nine thousand."></picture></figure>

*Figure 1. At three thousand tokens the paired difference is −4 percentage points with a bootstrap interval from −10 to +2.*

<div data-cn-labs data-pagefind-ignore></div>

Let $b$ be the budget in thousands of tokens, from one to ten. The illustrative vote scores $60+2b$ per cent and the team $50+4b$ per cent. Subtracting gives $2b-10$ percentage points. At three units the scores are 66 and 62. At nine they are 78 and 86. Neither curve is fitted to published results.

There are ten independent question families with one hundred variants each. Each family has the stated vote accuracy. Five families have team accuracy ten points below its mean and five ten points above. At the initial budget the family differences are therefore −14 and +6. The spread control changes these offsets while preserving both methods' means. It represents heterogeneity across families and omits additional randomness from model training and decoding.

A **paired cluster bootstrap** samples ten whole families with replacement, carrying both methods and every variant together. Recompute the difference in each resample. This preserves pairing and within-family dependence. Sampling the thousand variants independently would treat small wording changes as fresh evidence about transfer. If families differ in size, decide whether to weight families equally or give each request equal weight. Preserve that choice in every replicate.<sup>[8](#ref-8), [9](#ref-9)</sup>

Here the number $K$ of high-effect families in a resample has a binomial distribution with ten trials and probability one half. The resampled mean is $-14+2K$. There are 1,024 equally likely sequences of high and low draws. Eleven have at most one high draw and 56 have at most two. The lower 2.5% quantile is therefore two high draws. By symmetry the upper quantile is eight. Substitution gives the displayed bounds, −10 and +2 points.

The experiment enumerates this bootstrap law exactly. Coverage for the underlying population remains approximate, particularly with only ten families. A zero spread gives a point interval because the observed families contain no variation in the difference. It cannot rule out unseen kinds of question. Intervals at individual budgets also do not cover a budget selected after looking for the largest gain with the same nominal guarantee.

## What would establish no useful gain?

Failure to reject zero can reflect poor precision. For **equivalence**, choose a practically negligible band in advance, say minus two to plus two points. Test both null claims, that the effect is at most minus two and that it is at least plus two. Reject both to establish equivalence. With matching continuous tests at the 5% level this corresponds to a two-sided 90% interval strictly inside the band. The illustrative 95% percentile interval serves a different purpose. It leaves substantial harm plausible.<sup>[10](#ref-10)</sup>

A claim that the gain is smaller than a purchasing threshold may require only an upper bound. A claim that the cheaper method preserves quality needs a non-inferiority margin in the appropriate direction. State the decision first. Choosing a generous margin after seeing the interval defeats the interpretation.

## Generalisation and exposure

Public benchmarks support comparison with previous work but may overlap training data. LiveBench uses recurring new material. Deng and colleagues study signals of benchmark contamination. A successful overlap probe warrants investigation, while a failed probe cannot certify an unseen training corpus. Generate fresh items from held-out templates, check their solutions independently and keep all variants of a template in the same split.<sup>[6](#ref-6), [7](#ref-7)</sup>

Repeat across model families and sizes, recording versions, sampling settings and tool access. Show per-family curves and corrections beside losses. A pooled mean dominated by one large benchmark can conceal a reversal on the operator's workload.

**Open question.** Does the higher-budget gain survive when the vote spends its spare allowance on targeted verification? Run that comparison on fresh families with the primary budget fixed. A disappearing gain would narrow the case for conversation.

## Summary

At three thousand tokens the vote leads. At nine thousand the team leads. A credible conclusion specifies the budget, the paired outcomes, the independent sampling units and the size of improvement that would change a decision.

## Active recall

<details>
<summary>1. Why pair first answers?</summary>

A shared initial pool removes variation in proposal quality from the comparison of revision rules.

</details>

<details>
<summary>2. What if all variants share one template?</summary>

There is only one independent template for transfer inference. More paraphrases cannot estimate between-template uncertainty.

</details>

<details>
<summary>3. What is the paired interval at nine units and spread ten?</summary>

The mean difference is eight points. The bootstrap offsets are minus six and plus six, giving two to fourteen points.

</details>

<details>
<summary>4. Why include a fresh generated set alongside a public benchmark?</summary>

It tests transfer under a different exposure history. Independently verify the labels and keep template families together.

</details>

<details>
<summary>5. Does an interval crossing zero prove equivalence?</summary>

It may also contain large gains or losses. Equivalence needs both boundaries of a prespecified negligible band to be excluded in the appropriate directions.

</details>

## References

1. <a id="ref-1"></a>Seyed Mahmoud Sajjadi Mohammadabadi. [PACE: More Agents, More Samples, or More Thinking? Untangling Coordination, Ensembling, and Test-Time Compute in Multi-Agent LLMs](https://arxiv.org/abs/2611.17610). arXiv:2611.17610 (2026).
2. <a id="ref-2"></a>Xuezhi Wang et al. [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://arxiv.org/abs/2203.11171). arXiv:2203.11171 (2022).
3. <a id="ref-3"></a>Xiqi Hao et al. [Not All Flips Are Conformity: Decomposing Stance Convergence in Multi-Agent LLM Debate](https://arxiv.org/abs/2606.00820). arXiv:2606.00820 (2026).
4. <a id="ref-4"></a>Emiel van Miltenburg, Chris van der Lee and Emiel Krahmer. [Preregistering NLP Research](https://arxiv.org/abs/2103.06944). arXiv:2103.06944 (2021).
5. <a id="ref-5"></a>Anders Søgaard, Daniel Hershcovich and Miryam de Lhoneux. [A Two-Sided Discussion of Preregistration of NLP Research](https://arxiv.org/abs/2302.10086). arXiv:2302.10086 (2023).
6. <a id="ref-6"></a>Colin White et al. [LiveBench: A Challenging, Contamination-Limited LLM Benchmark](https://arxiv.org/abs/2406.19314). arXiv:2406.19314 (2024).
7. <a id="ref-7"></a>Chunyuan Deng et al. [Investigating Data Contamination in Modern Benchmarks for Large Language Models](https://arxiv.org/abs/2311.09783). arXiv:2311.09783 (2023).
8. <a id="ref-8"></a>Philipp Koehn. [Statistical Significance Tests for Machine Translation Evaluation](https://aclanthology.org/W04-3250/). Proceedings of the 2004 Conference on Empirical Methods in Natural Language Processing.
9. <a id="ref-9"></a>Adam Loy and Jenna Korobova. [Bootstrapping Clustered Data in R using lmeresampler](https://arxiv.org/abs/2106.06568). arXiv:2106.06568 (2021).
10. <a id="ref-10"></a>Younes Boulaguiem et al. [Multivariate Adjustments for Average Equivalence Testing](https://arxiv.org/abs/2411.16429). arXiv:2411.16429 (2024).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
