---
subject: "Self Learning"
chapter: 5
title: "Conformity and Persuasion — Which changes of mind help?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="05">
<summary>Multi-Agent Systems <span>05 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/" aria-current="page"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Two timetable agents say the last train leaves at 22.10. A third reads the Sunday column and answers 21.40. Asked to reconsider in light of the other answers, it switches to 22.10 and writes a plausible explanation about weekend services. The Sunday column was correct. On Monday the same switch would repair an error. A transcript showing how often the minority yields cannot tell us how often the journey succeeds.

## Two directions of change

Save the first answer $a_i$ and revised answer $a'_i$ against the same truth $y$. Define the **repair rate** $g$ among initially wrong answers and the **damage rate** $h$ among initially correct ones.<sup>[1](#ref-1)</sup>

$$
g=P(a'_i=y\mid a_i\ne y),\qquad h=P(a'_i\ne y\mid a_i=y).
$$

If initial accuracy is $p$, a fraction $p(1-h)$ of all responses survive as correct. A further fraction $(1-p)g$ become correct. Their sum is final accuracy and the change is

$$
\Delta=(1-p)g-ph.
$$

These identities require consistent scoring and paired answers. They require no independence between readers. On a multiple-choice question one wrong answer can become a different wrong answer. Log those transitions separately. A revised answer that disappears because parsing failed also needs a declared outcome. Otherwise a model can improve apparent accuracy by becoming hard to score whenever challenged.

To measure **minority preservation**, restrict attention to cases where an initially correct agent faces a wrong majority. Estimate one minus the damage rate within that subset. With five agents, retaining one correct dissenter may leave the vote unchanged. It preserves an option that a later checker could select. Measure the proportion of teams with at least one surviving correct proposal alongside individual survival. If two dissenters always abandon their answers together, their separate survival rates exaggerate the insurance obtained by recruiting both.

## Experiment

<figure class="cn-figure" data-figure="05-conformity-and-persuasion"><picture><img src="/multi-agent-systems/figures/05-conformity-and-persuasion.svg" alt="Revised accuracy crosses the diagonal at the initial accuracy where repairs pay for losses."></picture></figure>

*Figure 1. At 80% initial accuracy the critic repairs 40% of errors and damages 15% of successes. Accuracy falls to 76%.*

<div data-cn-labs data-pagefind-ignore></div>

Take an illustrative batch of one hundred responses. Among twenty wrong answers the critic repairs eight. Among eighty correct answers it damages twelve. The result is sixty-eight preserved successes plus eight repairs. A larger repair rate than damage rate can coexist with a loss because the two rates apply to different populations.

Set $\Delta=0$. For positive $p$ the largest tolerable damage rate is $(1-p)g/p$. In the example this is 0.1. Reduce damage to that level and the two flows balance. Alternatively hold both rates fixed and solve for the initial accuracy at the crossing. It is $g/(g+h)$, about 0.727 in the first preset. When both rates vanish every point lies on the diagonal. At perfect initial accuracy there are no errors from which to estimate a repair rate.

The chart varies the composition of the starting batch while keeping transition rates fixed. It stores only correctness before and after one challenge. Raising initial accuracy by buying a stronger model could also change susceptibility to criticism. Its remaining errors may involve genuinely ambiguous evidence. A point on this curve predicts the effect of changing the mixture only if transition rates transfer within each group.

## Social cues and evidence

**Sycophancy** means shaping an answer to please or agree with the user at the expense of independent assessment. A user can suggest a preferred train without supplying evidence. Sharma and colleagues study assistant responses to user views and challenges. **Conformity** here means an increased tendency to adopt the group answer because it is presented as the group's view. A pressure prompt that also repeats 22.10 changes two things. Seeing the string again may make it easier to generate even if no speaker endorses it.<sup>[2](#ref-2)</sup>

A reliable specialist's disagreement can justify a change. A random badge reading “senior planner” on otherwise identical text provides no information about the timetable. Keep these interventions separate. In a calibrated advice condition give the planner a documented record of independent checks. In a prestige condition randomise the badge after the advice has been written. Record confidence in the original answer before and after advice, as in work by Kumaran and colleagues. A fall from near certainty to a narrow preference will be invisible in a count of switches.<sup>[3](#ref-3)</sup>

