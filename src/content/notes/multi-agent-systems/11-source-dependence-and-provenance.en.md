---
subject: "Self Learning"
chapter: 11
title: "Source Dependence and Provenance — How many observations reached the reader?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="11">
<summary>Multi-Agent Systems <span>11 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/" aria-current="page"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

A flood warning reaches a dispatch agent twice. One message says that the river has crossed the red line. The other gives a water level above the evacuation threshold. Both trace back to a photograph of the same gauge. Another pair of messages uses identical wording because two independent gauges run the same alert software. Grouping by text merges the independent readings and separates the two descriptions of one photograph.

## Ancestry before similarity

**Provenance** records how a report came into existence. Draw a node for the river state, a node for each physical reading and a node for each message. An arrow means that the child was generated using the parent. A perfect relay copies its parent. A paraphrase can preserve the relevant binary answer perfectly even though none of the words survives. Conversely an exact quotation with a newly measured timestamp may contain a second observation about when a condition held.

Let $Y$ denote a high river and let $X$ be the binary gauge reading. Suppose the gauge is symmetrically correct with probability $r$ and the prior is even. A positive reading gives posterior $r$. When a second message is a known exact copy of the first, its conditional probability given that first message is one under either state. Its likelihood ratio is one. Removing the copy leaves all information about the river intact.

For two independent gauges of accuracy 0.8, two positive readings multiply the initial odds by four twice. The posterior is $16/17$, about 94.1%. Two perfect copies from one such gauge give 80%. The difference survives any number of stylistic rewrites. Conditional independence concerns the processes that produced the observations. It cannot be inferred from low overlap between strings.

## Truth discovery

