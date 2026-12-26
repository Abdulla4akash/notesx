---
subject: "Self Learning"
chapter: 8
title: "Abstract Argumentation — Which objections survive a reply?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="08">
<summary>Multi-Agent Systems <span>08 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/" aria-current="page"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

A planning team debates opening a footpath. One agent presents a signed renewal of the access permit. Another says the permit has expired and objects to opening. A third recommends opening under the permit. Two surveyors separately disagree about whether a gate must stay locked. A chair counts three objections and postpones the decision. The count gives the expiry objection full weight even after somebody has produced the renewal.

## An attack graph

An **argument** gives a reason for a conclusion. In Dung's abstract framework we keep its identity and its relations to other arguments, setting aside its internal proof. A framework is a pair $(V,R)$ with a set of arguments $V$ and a directed relation $R$ on them. Write $a\to b$ when accepting the challenge made by $a$ would defeat $b$. Direction matters. Evidence of renewal undermines expiry, while the old expiry date need not undermine the signed renewal.<sup>[1](#ref-1)</sup>

Name the renewal A, the expiry objection B and the recommendation under the permit C. Let D argue that a safety order requires locking the gate and E that an exemption rules out that requirement. The starting graph has exactly four attacks.

$$
A\to B,\quad B\to C,\quad D\to E,\quad E\to D.
$$

C concerns permission under the access rules. D and E concern a separate safety condition. Accepting C alone therefore leaves open whether the team should physically unlock the gate. The graph records the scope of each dispute. A controller that turns C directly into an instruction to open has silently discarded the second condition.

An **extension** is a set selected by a stated acceptance rule, called a semantics. A set is **conflict-free** if no member attacks any member, including itself. The pair A and C passes this test. The pair B and C fails even though the attack runs in only one direction. A self-attacking argument cannot belong to a conflict-free set. The empty set always passes.

## Defence and admissibility

