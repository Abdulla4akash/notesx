---
subject: "Self Learning"
chapter: 17
title: "Opinion Dynamics and Simulated Populations — Can two similar populations vote differently?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="17">
<summary>Multi-Agent Systems <span>17 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/" aria-current="page"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Five residents score a proposed night bus at 0.12, 0.20, 0.28, 0.72 and 0.78 on a scale from zero to one. Only the last two support it above the voting threshold of one half. A simulation team generates a second neighbourhood with the same mean and variance. Its scores are 0.72, 0.64, 0.56, 0.12 and 0.06. Three now vote yes. A validation procedure checking only the two moments would approve a simulated majority that reverses the decision.

## Averaging on a network

Represent opinions at time $t$ by a column vector $x(t)$. In **DeGroot averaging** each person replaces their score by a weighted average of scores in the current round. The entry $W_{ij}$ is the weight person $i$ gives to person $j$. Every entry is nonnegative and each row sums to one. Self-weight represents attention to one's current view.<sup>[1](#ref-1)</sup>

$$
x(t+1)=Wx(t),\qquad x(t)=W^t x(0).
$$

A row of equal weights gives the population mean in one step. If every row gives all weight to the same resident, everyone instead adopts that resident's initial opinion. Both produce **consensus**, a common limiting value. Neither calculation establishes that the agreed view is accurate. No external observation has entered since the initial scores.

