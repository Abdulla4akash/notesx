---
subject: "Self Learning"
chapter: 12
title: "Revision and Conflicting Evidence — What survives a correction?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="12">
<summary>Multi-Agent Systems <span>12 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/" aria-current="page"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

A dispatcher reports that a tunnel will close at noon. A second agent forwards the notice. At ten the operator withdraws the notice and issues a corrected schedule showing the tunnel open. At eleven a third agent forwards its cached copy of the original. A controller that trusts the latest arrival sends the van on a long diversion. Sorting by delivery time has resurrected a withdrawn claim.

## Three ways to change a record

A **withdrawal** removes the authority of a particular observation. A **correction** can replace that observation with a new one. A **provenance update** changes the assumed dependence between observations without changing their words. These operations have different effects even when each arrives in a message beginning “please disregard the earlier report”.

Give observations persistent identifiers and version numbers. Record who measured what, the time to which it applies, when the measurement occurred and when each relay arrived. A correction should name its target. Keep the superseded version in the audit history but remove its contribution from the current calculation. Follow outgoing links to mark descendants whose only evidence was the old version. A summary combining that report with an independent inspection needs partial revision.

Suppose two reports supporting closure each have symmetric accuracy 0.8. With an even prior and separate observations, the odds are sixteen to one. Discovering a common origin for perfect copies reduces the odds to four to one. Withdrawing the sole original leaves odds of one to one. Replacing it with an independent negative record of accuracy 0.9 gives odds of one to nine. Treating withdrawal itself as testimony for the opposite state would move the answer twice.

When observations are conditionally independent and the active set is known, subtracting the obsolete log likelihood increment and adding its replacement is exact. In a graph with shared hidden parents, deleting a term can affect the likelihood of the remaining reports. Recompute the affected joint factor. A useful implementation test compares incremental updates with a fresh calculation from all active records after each event.

## Experiment

<figure class="cn-figure" data-figure="12-revision-and-conflicting-evidence"><picture><img src="/multi-agent-systems/figures/12-revision-and-conflicting-evidence.svg" alt="Both rules fall after the corrected schedule. Only the latest-arrival rule jumps back when a stale copy arrives."></picture></figure>

*Figure 1. The closure probability moves from 0.5 to 0.8 to 0.1. The cached relay leaves the revised value at 0.1.*

<div data-cn-labs data-pagefind-ignore></div>

The illustrative process holds the target fixed throughout. Every question concerns the same tunnel at noon on the same date. At event zero the prior is one half. At event one a positive report of accuracy 0.8 multiplies the odds by four. At event two a negative correction of accuracy 0.9 replaces the original entirely. Start again from even odds and multiply by $0.1/0.9$. The posterior probability of closure is 0.1.

At event three the old positive returns with its original identifier. Given the history its arrival is assumed independent of the tunnel state. The active record still implies 0.1. The recency rule uses just the last message and its stated reliability, so it returns 0.8. Disable the relay and both rules agree. Set correction accuracy to one half and replacement acts like a withdrawal because the new likelihood ratio is one.

The replacement convention assumes that the withdrawn value contains no residual information given the corrected record and that issuance of the correction supplies no separate signal. A railway might audit only closures suspected of being false. Learning that an audit took place would then be informative. If a later report is a fresh independent inspection without a withdrawal, the old odds of four remain relevant. Multiplying by one ninth gives odds four to nine and probability $4/13$, quite different from 0.1.

The state itself might change. A tunnel open this morning could close at noon. Introduce a transition law between inspection times before applying a new observation. A genuinely newer measurement can then be more valuable because it refers to a state closer to the decision. A delayed packet about yesterday remains a packet about yesterday whatever time it arrives.

## Belief sets and AGM