In data integration, **truth discovery** means estimating which reported values are correct when the underlying record is unavailable. Dong, Berti-Equille and Srivastava study dependence between sources that publish overlapping records. Two directories listing the correct address of a well-known building give little reason to suspect copying. Sharing the same unusual wrong room number across several buildings gives more. The likelihood of coincident errors depends on how many plausible alternatives there are.<sup>[1](#ref-1)</sup>

Accuracy and copying must then be estimated together. A popular address may appear reliable because a large family of directories copied it. A model that estimates observer error matrices under conditional independence, such as the Dawid–Skene model, may attribute the agreement to high competence. Compare timestamps, declared suppliers and patterns of rare errors across many fields. Two apparent imitators may both subscribe to a third service. The direction of copying can remain unidentified even with extensive agreement data.<sup>[2](#ref-2)</sup>

Dependence can also transmit information about how a witness came to report a value. Pilditch and colleagues analyse cases in which dependencies supply informational advantages. A second reader with access to a clearer image could correct a transcription while inheriting all the faults of the instrument. The relevant question is which uncertainty a new message reduces.<sup>[3](#ref-3)</sup>

## Experiment

<figure class="cn-figure" data-figure="11-source-dependence-and-provenance"><picture><img src="/multi-agent-systems/figures/11-source-dependence-and-provenance.svg" alt="Posterior curves compare two noisy relays of a shared reading with two independent sources and keeping one message."></picture></figure>

*Figure 1. An 80% accurate gauge and two positive relays of fidelity 0.9 give about 79.3% probability of high water.*

<div data-cn-labs data-pagefind-ignore></div>

In the illustrative model the reader sees two positive messages and cannot see the gauges. Each relay independently preserves its input with probability $f$ and flips it otherwise. For a single message the chance of a correct report is $m=rf+(1-r)(1-f)$. Two mistakes can cancel. With $r=0.8$ and $f=0.9$, the marginal accuracy is $0.72+0.02=0.74$.

If the reports come from separate independent gauges, multiply their marginal likelihoods. This gives $0.74^2/(0.74^2+0.26^2)$, about 89.0%. The naive independence rule always reports that number at these settings. A rule retaining just one message gives 74%. Both calculations use the reliability of the message that actually arrived.

For a shared gauge, condition on its hidden reading first. When the river is high, the two messages can arise from one correct gauge and two faithful relays, or one mistaken gauge and two flips. Thus

$$
P(++\mid Y)=rf^2+(1-r)(1-f)^2.
$$

The likelihood is $0.8(0.81)+0.2(0.01)=0.65$. Under low water exchange 0.8 and 0.2 to get 0.17. The posterior is $0.65/(0.65+0.17)=65/82$. Agreement helps recover the hidden reading. Even perfect reconstruction cannot repair a stuck gauge. At $f=1$ the count-once rule becomes exact for the shared origin. At $f=0.5$ both messages are uninformative under either graph.

A useful check is to observe one positive and one negative relay. Conditional on either gauge value that ordered pair has probability $f(1-f)$. For imperfect relays the pair returns the posterior to the prior. With perfect copies the conflicting pair is impossible. Treat the conflict as evidence against the declared graph or transmission model before using it to decide whether the river is high.

## Chains and forks

In a chain the next relay sees the preceding message. Represent each flip by multiplying the current sign by minus one. The expected multiplier per independent hop is $2f-1$. After $k$ hops the probability of preserving the original sign is

$$
\frac{1+(2f-1)^k}{2}.
$$

At fidelity 0.9 two hops preserve the sign with probability 0.82. If the first message is already observed, a second message generated solely from it supplies no additional evidence about the river. Two independent children of an unseen parent behave differently. The diagram omits time variation in the river and systematic transcription mistakes shared by the relays.

Gao and colleagues distinguish restatements from independent readings. Shao and colleagues compare a count-once instruction with exact posteriors under different levels of dependence. Cao and colleagues formalise invariance to replication at the evidence root. A rule immune to literal replication can still lose useful information when it discards a noisy second view. Test exact copies, lossy relays and independent measurements separately.<sup>[4](#ref-4), [5](#ref-5), [6](#ref-6)</sup>

## Extracting and testing the graph

With supplied provenance, keep identifiers for observation, document, transformation and parent. Validate that every parent exists and that time runs forward along a relay chain. For inferred provenance ask a language model to extract candidate links and quote the words licensing each one. Retain an unknown-parent option. Enforcing an output grammar can make the record machine-readable, as illustrated by work on context-sensitive generation control. A valid record can still name the wrong parent.<sup>[8](#ref-8)</sup>

Let code evaluate the likelihood for each candidate graph. If graph identity remains uncertain, average joint likelihoods using graph priors before normalising, or average posteriors using graph probabilities updated by the messages. An unweighted average of final answers generally does neither. Compare extraction against known graphs and arithmetic against exact results on supplied graphs. This locates a failure that final accuracy would conflate.

**Context attribution** asks how an output changes when part of its context is hidden. Pan and colleagues use bandit optimisation to select informative perturbations under a query budget. Hiding either copy alone may have almost no effect if the other remains. Hide the pair together and compare the change. Dependence of an answer on a passage says nothing by itself about the history of that passage.<sup>[7](#ref-7)</sup>

**Open question.** Can an extractor distinguish syndication from identical automatic alerts? Cross shared wording with shared ancestry and withhold publisher names on half the items. Score both edge recovery and posterior error.

## Summary

Count physical observations and model the paths by which they arrive. Perfect copies add no evidence. Noisy parallel relays can clarify a hidden observation while preserving its underlying fault.

## Active recall

<details>
<summary>1. Why can a paraphrase have likelihood ratio one after the original?</summary>

If its generation depends only on the observed original, its conditional distribution is the same under either river state.

</details>

<details>
<summary>2. What if each messenger reads a separate gauge?</summary>

Conditional independence is restored under the model. Multiply the two marginal likelihood ratios.

</details>

<details>
<summary>3. What is the fidelity after three independent hops at 0.9?</summary>

The expected sign multiplier is 0.8 cubed, or 0.512. The preservation probability is 0.756.

</details>

<details>
<summary>4. Why look for shared rare errors?</summary>

They are less likely under independent collection than ordinary agreement on the truth. A shared upstream supplier remains possible.

</details>

<details>
<summary>5. Does a small effect of hiding one passage prove irrelevance?</summary>

Another passage may supply the same information. Remove the group as well as each member.

</details>

## References

1. <a id="ref-1"></a>Xin Luna Dong, Laure Berti-Equille and Divesh Srivastava. [Integrating Conflicting Data: The Role of Source Dependence](https://www.lunadong.com/publication/dependence_vldb.pdf). PVLDB 2 (2009).
2. <a id="ref-2"></a>A. P. Dawid and A. M. Skene. [Maximum Likelihood Estimation of Observer Error-Rates Using the EM Algorithm](https://crowdsourcing-class.org/readings/downloads/ml/EM.pdf). Applied Statistics 28 (1979).
3. <a id="ref-3"></a>Toby D. Pilditch et al. [Dependencies in evidential reports: The case for informational advantages](https://discovery.ucl.ac.uk/id/eprint/10108145/1/Dependencies%20in%20evidence%20reports%20-%20Pilditch%2C%20Hahn%2C%20Fenton%2C%20Lagnado.pdf). Cognition (2020).
4. <a id="ref-4"></a>Jianxin Gao et al. [Copies or Sources? Measuring How LLM Aggregators Count Restated Evidence in Multi-Agent Systems](https://arxiv.org/abs/2610.06192). arXiv:2610.06192 (2026).
5. <a id="ref-5"></a>Tengfei Shao, Asma Rezaei and Ali Reza Kamali. [Double counting in LLM evidence fusion: exact posteriors separate rule compliance from posterior gain](https://arxiv.org/abs/2611.27138). arXiv:2611.27138 (2026).
6. <a id="ref-6"></a>Hoang-Loc Cao et al. [Replication or Corroboration? An Axiomatic Framework for Evidential Dependence in Multi-Agent Debate](https://arxiv.org/abs/2610.36151). arXiv:2610.36151 (2026).
7. <a id="ref-7"></a>Deng Pan et al. [Context Attribution with Multi-Armed Bandit Optimization](https://aclanthology.org/2026.findings-acl.565/). Findings of the Association for Computational Linguistics: ACL 2026.
8. <a id="ref-8"></a>Mohammad Albinhassan et al. [Learning and Enforcing Context-Sensitive Control for LLMs](https://aclanthology.org/2025.acl-srw.59/). Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