**Convergence result.** For a finite fixed matrix with a strongly connected influence network and positive self-weight at every node, powers converge to identical rows. Strong connectivity gives a path between any two people. Self-loops allow paths to be padded to a common length, so some power has every entry positive. Each block of that many rounds gives all rows a common positive share of every opinion. The range between the maximum and minimum contracts geometrically. The nested ranges therefore shrink to a point.<sup>[1](#ref-1)</sup>

The limiting weights form a probability row vector $v$ satisfying $vW=v$. Multiplying the update by $v$ shows that $vx(t)$ stays fixed. The consensus must equal $vx(0)$. The ordinary arithmetic mean is preserved when the columns also sum to one. For two people who simply copy each other, the scores swap every round. Positive self-weight was doing useful work. In conversation the assumption of fixed weights often fails before connectivity does.

## Remembering an initial position

In a **Friedkin–Johnsen** model each resident combines current social input with a persistent anchor, here the initial opinion. Put susceptibility parameters in a diagonal matrix $D$ with entries between zero and one.<sup>[2](#ref-2)</sup>

$$
x(t+1)=DWx(t)+(I-D)x(0).
$$

Zero susceptibility fixes a resident at the initial score. Unit susceptibility recovers ordinary averaging for that row. Giving oneself weight in DeGroot retains some of yesterday's opinion, which has already changed. The anchor injects a fraction of the original opinion at every step. If all susceptibilities are strictly below one, the largest row sum of $DW$ is below one. The update contracts distances in the maximum norm and has a unique fixed point for those anchors.

Take two residents with anchors zero and one. Both listen equally to both current opinions and give half their final weight to their anchor. Their first update gives 0.25 and 0.75. The mean remains one half, so subsequent updates return exactly the same pair. Persistent disagreement can be stable even when everybody listens to everybody else.

## Experiment

The **bounded-confidence** rule of Hegselmann and Krause makes the influence network depend on the current scores. At each round every person averages all opinions within distance $\epsilon$ of their own, including their own score and points exactly on the boundary. Compute every new value from the old vector before replacing it. A chain of overlapping neighbourhoods can transmit influence between people who initially ignore one another.<sup>[3](#ref-3)</sup>

<figure class="cn-figure" data-figure="17-opinion-dynamics-and-simulated-populations"><picture><img src="/multi-agent-systems/figures/17-opinion-dynamics-and-simulated-populations.svg" alt="Five trajectories collapse into two horizontal groups, three below the voting line and two above."></picture></figure>

*Figure 1. With radius 0.10 the original population reaches clusters at 0.20 and 0.75. Two of five vote yes after four rounds.*

<div data-cn-labs data-pagefind-ignore></div>

In the opening population the lowest resident hears only 0.12 and 0.20, reaching 0.16. The middle member of the low group hears all three and stays at 0.20. The third moves to 0.24. The upper pair both move to 0.75. The new low group spans only 0.08. At the next step all three hear one another and take their common mean of 0.20. The gap between groups then exceeds the radius and nothing else changes.

The illustrative experiment counts distinct scores at the selected round after rounding to nine decimal places. A cluster in an early frame can still move. Each person votes yes strictly above one half. The rule omits persuasion by reasons, changes in turnout and sampling from a larger population. At radius zero each distinct initial score survives. At 0.70 the whole range fits inside every neighbourhood and one update takes everyone to 0.42.

The reflected population uses $x'_i=0.84-x_i$. The original scores sum to 2.10, giving mean 0.42. Every deviation from that mean changes sign, so every squared deviation survives and the population variance stays 0.07552. Distances also survive reflection, and averages commute with it. At radius 0.10 the final clusters are therefore 0.64 for three residents and 0.09 for two. The voting threshold stays at 0.5 while reflection is about 0.42. The majority reverses.

## Interventions and decisions

An intervention can alter an initial opinion, a persistent anchor or the edges along which people listen. Cianfanelli and colleagues study interventions on innate opinions in large time-varying random networks with an objective involving average transient opinion. A planner targeting a majority at a specified date needs a different objective. Moving one voter from 0.49 to 0.51 can reverse a close election. Moving a committed supporter from 0.8 to one shifts the mean ten times as much without changing that vote.<sup>[4](#ref-4)</sup>

To test a network intervention, keep the same starting scores and randomise which links carry messages. Measure the mean, the number crossing the voting threshold and the final majority. Changing the radius can alter both who hears a message and the weight assigned to each existing neighbour. Holding exposure fixed would answer a different causal question.

## Simulated respondents

Argyle and colleagues condition GPT-3 on backstories drawn from American National Election Studies respondents and compare simulated choices with survey responses. Their vote prediction analysis covers three presidential elections and reports correspondence for several subgroups alongside weaker agreement for pure independents. Such correspondence depends on the population used to construct prompts and on the response being predicted.<sup>[5](#ref-5)</sup>

Wang, Morgenstern and Dickerson compare generated identity portrayals with human responses. Their diversity analysis uses four language models including GPT-4 and one hundred samples per question. They document misportrayal and reduced variation within groups. An aggregate association can survive even if varied reasons for the same vote are replaced by a narrow stereotype. Sampling more completions estimates the model's distribution more precisely. It cannot by itself correct a distorted conditional distribution.<sup>[6](#ref-6)</sup>

Validate separately against held-out human answers, within-group dispersion and changes after actual discussion. Two simulators can agree because they share training material. Agreement with another synthetic population leaves human behaviour unmeasured. The reflected neighbourhoods show how even a successful validation of dispersion can miss the quantity a decision maker needs.

**Generative social choice** asks how to construct collective alternatives or representative statements from open-ended input. Fish and colleagues study selecting a slate of statements to represent participants. Here a generator can propose formulations while people assess whether their views are represented. Audit whose positions remain uncovered and whether paraphrasing changes endorsement. Generating proposals and generating the electorate are different operations.<sup>[7](#ref-7)</sup>

**Open question.** Does a simulator reproduce which residents change their minds after a new transport survey? Record human responses before and after the same evidence. Compare individual transitions within groups as well as final vote totals.

## Summary

A network controls who influences whom. Anchors can sustain disagreement and a confidence radius can split the population. A matching mean and variance leave the majority undetermined, so validate the decision and the people it is intended to represent.

## Active recall

<details>
<summary>1. Why can consensus differ from the starting mean?</summary>

Unequal influence gives a nonuniform stationary weight vector. Consensus preserves that weighted average.

</details>

<details>
<summary>2. What changes at radius 0.70?</summary>

Every resident hears the entire population immediately. Both populations reach 0.42 and vote no.

</details>

<details>
<summary>3. Where does the reflected upper cluster settle at radius 0.10?</summary>

Reflect the original low cluster about 0.42. Subtract 0.20 from 0.84 to obtain 0.64 for three residents.

</details>

<details>
<summary>4. Can aggregate vote correspondence coexist with flattened portrayals?</summary>

Yes. Different reasons and response distributions can give similar aggregate proportions. Inspect diversity against human samples.

</details>

<details>
<summary>5. Why does the fixed-matrix proof fail for bounded confidence?</summary>

Neighbourhoods change with the scores. Groups can disconnect permanently, so a common positive influence across all rows can disappear.

</details>

## References

1. <a id="ref-1"></a>Morris H. DeGroot. [Reaching a Consensus](https://www.cse.cuhk.edu.hk/~cslui/CMSC5734/DeGroot-Reaching_a_concensus.pdf). Journal of the American Statistical Association 69 (1974).
2. <a id="ref-2"></a>Anton V. Proskurnikov and Roberto Tempo. [A Tutorial on Modeling and Analysis of Dynamic Social Networks. Part I](https://arxiv.org/abs/1701.06307). arXiv:1701.06307 (2017).
3. <a id="ref-3"></a>Rainer Hegselmann and Ulrich Krause. [Opinion Dynamics and Bounded Confidence Models, Analysis, and Simulation](https://jasss.soc.surrey.ac.uk/5/3/2/2.pdf). Journal of Artificial Societies and Social Simulation 5 (2002).
4. <a id="ref-4"></a>Leonardo Cianfanelli et al. [Optimal interventions in opinion dynamics on large-scale, time-varying, random networks](https://arxiv.org/abs/2509.02623). arXiv:2509.02623 (2025).
5. <a id="ref-5"></a>Lisa P. Argyle et al. [Out of One, Many: Using Language Models to Simulate Human Samples](https://arxiv.org/abs/2209.06899). arXiv:2209.06899 (2022).
6. <a id="ref-6"></a>Angelina Wang, Jamie Morgenstern and John P. Dickerson. [Large language models that replace human participants can harmfully misportray and flatten identity groups](https://arxiv.org/abs/2402.01908). arXiv:2402.01908 (2024).
7. <a id="ref-7"></a>Sara Fish et al. [Generative Social Choice](https://arxiv.org/abs/2309.01291). arXiv:2309.01291 (2023).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
