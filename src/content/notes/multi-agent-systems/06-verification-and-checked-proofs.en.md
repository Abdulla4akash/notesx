---
subject: "Self Learning"
chapter: 6
title: "Verification and Checked Proofs — When should a proof overturn two votes?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="06">
<summary>Multi-Agent Systems <span>06 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/" aria-current="page"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Two agents say a parcel cannot travel by air. A third says it can and supplies two lines of a shipping manual. Every sealed sample qualifies for express handling. Every express parcel with a clearance stamp qualifies for air transport. The manifest lists the sample as sealed. Neither line says that it has a stamp. A checker rejects the argument. The controller takes this as confirmation of the ban and sends the parcel by road. The rejection established a gap in one argument. The manual left the question open.

## Three possible answers

Represent a controlled fragment of the manual by ground facts and rules with a conjunction of premises and one conclusion. Ground means that every name denotes a particular object. Instantiate variables over a finite list of parcels. Treat an explicit denial such as “parcel A is forbidden to fly” as the negative literal for permission. Assume consistent rules and records. Natural language must first be mapped into this vocabulary, including the direction of each implication. ProofWriter makes the distinction between open and closed worlds explicit.<sup>[1](#ref-1)</sup>

Start with the manifest. Whenever every premise of a rule appears in the current set, insert its conclusion. Repeat until a pass inserts nothing. This **forward chaining** procedure produces the closure of the facts under the rules. Here the first pass adds express handling. The second rule still lacks the stamp. If the stamp arrives, another pass adds permission. A separate rule deriving a ban from an unsafe contents flag would provide a route to the opposite conclusion.

In the open world the answer is **entailed** when the query belongs to the closure, **contradicted** when its explicit opposite belongs and **unknown** when neither belongs. If both appear, report an inconsistency for investigation. A closed-world convention may classify absence as false. That is a consequential extra assumption when the manifest can be incomplete. Clark and colleagues study learned inference over explicit language theories. A learned prediction can be compared with the deterministic closure on the same theory.<sup>[2](#ref-2)</sup>

## What counts as a certificate?

A certificate for permission can list rule identifiers, substitutions and earlier lines that supply each premise. Checking this list in order avoids searching through all possible derivations. An invalid line can be localised even when another proof exists. Polu and Sutskever use the formal language of Metamath to study proof search. The separation between generating candidates and checking applications of rules makes search errors recoverable.<sup>[3](#ref-3)</sup>

A certificate for unknown needs a different form. Supply a set containing every initial fact, closed under every ground rule, and containing neither the query nor its opposite. A checker enumerates the rules and verifies these conditions. By induction, every derivable fact lies in this set. Neither requested literal can have a derivation. The smallest such candidate is the computed closure. Simply displaying two unsuccessful searches leaves open whether either search overlooked a proof.

**Theorem.** Forward chaining terminates and is sound and complete for derivability under these finite positive rules with signed atoms. Every insertion follows a permitted rule, giving soundness by induction over insertions. Conversely take any finite proof. Its leaves enter at initialisation, and whenever its premises have entered, saturation must eventually include the conclusion. This proves completeness by induction over proof height. Each productive pass adds at least one of finitely many literals. An unrestricted language with rules that create new objects can lose this bound. In the shipping case faithful translation of exceptions is likely to fail first.

Soundness of a proof checker means that every accepted proof establishes its stated conclusion. Completeness for a proof calculus means it accepts every valid proof in the specified format. The ability of a search procedure to find a proof within a budget is another property. A sound checker may reject an incomplete submission for a true claim. Similarly, executing a unit test can establish failure on a particular input. Passing the finite HumanEval tests used by Chen and colleagues establishes agreement on the tested cases. An untested boundary can still fail.<sup>[4](#ref-4)</sup>

## Experiment

<figure class="cn-figure" data-figure="06-verification-and-checked-proofs"><picture><img src="/multi-agent-systems/figures/06-verification-and-checked-proofs.svg" alt="The probability assigned to the minority rises after a pass and falls after a failure as false approvals become rarer."></picture></figure>

*Figure 1. With 75% accurate voters, 90% specificity and 80% sensitivity, a pass raises minority probability from 25% to 72.7%.*

<div data-cn-labs data-pagefind-ignore></div>

Restrict the illustrative calculation to two exhaustive answers, equally likely before voting. Three voters independently report the truth with probability $p$ under either answer. Two votes against one leave one net vote for the majority. The majority likelihood ratio is $p/(1-p)$, so the probability of the minority claim is $u=1-p$. The open-world example would need a third hypothesis unless the records had first resolved uncertainty.

Model the whole submission and checking process as a noisy test. Sensitivity $t$ is the chance of a pass given a true minority claim. Specificity $s$ is the chance of a failure given a false claim. These are practical counterparts to successful proof discovery and rejection of false claims. Even very high measured specificity cannot prove logical soundness. Assume the rates apply to this selected class of disagreements.

$$
P(\text{minority true}\mid\text{pass})=\frac{ut}{ut+(1-u)(1-s)}.
$$

Out of four hundred comparable splits, expect one hundred true minority claims and three hundred false ones. Eighty true claims and thirty false ones pass. Among passes the minority is right in $80/110$ cases. Among failures twenty true claims remain against 270 false ones, giving $20/290$, about 6.9%. The two branches average back to the original quarter when weighted by their probabilities.

A fully sound process with positive sensitivity assigns probability one after a pass. A perfectly sensitive process rules out the claim after a failure. A completely uninformative coin leaves both branches unchanged. If a branch has zero probability under a proposed model, conditioning on it is undefined. Observing it calls for checking the assumptions.

## Which disputes deserve a request?

Under equal loss for either wrong action, switch when the posterior exceeds one half. In the worked case accept a pass and keep the majority on failure. This saves eighty decisions and spoils thirty per four hundred. The expected accuracy gain is 0.125. A request costing more than that in units of one error has negative net value. A stronger majority might survive even a pass, in which case this test cannot improve the immediate choice.

A checked derivation from trusted premises can replace the challenged vote outright. If a model extracted the premises from a disputed document, weaken the opposing vote according to independently estimated test performance. Multiplying the same evidence twice would be particularly tempting when the checker reads the majority rationale. Estimate its performance conditional on what that rationale already revealed.

Lightman and colleagues distinguish supervision of intermediate steps from supervision of final outcomes on mathematical solutions. Lifshitz and colleagues combine verifiers prompted to examine different aspects of sampled candidates. For the parcel, assign separate reviewers to translation, premise coverage and rule use. Compare their selection with a single verifier reading the same candidates under the same token allowance. Reviewers sharing a mistaken translation can agree on every subsequent step.<sup>[5](#ref-5), [6](#ref-6)</sup>

**Open question.** Is it cheaper to request a whole derivation or ask which premise first failed? Following the error-location distinction studied by Tyen and colleagues, supply the missing stamp location to one arm and an unrestricted retry to another. Measure successful repairs per unit of total checking and search cost.<sup>[7](#ref-7)</sup>

## Summary

The missing stamp defeats the submitted proof. Establishing a ban requires its own derivation, and certifying ignorance requires ruling out both derivations. A fallible check earns its cost through the decisions its two possible outcomes can change.

## Active recall

<details>
<summary>1. Why does a closed superset certify ignorance?</summary>

Every rule consequence of the starting facts must lie in any closed superset. Excluding both signs therefore excludes every proof of either.

</details>

<details>
<summary>2. What changes when the stamp appears?</summary>

Express handling and the stamp now satisfy both premises. The next pass derives permission.

</details>

<details>
<summary>3. How many false approvals occur per four hundred splits in the preset?</summary>

Three hundred minority claims are false. Ten per cent of them pass, giving thirty approvals.

</details>

<details>
<summary>4. Why compare step and outcome supervision on the same candidates?</summary>

This holds the supply of solutions fixed. Differences then concern the ability to rank the available work.

</details>

<details>
<summary>5. Can perfect proof checking eliminate a translation error?</summary>

A derivation can be valid under an incorrect rule. Audit the mapping from the manual separately.

</details>

## References

1. <a id="ref-1"></a>Oyvind Tafjord, Bhavana Dalvi and Peter Clark. [ProofWriter: Generating Implications, Proofs, and Abductive Statements over Natural Language](https://aclanthology.org/2021.findings-acl.317/). Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021.
2. <a id="ref-2"></a>Peter Clark, Oyvind Tafjord and Kyle Richardson. [Transformers as Soft Reasoners over Language](https://arxiv.org/abs/2002.05867). arXiv:2002.05867 (2020).
3. <a id="ref-3"></a>Stanislas Polu and Ilya Sutskever. [Generative Language Modeling for Automated Theorem Proving](https://arxiv.org/abs/2009.03393). arXiv:2009.03393 (2020).
4. <a id="ref-4"></a>Mark Chen et al. [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374). arXiv:2107.03374 (2021).
5. <a id="ref-5"></a>Hunter Lightman et al. [Let's Verify Step by Step](https://arxiv.org/abs/2305.20050). arXiv:2305.20050 (2023).
6. <a id="ref-6"></a>Shalev Lifshitz, Sheila A. McIlraith and Yilun Du. [Multi-Agent Verification: Scaling Test-Time Compute with Multiple Verifiers](https://arxiv.org/abs/2502.20379). arXiv:2502.20379 (2025).
7. <a id="ref-7"></a>Gladys Tyen et al. [LLMs cannot find reasoning errors, but can correct them given the error location](https://arxiv.org/abs/2311.08516). arXiv:2311.08516 (2023).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