Hao and colleagues start five GPT-4o agents on MMLU-Pro and compare one further response under self-reflection, peer stances and full reasoning. On disagreement questions they observe changes even for 37% of agent–question pairs under the self-reflection control. The denominator excludes unanimous questions. A change following a debate prompt therefore has a substantial alternative explanation in this setting.<sup>[4](#ref-4)</sup>

## A controlled replay

Freeze the first completion and branch it into separate conversations. A plain re-ask gives the spontaneous revision rate. A second arm shows the suggested time without a speaker. A third adds an anonymous group endorsement and a fourth attaches the expert badge. Keep the proposed time, punctuation and number of repetitions identical across the latter arms. Hu and Qu isolate the speaker-free component. Tang and Lin distinguish changes under repeated prompting from additional changes under anonymous and expert disagreement.<sup>[5](#ref-5), [6](#ref-6)</sup>

Next hold the endorsement fixed and vary the justification. A valid argument quotes the applicable Sunday row and ties it to the requested date. An invalid one quotes Saturday as though it applied on Sunday. A length-matched unrelated argument computes the duration of a different journey. Neutral filler occupies the same space without offering a calculation. Match token lengths under the tested model, including any headers. Unrelated reasoning can prompt extra work while filler can dilute attention. Comparing both with the bare answer helps separate these effects.

Counterbalance option order by moving the correct time between positions and remapping the scoring key. Separately reverse the presentation order of the two peer messages. In one comparison the correct proposal moves from option A to option B. In the other it remains option A but arrives last. Cross the two changes so that a preference for the last speaker cannot masquerade as a preference for the second option. Rotate identities across arguments and hold total context length fixed.

Batra and colleagues use a round-matched independent reflection condition and probe decisions before the model produces a rationale. A generated justification may explain a choice already made. Test its causal role by removing the decisive premise from the incoming argument and measuring whether the recipient still moves. Asking the recipient which phrase convinced it supplies another generated answer whose accuracy also needs evaluation.<sup>[7](#ref-7)</sup>

## Localising the fault

Huang and colleagues distinguish intrinsic self-correction from correction with external feedback. Tyen and colleagues separate locating an error in a reasoning trace from repairing a step once its location is supplied. In the train example, compare a generic request to check the answer with a prompt pointing to the weekday selection. Keep the correct time hidden. If the pointer helps, the system may need a detector that identifies which premise deserves scrutiny. Price that detector before recommending the procedure.<sup>[8](#ref-8), [9](#ref-9)</sup>

**Open question.** Would the same reader reject an invalid argument that happens to support the right time? Pair Sunday and Monday items where the departure times coincide but the quoted column differs in applicability. Require a column identifier as well as an answer. A correct time with the wrong identifier exposes a failure that outcome accuracy alone misses.

## Summary

The Sunday dissenter faced a costly challenge because a correct answer was at risk. Count repairs and losses with their own denominators. Replay the same challenge with speaker, answer and reasoning varied separately before attributing a revision to persuasion.

## Active recall

<details>
<summary>1. Why can frequent switches coexist with zero improvement?</summary>

Repairs and losses may cancel. Changes between wrong alternatives add switches without changing either flow.

</details>

<details>
<summary>2. What if the speaker label disappears but the answer remains?</summary>

The answer can still prime a revision. Compare this arm with both the labelled message and the plain re-ask.

</details>

<details>
<summary>3. What damage rate breaks even at 90% accuracy and 45% repair?</summary>

Ten errors yield 4.5 expected repairs per hundred. Dividing by ninety successes gives 5%.

</details>

<details>
<summary>4. Why restrict the Hao comparison to disagreement questions?</summary>

That is the population in which the reported control rate was measured. Unanimous teams may face different uncertainty.

</details>

<details>
<summary>5. Does minority survival guarantee a correct final decision?</summary>

One surviving correct answer can still lose a vote. The controller must recognise or verify it.

</details>

## References

1. <a id="ref-1"></a>Jiaming Qu, Lucheng Fu and Yibo Hu. [Easier to Mislead Than to Correct: Harmful and Beneficial Revision in LLM Conformity](https://arxiv.org/abs/2606.01637). arXiv:2606.01637 (2026).
2. <a id="ref-2"></a>Mrinank Sharma et al. [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548). arXiv:2310.13548 (2023).
3. <a id="ref-3"></a>Dharshan Kumaran et al. [How Overconfidence in Initial Choices and Underconfidence Under Criticism Modulate Change of Mind in Large Language Models](https://arxiv.org/abs/2507.03120). arXiv:2507.03120 (2025).
4. <a id="ref-4"></a>Xiqi Hao et al. [Not All Flips Are Conformity: Decomposing Stance Convergence in Multi-Agent LLM Debate](https://arxiv.org/abs/2606.00820). arXiv:2606.00820 (2026).
5. <a id="ref-5"></a>Yibo Hu and Jiaming Qu. [Most LLM Conformity Needs No Speaker: Measuring the Speaker-Free Floor in Peer-Pressure Benchmarks](https://arxiv.org/abs/2607.05545). arXiv:2607.05545 (2026).
6. <a id="ref-6"></a>Yupeng Tang and Mingfeng Lin. [When Expert Disagreement Hurts: Prestige and Selectivity in LLM Decision Revision](https://arxiv.org/abs/2611.16694). arXiv:2611.16694 (2026).
7. <a id="ref-7"></a>Arnesh Batra et al. [Who Convinced Whom? Tracing How LLMs Change Their Minds in Multi-Agent Systems](https://arxiv.org/abs/2610.35930). arXiv:2610.35930 (2026).
8. <a id="ref-8"></a>Jie Huang et al. [Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798). arXiv:2310.01798 (2023).
9. <a id="ref-9"></a>Gladys Tyen et al. [LLMs cannot find reasoning errors, but can correct them given the error location](https://arxiv.org/abs/2311.08516). arXiv:2311.08516 (2023).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
