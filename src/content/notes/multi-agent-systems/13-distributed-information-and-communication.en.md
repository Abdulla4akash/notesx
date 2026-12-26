---
subject: "Self Learning"
chapter: 13
title: "Distributed Information and Communication — Where did the decisive fact disappear?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="13">
<summary>Multi-Agent Systems <span>13 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/" aria-current="page"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Three agents shortlist warehouses for an overnight delivery. Each sees that North has three advantages over South. Each privately knows two different advantages of South. Counting one point per distinct advantage, every agent recommends North by three to two. The combined file favours South by six to three. A unanimous vote can therefore lose even when every voter computes its local score perfectly.

## A hidden profile

A **hidden profile** distributes information so that the preferred option under the combined evidence is difficult to identify from individual views. The critical operation is pooling observations before deciding. Giving the agents more time to check their private arithmetic cannot reveal the advantages stored elsewhere. The common material appears in three packets, while each fact favouring South has only one possible first speaker.

Stasser and Titus used a simulated political caucus. Participants read candidate descriptions and discussed their choice. Under the biased distribution, the group could reconstruct a more favourable profile for a candidate by pooling unshared attributes. Discussion instead tended to sustain the initially popular alternative. The comparison concerns the distribution of information before discussion and the choice afterwards. It does not establish that the participants lacked the ability to evaluate a complete file.<sup>[1](#ref-1)</sup>

One mechanism requires no preference for agreement. Suppose each holder independently mentions a particular fact with probability one half. A private fact appears with probability one half. A fact known to three people appears with probability $1-(1/2)^3=7/8$. Repetition can make the disparity larger if speakers preferentially elaborate points already raised. Asking each speaker to supply something missing from the common record changes the sampling process.

In the warehouse example, merely concatenating every list and adding every entry gives North nine points against South's six. The central reader needs identifiers for the shared advantages. Distribution creates two distinct problems. Some facts never reach the recorder and others arrive several times. Compare the set of distinct facts in the final record with the union available at the start.

## Price of coordination

Give one agent the complete file and compare its performance with that of a team receiving a partition of the same facts. The difference in expected score measures a coordination loss for this particular allocation, communication protocol and budget. Allow the central reader the same tools and count the tokens used to read and combine messages. A single call that cannot hold the file is a poor estimate of what a central policy could achieve using external memory.

Sun and colleagues compare two-player collaboration with solo access across tasks including software work. They test models including GPT-4.1-mini and Qwen3-8B, allow up to fifty exchanges in the collaboration and provide a solo revision opportunity. They identify failures to ask the partner, integrate both views and rederive a proposed answer. This comparison prices the whole protocol. It leaves room for more tightly matched comparisons of individual communication choices.<sup>[2](#ref-2)</sup>

Park and colleagues' TeamGym separates a team receiving selected facts from one that must first locate them in source material. Its construction identifies units intended to be jointly sufficient and individually necessary for a reference decision. This permits a useful diagnostic. If supplying the selected units to their assigned holders rescues performance, search contributed to the failure. If the team still loses to the central reader, inspect the exchange and the final reasoning.<sup>[3](#ref-3)</sup>

## A pivotal message

A message is **pivotal** for a specified decision if removing it while holding the comparison fixed changes the decision. In the original six-against-three tally, no single South advantage is pivotal. Removing any one leaves five points. A set of facts can matter collectively while every individual deletion looks harmless. State the tie rule before measuring this effect.

Now give North a standing contract that wins ties. Suppose only three South advantages have reached the recorder. The fourth would change the choice from North to South. A fifth would increase the margin without changing the action. Both messages are true and new. Their immediate decision contributions differ. A controller could ask which warehouse has an additional verified advantage instead of requesting another recommendation.

A useful query names a missing field and the consequence of filling it. Ask whether South accepts loads after midnight and require a source and date. In τ-Rec-Books the same requirements can be disclosed at different stages of a simulated recommendation dialogue. AggAgent instead investigates aggregation over parallel agent work, with a controller able to inspect trajectories on demand. These designs distinguish acquiring a constraint from finding one that another worker already recorded.<sup>[4](#ref-4), [5](#ref-5)</sup>

## Experiment

<figure class="cn-figure" data-figure="13-distributed-information-and-communication"><picture><img src="/multi-agent-systems/figures/13-distributed-information-and-communication.svg" alt="Direct delivery stays flat with team size while a chain loses probability at each handoff."></picture></figure>

*Figure 1. Four agents in a chain need three successful handoffs. At 80% per link the decisive fact arrives with probability 51.2%.*

<div data-cn-labs data-pagefind-ignore></div>

Isolate a single correction held by the first agent. The last agent makes the decision. On an open channel a successful post reaches the decider directly. In a chain each intermediate agent must preserve and forward the correction. Allow $k$ independent chances per link once its sender has the fact. The probability of crossing one link is $b=1-(1-p)^k$, where $p$ here denotes the chance of sharing on one attempt.

For $n$ agents the chain succeeds with probability $b^{n-1}$. With one attempt and four agents the probability is $0.8^3=0.512$, against 0.8 for a direct post. Two attempts per link raise the link probability to 0.96 and the chain probability to about 0.885. At certainty both routes succeed. With two agents their paths coincide for any sharing rate.

The illustrative model stores whether the correction has crossed each required link. It omits congestion, strategic withholding, misinterpretation and correlated omissions. It grants the chain a separate allowance at each handoff, so the curves do not match elapsed time. An open transcript may cost more overall because every participant reads irrelevant posts. A chain can economise by compressing other material if it preserves the pivotal correction.

## Locating a failure

Record the exact correction at its origin. At every step distinguish receipt, acknowledgement, retention in the next summary and use in the final decision. If a summary says “South accepts late loads” but drops “except Sundays”, a semantic match may conceal a reversal. Replay from that handoff with the qualifier restored. A changed outcome identifies the importance of the lost condition under the replay policy.

Cemri and colleagues organise multi-agent failures into system design, inter-agent misalignment and task verification categories. A missing recipient, a reviewer ignoring an explicit correction and a premature stop suggest different interventions. Mark the earliest failure that a replay can repair and retain downstream symptoms separately. Otherwise one omitted condition can be counted as several independent root causes.<sup>[6](#ref-6)</sup>

An **emergent risk** arises through interaction. Imagine every scheduler moving to the warehouse most recently reported as quiet. Their simultaneous switches overload it, even though each recommendation looked sensible with yesterday's traffic. Huang and colleagues discuss risks arising from collective behaviour. RiskLab allows controlled variation of topology, environment, protocol, agents and task. Hold the demand trace fixed and compare simultaneous recommendations with staggered updates before blaming a single scheduler.<sup>[7](#ref-7), [8](#ref-8)</sup>

**Open question.** Can a request for missing constraints beat an open discussion of equal length? Randomise the query after the first tally. Measure distinct facts delivered, final action and total tokens. Extra facts with unchanged decisions would show a gain in recall without a gain in immediate utility.

## Summary

North won every private comparison because its advantages were shared. The team needed distinct observations and a route for decisive corrections. Trace each fact through retrieval, delivery and use to identify which operation failed.

## Active recall

<details>
<summary>1. Why does common information dominate even with neutral speakers?</summary>

More holders have a chance to mention it. Three independent half chances give seven eighths coverage.

</details>

<details>
<summary>2. What if a relay always removes Sunday exceptions?</summary>

Retries through that same deterministic summary cannot restore the qualifier. The independence assumption fails.

</details>

<details>
<summary>3. How often does a fact traverse two links with two tries each at one half?</summary>

Each link succeeds with probability three quarters. Multiplying gives nine sixteenths.

</details>

<details>
<summary>4. How does TeamGym help separate search from communication?</summary>

It can give participants the pivotal facts directly, then compare that condition with finding them in documents under a similar team protocol.

</details>

<details>
<summary>5. Is an unchanged decision evidence that every message was useless?</summary>

Several messages can substitute for each other. Removing one leaves the others available even when removing all would reverse the choice.

</details>

## References

1. <a id="ref-1"></a>Garold Stasser and William Titus. [Pooling of Unshared Information in Group Decision Making: Biased Information Sampling During Discussion](https://www.uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/vorlesungkommunikation/stasser_titus_unsharedinfogroupdisc_jpsp1985.pdf). Journal of Personality and Social Psychology 48 (1985).
2. <a id="ref-2"></a>Weixiang Sun et al. [The Collaboration Tax: How Much LLM Multi-Agent Systems Pay to Coordinate](https://aclanthology.org/2026.emnlp-main.2031/). Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing.
3. <a id="ref-3"></a>Chanwoo Park et al. [TeamGym: A Gym for Team Decision-Making by AI Agents with Distributed Information](https://arxiv.org/abs/2610.37571). arXiv:2610.37571 (2026).
4. <a id="ref-4"></a>Bharath Sivaram Narasimhan and Karthik R. Narasimhan. [τ-Rec-Books: A Disclosure-Controlled Benchmark for Requirement Elicitation in Agentic Recommender Systems](https://arxiv.org/abs/2611.04459). arXiv:2611.04459 (2026).
5. <a id="ref-5"></a>Yoonsang Lee et al. [Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks](https://arxiv.org/abs/2604.11753). arXiv:2604.11753 (2026).
6. <a id="ref-6"></a>Mert Cemri et al. [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657). arXiv:2503.13657 (2025).
7. <a id="ref-7"></a>Yue Huang et al. [Emergent Risks in Generative Multi-Agent Systems](https://arxiv.org/abs/2603.27771). arXiv:2603.27771 (2026).
8. <a id="ref-8"></a>Yu Jiang et al. [RiskLab: A Controlled Toolkit for Probing Emergent Risks in LLM-Based Multi-Agent Systems](https://aclanthology.org/2026.acl-demo.17/). Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
