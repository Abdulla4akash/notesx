---
subject: "Self Learning"
chapter: 7
title: "Judges and Reviewers — What does a passing grade certify?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="07">
<summary>Multi-Agent Systems <span>07 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/" aria-current="page"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Two tutors submit proofs that the sum of the first $n$ odd numbers is $n^2$. One adds the next odd number to the induction hypothesis. The other assumes the formula for the next integer and rearranges it to recover the hypothesis. A model judge gives both full credit. It recognises the identity and praises the algebra. The second tutor has yet to establish the required direction of implication or explain why every step reverses.

## Judgement as an action

A **judge** receives a task, candidate work and a rubric. It returns a choice, grade or decision to escalate. A **reviewer** can supply narrower information such as the first line whose justification fails. Define the target before selecting the model. A correct final expression, a valid derivation and an explanation suitable for a pupil are different targets. Two submissions may tie on the first while differing sharply on the others.

One approach to **scalable oversight** asks whether a weaker decision maker can choose well by inspecting a dispute between stronger participants. Irving, Christiano and Amodei propose an adversarial game. Each speaker wants its own answer chosen. With a limited transcript, one hopes that exposing a mistake is easier than concealing it against an informed opponent. An important failure case is a falsehood that needs more words to refute than the critic has left.<sup>[1](#ref-1)</sup>

Suppose both speakers have read a story and the judge sees only the question and their quotations. One speaker quotes a promise to arrive on Tuesday. Its opponent quotes the next paragraph cancelling the journey. An unaided judge lacks both pieces of information. A consultant might supply either, depending on its assigned answer. Debate gives a motivated opponent the opportunity to expose the omission. If both speakers misidentify the traveller, the opportunity may go unused.

## What the judge can see

Khan and colleagues study reading comprehension on QuALITY with models including GPT-4-Turbo and Claude 2.1. In their three-round design the two debaters have 150 words each per round and a consultant has 300. They report that more persuasive debaters improve judge accuracy under their optimisation procedures, whereas a more persuasive single consultant can reduce it. The word limit matches the amount presented to the judge. Generating and selecting stronger arguments can still consume extra computation.<sup>[2](#ref-2)</sup>

Kenton and colleagues use Gemini Pro 1.5 as the main debating model with weaker model judges, normally over three rounds. Debate beats direct answering in their extractive tasks where the speakers have privileged information. Results against direct answering are mixed on tasks without that asymmetry, including reasoning problems. An improvement over a randomly assigned consultant and an improvement over the judge solving the problem alone answer different questions.<sup>[3](#ref-3)</sup>

A **post-hoc judgement** takes a fixed profile of submitted opinions and returns a stance and explanation. Yin and colleagues formalise properties including repeatability on identical inputs, permutation independence and robustness to small changes of the profile. Permutation independence asks whether reordering complete opinions leaves the selected stance unchanged. References to “the first speaker” can legitimately move in the accompanying explanation. If a reply depends on an earlier question, preserve that structure when rearranging the material.<sup>[4](#ref-4)</sup>

A constant judge passes the permutation test and can still be useless. Conversely a correctly implemented threshold can be sensitive near its boundary. Two almost identical numerical grades can fall on opposite sides of a pass mark. Specify a distance between profiles, the output being compared and whether the test concerns a deterministic response or a distribution over repeated samples.

## Experiment

<figure class="cn-figure" data-figure="07-judges-and-reviewers"><picture><img src="/multi-agent-systems/figures/07-judges-and-reviewers.svg" alt="Flag precision increases with the proportion of defective submissions, above the diagonal for random flagging."></picture></figure>

*Figure 1. At 10% prevalence, 90% sensitivity and 95% specificity, two thirds of flags identify defects.*

<div data-cn-labs data-pagefind-ignore></div>

Treat a flag as a positive test for an error. **Sensitivity** $t$ is the fraction of defective submissions flagged. **Specificity** $s$ is the fraction of sound submissions allowed through. Let $e$ be the incoming fraction defective. The **precision** of flags is the proportion of flagged work that really contains an error.

$$
P(\text{error}\mid\text{flag})=\frac{et}{et+(1-e)(1-s)}.
$$

Among a thousand illustrative submissions, one hundred contain an error. The judge catches ninety and misses ten. Of nine hundred sound submissions it flags forty-five. Thus ninety of 135 flags are justified. Automatically overturning every flagged answer sacrifices forty-five correct responses. Asking a human to inspect each flag instead creates a queue of 135 reviews. The model counts expected events and omits the success rate and cost of those reviews.

Reduce prevalence to one per cent while keeping both conditional rates fixed. Expected true flags fall to nine and false flags increase to 49.5 per thousand. Fewer than one in six flags now identify a real fault. A judge calibrated on rough drafts may generate an expensive stream of false alarms on polished solutions. Measure performance at the intended stage of the pipeline.

## Catching shortcuts

Randomise the order of paired solutions, then swap them and map the choice back to the author. A systematic preference for a position is **position bias**. **Self-preference** concerns elevated scores for a judge's own outputs. Hide authorship, cross generators with judges and compare within bands of independently assessed quality. A higher score for one generator could otherwise reflect better work. Zheng and colleagues examine these issues in comparisons involving GPT-4, GPT-3.5 and other assistants.<sup>[5](#ref-5)</sup>

For absolute grades, plot the difference between judge and expert scores against the expert grade. Persistent positive differences indicate **score inflation**. A uniform bonus can preserve every pairwise ranking while admitting too many inadequate proofs. Agreement between two lenient judges will also conceal the problem. Retain independent expert grades and disagreements about the rubric.

REFLECT constructs local interventions in research traces, making the location of an introduced failure available to the evaluator. QEDBench compares university mathematics grading against human experts under different rubric conditions. Planted faults give a controlled contrast. Expert assessments of naturally occurring solutions test whether the chosen faults resemble what matters in practice. A planted contradiction with conspicuously different formatting may be easy to detect for an irrelevant reason.<sup>[6](#ref-6), [7](#ref-7)</sup>

**Shortcut learning** occurs when a predictive cue substitutes for the intended operation. McCoy, Pavlick and Linzen construct inference examples where familiar syntactic heuristics fail. Apply the same logic to the tutors. Write a valid induction step $n^2+(2n+1)=(n+1)^2$. In its twin replace the added term by $2n-1$ and retain the correct final formula. Match wording and layout. A judge approving both may be reading only the conclusion. Ask for the first faulty equality and include valid twins to expose indiscriminate criticism.<sup>[8](#ref-8)</sup>

## Routing a review

A **mixture of experts** uses a routing function to select one or more specialised components for an input. MoRSE separates role and subtask expertise using a learned router. A simpler controller sends equalities to a symbolic evaluator and textual entailments to a language reviewer. Evaluate routing errors separately by replaying each item with an expert assignment supplied by an annotator. Include the router's inference cost and cases where no specialist is appropriate.<sup>[9](#ref-9)</sup>

**Open question.** Can the router detect that a polished proof needs logical inspection? Hold the conclusion fixed and alternate arithmetic and implication errors. Measure detection separately for each type under a fixed review allowance. A gain confined to arithmetic would recommend a narrower deployment.

## Summary

Both tutors knew the answer. The grade was meant to certify the reasoning. Test judges with controlled changes to decisive steps, calibrate their flags against the incoming error rate and account for the correct work that review can overturn.

## Active recall

<details>
<summary>1. Why can two opposing speakers help a weak judge?</summary>

Each can expose evidence omitted by the other. This depends on access to evidence and room to make the rebuttal.

</details>

<details>
<summary>2. What happens to precision as defects become rare?</summary>

At fixed nonzero false-alarm rate, false flags increasingly outnumber true ones and precision approaches zero.

</details>

<details>
<summary>3. How many sound submissions survive in the preset?</summary>

Of nine hundred sound submissions, 95% pass. That leaves 855.

</details>

<details>
<summary>4. What does a matched proof pair reveal?</summary>

Changing one decisive equality while preserving the conclusion tests sensitivity to the reasoning independently of recognising the answer.

</details>

<details>
<summary>5. Can an order-invariant judge be trusted automatically?</summary>

A judge that always approves is invariant. Its sensitivity to defects is zero.

</details>

## References

1. <a id="ref-1"></a>Geoffrey Irving, Paul Christiano and Dario Amodei. [AI safety via debate](https://arxiv.org/abs/1805.00899). arXiv:1805.00899 (2018).
2. <a id="ref-2"></a>Akbir Khan et al. [Debating with More Persuasive LLMs Leads to More Truthful Answers](https://arxiv.org/abs/2402.06782). arXiv:2402.06782 (2024).
3. <a id="ref-3"></a>Zachary Kenton et al. [On scalable oversight with weak LLMs judging strong LLMs](https://arxiv.org/abs/2407.04622). arXiv:2407.04622 (2024).
4. <a id="ref-4"></a>Xiang Yin et al. [A Theory of Post-hoc Debate Judgement](https://arxiv.org/abs/2608.19002). arXiv:2608.19002 (2026).
5. <a id="ref-5"></a>Lianmin Zheng et al. [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685). arXiv:2306.05685 (2023).
6. <a id="ref-6"></a>Leyao Wang et al. [Time to REFLECT: Can We Trust LLM Judges for Evidence-based Research Agents?](https://arxiv.org/abs/2605.19196). arXiv:2605.19196 (2026).
7. <a id="ref-7"></a>Santiago Gonzalez et al. [QEDBENCH: Quantifying the Alignment Gap in Automated Evaluation of University-Level Mathematical Proofs](https://arxiv.org/abs/2602.20629). arXiv:2602.20629 (2026).
8. <a id="ref-8"></a>R. Thomas McCoy, Ellie Pavlick and Tal Linzen. [Right for the Wrong Reasons: Diagnosing Syntactic Heuristics in Natural Language Inference](https://aclanthology.org/P19-1334/). ACL (2019).
9. <a id="ref-9"></a>Peiwen Li et al. [MoRSE: Task-Oriented Multi-Agent System with Mixture of Role-Subtask Experts](https://arxiv.org/abs/2608.09251). arXiv:2608.09251 (2026).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