A set $S$ **defends** argument $a$ when every attacker of $a$ is attacked by some member of $S$. Different members may answer different attackers. An unattacked argument satisfies the condition for every set because there is no challenge to answer. Define the characteristic function $F(S)$ to be the set of all arguments defended by $S$.<sup>[1](#ref-1), [2](#ref-2)</sup>

For example, C on its own is conflict-free. B attacks it and C supplies no counterattack. In contrast A attacks B, so the singleton containing A already defends C even before C joins it. D can defend itself against E by attacking E. Self-defence of this kind differs from self-attack. Nobody can defend B because its attacker A has no attackers.

A set is **admissible** if it is conflict-free and defends every member, equivalently if it also satisfies $S\subseteq F(S)$. To enumerate the possibilities, choose one of the empty set, A alone or A together with C from the chain. Independently choose neither surveyor, D alone or E alone. All nine combinations are admissible. Choosing C without A leaves an unanswered objection. Choosing both surveyors introduces a conflict.

## Four semantics by hand

A **complete** extension is admissible and contains every argument it defends. Thus $S=F(S)$ as well as being conflict-free. All complete extensions contain A because it is unattacked. Each then defends C and must include it. With neither surveyor present neither is defended. Adding D defends D alone in that component, and adding E has the symmetric effect. The complete extensions are

$$
\{A,C\},\quad \{A,C,D\},\quad \{A,C,E\}.
$$

The **grounded** extension is the least complete extension under inclusion. Start from nothing. The first application of $F$ returns A. The second adds C. The third returns the same pair. Neither surveyor can enter through this procedure because each needs a reply to the other and the current set contains no such reply.

**Finite fixed-point result.** If $S$ is contained in $T$, all replies available in $S$ remain available in $T$. Hence $F$ is monotone under inclusion. Iteration from the empty set can only add arguments and must stabilise on a finite graph. It stays inside every fixed point by induction. To see why conflict-freeness survives, suppose two defended arguments attack one another in one direction. A defender of the target must attack the source. A defender of the source must then attack that defender, giving a conflict inside the previous set. This contradicts its conflict-freeness. The resulting fixed point is therefore complete and least. In a live conversation the fixed graph assumption fails as new attacks arrive.<sup>[1](#ref-1)</sup>

A **preferred** extension is an admissible set maximal under inclusion. No strictly larger admissible set contains it. This criterion allows incomparable choices of different sizes in general. Here only the two triples qualify. The pair can still admit a surveyor. A **stable** extension is conflict-free and attacks every argument outside it. Both triples attack B and the omitted surveyor. The pair leaves both surveyors untouched and fails. Stability can be impossible. In a directed triangle each singleton attacks just one outsider and each larger set contains a conflict.<sup>[3](#ref-3)</sup>

## Experiment

<figure class="cn-figure" data-figure="08-abstract-argumentation"><picture><img src="/multi-agent-systems/figures/08-abstract-argumentation.svg" alt="A attacks B, B attacks C and the two surveyors D and E attack each other. A and C are in."></picture></figure>

*Figure 1. Four active attacks leave two arguments accepted, one rejected and two open under grounded semantics.*

<div data-cn-labs data-pagefind-ignore></div>

The illustrative model keeps five nodes and five possible edges. An argument is labelled in when grounded, out when attacked by a grounded member and open otherwise. Status changes are measured against the separate components in the first setting. With every attack removed all five enter together. The model has no weights, timestamps or mechanism for reading the permit.

Enable the attack from C to D. This might represent a revised recommendation that explicitly challenges the scope of the safety order. A enters, then C, then E because C now defeats its only attacker D. D becomes out and E changes from open to in. Remove the attack from A to B while retaining the new link. B is now unattacked and defeats C. The surveyors return to an unresolved cycle. The argument that changed furthest away need never mention the permit. Work on changes to argumentation frameworks studies when extensions survive such interventions.<sup>[4](#ref-4)</sup>

## From a transcript to a graph

Split a message containing both a date and an interpretation into separate claims if an opponent could grant one and dispute the other. Keep the quotation and speaker as metadata. Ask two annotators to identify the target of each objection. A reply to a speaker may attack only a premise of that speaker's most recent argument. Repeated agreement with an earlier claim need not introduce a new independent node.

A **bipolar** framework adds a support relation. A site photograph could support the exemption claim. Support might mean that the photograph is sufficient evidence, that it is required evidence, or simply that it counts in favour. These interpretations license different inferences. Declare the intended one before propagating attacks along support links. The ordinary grounded calculation has no instruction for such an edge.<sup>[5](#ref-5)</sup>

**Open question.** Would a different reader draw the bridge from C to D? Give reviewers the original text, then a version narrowing C explicitly to permit validity. Compare the disputed edge and recompute the decision under each reading. Making this dependency visible gives a person a specific interpretation to contest, a central concern in work on contestable AI.<sup>[6](#ref-6)</sup>

## Summary

The renewal answers the objection to permission. It leaves the gate dispute open until a further connection is justified. Grounded acceptance records what survives without choosing a side in the cycle. Preferred and stable semantics admit both alternative resolutions here.

## Active recall

<details>
<summary>1. Why does A defend C?</summary>

B is the only attacker of C and A attacks B. Defence concerns replies to all attackers.

</details>

<details>
<summary>2. What if only D’s attack on E is removed in the original graph?</summary>

E becomes unattacked and enters with A. It defeats D. C enters on the next iteration.

</details>

<details>
<summary>3. How many admissible sets contain D?</summary>

With D fixed, E is excluded. The chain still allows nothing, A or A with C, giving three sets.

</details>

<details>
<summary>4. How could a disputed transcript edge be audited?</summary>

Retain its exact text and proposed target. Ask independent readers to mark the attack and compare the extensions with and without it.

</details>

<details>
<summary>5. Is an open argument false?</summary>

It lacks a grounded defence and a grounded defeat. Truth would require information beyond this acceptance rule.

</details>

## References

1. <a id="ref-1"></a>Phan Minh Dung. [On the acceptability of arguments and its fundamental role in nonmonotonic reasoning, logic programming and n-person games](https://cse-robotics.engr.tamu.edu/dshell/cs631/papers/dung95acceptability.pdf). Artificial Intelligence 77 (1995).
2. <a id="ref-2"></a>Ringo Baumann, Thomas Linsbichler and Stefan Woltran. [Verifiability of Argumentation Semantics](https://arxiv.org/abs/1603.09502). arXiv:1603.09502 (2016).
3. <a id="ref-3"></a>Giovanni Amendola and Francesco Ricca. [Paracoherent Answer Set Semantics meets Argumentation Frameworks](https://arxiv.org/abs/1907.09426). arXiv:1907.09426 (2019).
4. <a id="ref-4"></a>Claudette Cayrol, Florence Dupin de Saint-Cyr and Marie-Christine Lagasquie-Schiex. [Change in Abstract Argumentation Frameworks: Adding an Argument](https://arxiv.org/abs/1401.3838). Journal of Artificial Intelligence Research 38 (2010).
5. <a id="ref-5"></a>Leila Amgoud, Claudette Cayrol and Marie-Christine Lagasquie-Schiex. [On the bipolarity in argumentation frameworks](https://www.pims.math.ca/science/2004/NMR/papers/paper01.pdf). NMR (2004).
6. <a id="ref-6"></a>Francesco Leofante et al. [Contestable AI needs Computational Argumentation](https://arxiv.org/abs/2405.10729). arXiv:2405.10729 (2024).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