The AGM approach of Alchourrón, Gärdenfors and Makinson treats categorical beliefs as a set $K$ closed under logical consequence. **Expansion** adds a sentence and its consequences. **Contraction** gives up commitment to a sentence while retaining as much else as the rule permits. **Revision** accepts new information while restoring consistency when possible. Souza and colleagues discuss these operations and the additional structure needed to describe repeated changes.<sup>[1](#ref-1)</sup>

Suppose the team believes that all scheduled works close the tunnel and that works are scheduled. Removing the explicit closure sentence from a list will not suffice. The remaining premises entail it again. To contract closure the team could give up the schedule entry or weaken the general rule. A ranking of which beliefs are most firmly held helps choose between these repairs. Accepting a reliable statement that the tunnel stays open also commits the team to the opposite conclusion.

The usual revision requirements include success, so the new sentence belongs to the result, and consistency for a consistent input under the classical assumptions. When the new information is already consistent with the old beliefs, ordinary expansion suffices. These requirements alone do not tell a controller how much to trust a noisy notice. A posterior of 0.1 can justify different actions for a van and an emergency vehicle without any change in the underlying evidence.

## Conflict in retrieval

Retrieval-augmented generation places selected passages in the prompt. **Knowledge conflict** can arise between a passage and a model's learned answer or between two retrieved passages. First record the answer without retrieval. Then present supporting material, contradictory material and both together. Xie and colleagues use conflicts with parametric memory to study how supplied contexts compete with existing knowledge. A model's initial answer is a behavioural measurement and can vary across repetitions.<sup>[3](#ref-3)</sup>

FEVER distinguishes supported, refuted and insufficiently evidenced claims. Keep insufficient evidence separate from a documented contradiction between sources. CONFACT pairs claims with conflicting documents and credibility information. Compare content alone against content plus source background, then permute the background labels. A change under a random label swap establishes influence. Whether that influence helps depends on whether the supplied labels predict reliability.<sup>[2](#ref-2), [4](#ref-4)</sup>

Han, Lan and Kilicoglu compare reversed orders of conflicting evidence in biomedical question answering. With two conflicting passages their results show stronger order sensitivity for several models than for Qwen3.5-9B. Keep retrieval fixed when testing presentation order. Separately vary document dates while keeping presentation order fixed, as suggested by the distinction between recency and reliability in Carletti and colleagues.<sup>[5](#ref-5), [6](#ref-6)</sup>

## Scoring a revision

Let $p_*$ be the exact posterior under the declared process. The expected excess binary Brier loss of reporting $q$ is $(q-p_*)^2$, since the irreducible term cancels. The stale answer in the experiment incurs $(0.8-0.1)^2=0.49$. An individual outcome can still favour the stale forecast by chance. Evaluate many histories or calculate the conditional expectation directly. Following the requested update rule and improving posterior accuracy are separate outcomes.<sup>[7](#ref-7), [8](#ref-8)</sup>

Measure **stability** by adding irrelevant records such as a closure on another line. Measure **sensitivity** by replacing the decisive notice. A reader that never changes scores perfectly on the first test and fails the second. A conflict-aware controller can abstain if plausible interpretations of provenance give different actions. Record the reason for each referral and report coverage with accuracy.

**Open question.** Does explicitly linking each correction to its target reduce stale decisions? Hold message content fixed and randomise whether the identifier is visible. Include genuinely new reports to detect a blanket refusal to reconsider.

## Summary

A correction changes which evidence applies. A stale relay changes only the delivery history. Track both, revisit dependent conclusions and score the size of the resulting probability change against the information actually supplied.

## Active recall

<details>
<summary>1. Why retain the withdrawn record?</summary>

Its identifier allows the controller to recognise stale descendants and explain earlier decisions without counting the record again.

</details>

<details>
<summary>2. What if the negative report is independent and replaces nothing?</summary>

Keep odds four and multiply by one ninth. The posterior is four thirteenths.

</details>

<details>
<summary>3. What is the excess loss of 0.6 against a posterior of 0.1?</summary>

The squared difference is 0.25 in single-event Brier units.

</details>

<details>
<summary>4. How can one distinguish order from recency?</summary>

Swap passage positions while holding dates fixed, then vary dates at fixed positions. Score the two changes separately.

</details>

<details>
<summary>5. Why can a withdrawal carry information?</summary>

An audit may be triggered preferentially by suspect reports. The event of withdrawal then has a state-dependent likelihood.

</details>

## References

1. <a id="ref-1"></a>Marlo Souza, Álvaro Moreira and Renata Vieira. [Dynamic Preference Logic meets Iterated Belief Change: Representation Results and Postulates Characterization](https://arxiv.org/abs/2101.01676). arXiv:2101.01676 (2021).
2. <a id="ref-2"></a>James Thorne et al. [FEVER: a Large-scale Dataset for Fact Extraction and VERification](https://aclanthology.org/N18-1074/). Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers).
3. <a id="ref-3"></a>Jian Xie et al. [Adaptive Chameleon or Stubborn Sloth: Revealing the Behavior of Large Language Models in Knowledge Conflicts](https://arxiv.org/abs/2305.13300). arXiv:2305.13300 (2023).
4. <a id="ref-4"></a>Ziyu Ge et al. [Resolving Conflicting Evidence in Automated Fact-Checking: A Study on Retrieval-Augmented LLMs](https://www.ijcai.org/proceedings/2025/1073.pdf). IJCAI (2025).
5. <a id="ref-5"></a>Yikun Han, Mengfei Lan and Halil Kilicoglu. [When Evidence Conflicts: Uncertainty and Order Effects in Retrieval-Augmented Biomedical Question Answering](https://aclanthology.org/2026.bionlp-1.50/). BioNLP 2026.
6. <a id="ref-6"></a>Mattia Carletti et al. [When Text and Numbers Disagree: Evidence Arbitration in Large Language Models](https://arxiv.org/abs/2608.20116). arXiv:2608.20116 (2026).
7. <a id="ref-7"></a>Tilmann Gneiting and Adrian E. Raftery. [Strictly Proper Scoring Rules, Prediction, and Estimation](https://sites.stat.washington.edu/people/raftery/Research/PDF/Gneiting2007jasa.pdf). Journal of the American Statistical Association 102 (2007).
8. <a id="ref-8"></a>Tengfei Shao, Asma Rezaei and Ali Reza Kamali. [Double counting in LLM evidence fusion: exact posteriors separate rule compliance from posterior gain](https://arxiv.org/abs/2611.27138). arXiv:2611.27138 (2026).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
