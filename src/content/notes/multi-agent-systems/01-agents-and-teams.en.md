---
subject: "Self Learning"
chapter: 1
title: "Agents and Teams — Who needs to hear the warning?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="01">
<summary>Multi-Agent Systems <span>01 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/" aria-current="page"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

Four dispatchers must choose a route for a van. Three recommend the bridge. The fourth has seen a closure notice and recommends the tunnel. A controller counts answers and sends the van to the bridge. A second controller asks for the most recent road inspection before making the same choice. It sends the van through the tunnel. Both controllers had access to exactly the same four dispatchers. They differed in which information reached the decision.

## Where one agent ends

An **agent** receives observations, keeps whatever state its design permits and chooses actions according to a policy. A policy assigns an action or a distribution over actions to each available history. A dispatcher might remember which roads it has inspected and decide whether to inspect another one, send a warning or commit to a route. Sending a message is an action because it changes what another dispatcher can do next.<sup>[1](#ref-1)</sup>

A **multi-agent system** contains several such decision makers whose actions affect one another through an environment or a communication channel. The boundary depends on the question. A map lookup returning a fixed record can enter the model as a tool. A mapping service that chooses which requests to answer under a quota has a policy worth representing separately. Counting processes on a server would miss this distinction.

A **cooperative** team shares a return, the total reward it seeks over an episode. Every dispatcher might earn one point for timely delivery and lose the cost of inspections. In a **competitive** game one player's success can come at another's expense. In a zero-sum version the other player receives the negative of the first player's payoff. A **mixed** setting combines common and conflicting incentives. Two carriers benefit from sharing a closure notice but each wants the last loading slot. An instruction to be helpful leaves that allocation problem unresolved.

## A team with private observations

A **decentralised partially observable Markov decision process**, or Dec-POMDP, gives a formal account of the cooperative case. Choose a finite horizon of decision steps and an initial distribution over hidden states. A state $s$ might record the actual closure, current van position and remaining time. The Markov assumption says that the state and joint action suffice to predict the next state. A dispatcher may have to remember a whole sequence of observations to reason about that state.<sup>[1](#ref-1)</sup>

Let $\mathbf u$ collect the agents’ actions. The transition law $T(s'\mid s,\mathbf u)$ moves the environment. The observation law $O(\mathbf o\mid s',\mathbf u)$ draws a vector of observations. Each agent sees its own component. A shared reward $R(s,\mathbf u)$ evaluates the joint move. Writing $h_i$ for agent $i$’s local history, a deterministic team specifies one function $u_i=f_i(h_i)$ per agent. The planning objective over horizon $H$ is

$$
\max_{f_1,\ldots,f_n}\mathbb E\left[\sum_{t=0}^{H-1} R(s_t,\mathbf u_t)\right].
$$

The expectation includes initial uncertainty, subsequent transitions and observation noise. Two histories that look identical to a given dispatcher must elicit the same action from its deterministic policy. A planner with access to every sensor could violate that constraint by accident. For example, it might prescribe different routes for the driver depending on a closure that only headquarters saw. Add a delivery step to make that plan executable. Put pending messages in the state and delivered messages in the observations.

**Theorem.** In the finite explicit formulation studied by Bernstein and colleagues, with horizon below the number of states and a fixed number of agents of at least two, deciding whether some joint policy reaches a specified expected reward is NEXP-complete. A policy tree can branch on every local observation. Even writing a candidate can take exponential space in the input length. Their hardness construction forces distributed choices to agree on a tiling. A practical dispatch system first departs from the theorem when it restricts the policies to a small family of routines. Worst-case complexity gives no runtime estimate for executing one such routine.<sup>[2](#ref-2)</sup>

## Roles and access

A language model can implement several policies with shared weights. Give a planner the timetable, a scout access to road reports, a critic the proposed route and a controller the authority to decide. A **role** specifies instructions, permissions and memory. A name alone leaves open whether the calls will behave differently.

An **orchestrator** selects the next speaker, constructs its input and handles termination. AutoGen's group chat manager illustrates speaker selection and broadcast. A tool loop such as ReAct interleaves reasoning with actions and their observed results. One agent can run such a loop on its own. A shared context can hold the current route, timestamps and citations. A private scratchpad lets a scout form an initial view before seeing the popular suggestion.<sup>[3](#ref-3), [4](#ref-4)</sup>

One useful implementation stores a claim together with its origin and expiry time. On a correction, the controller can identify which decisions used the old version. If it stores only the last natural-language summary, the warning may disappear when a later speaker shortens the thread. A complete transcript preserves more material but charges every reader for processing it.

## Experiment

Count a directed delivery whenever one recipient reads a packet. In a one-way chain each agent except the last sends to its successor. A star includes its hub among the $n$ agents and sends in both directions on every spoke. In a complete network every agent sends to every other agent. One synchronous exchange therefore costs respectively

$$
n-1,\qquad 2(n-1),\qquad n(n-1)
$$

deliveries. A hub receiving a warning in one exchange can include it in the next. The one-way chain needs three exchanges to move a warning from the first of four dispatchers to the last. A complete network needs one. These delays follow from the ban on forwarding within a step.

<figure class="cn-figure" data-figure="01-agents-and-teams"><picture><img src="/multi-agent-systems/figures/01-agents-and-teams.svg" alt="Three curves show linear costs for a chain and star and quadratic growth for a complete network."></picture></figure>

*Figure 1. Four agents exchange two rounds of packets through a hub. The dot marks 4,800 tokens.*

<div data-cn-labs data-pagefind-ignore></div>

The illustrative model tracks calls and packet deliveries. All agents produce an initial answer and one revision per exchange. Each call uses 200 fixed input tokens and emits 100 tokens. Sending the same output to several readers incurs one generation charge and a separate input charge for each reader. The calculation omits cache discounts, tool fees, variable lengths, earlier history and a paid final judge. A deterministic selector reads the final answers outside this accounting convention.

With four agents and two exchanges the star uses 12 calls and 12 deliveries. Its bill is $12(300)+12(100)=4800$ tokens. The complete graph uses 24 deliveries and 6,000 tokens. A single agent with the star's allowance could use one long call or make sixteen short calls of 300 tokens each. The latter allocation presumes that each input still fits its allowance. Longer running memory reduces that count.

## What earns the extra calls?

Start with the strongest feasible single agent using the same evidence, tools and total allowance. Include one strong call and a sampling baseline. In **self-consistency**, one model samples several reasoning paths and an aggregator picks the most frequent final answer. On GSM8K, Wang and colleagues found higher accuracy for LaMDA-137B with forty sampled paths than with greedy chain-of-thought decoding. Their comparison spends extra samples. It establishes a reason to include sampling before crediting any gain to conversation.<sup>[5](#ref-5)</sup>

In the debate protocol of Du and colleagues, agents first answer separately and then read other proposals before revising. Save those first answers and score a vote on them too. The PACE framework makes resource comparisons explicit. A parallel team can save wall time while spending more total tokens. Record both quantities and state which one constrains the decision.<sup>[6](#ref-6), [7](#ref-7)</sup>

**Open question.** Does the scout help because of its role or because it alone can retrieve the closure? Randomly assign retrieval permission while holding the role text fixed, then swap role instructions at fixed access. Compare timely arrivals on the same route problems. A benefit confined to privileged access supports a change in information supply.

## Summary

The dispatch failure arose because a vote discarded the reason for dissent. A team model specifies who observes each fact, who acts and when messages arrive. Compare the cost of delivering the warning with the cost of giving one capable agent the same evidence.

## Active recall

<details>
<summary>1. Why can a central plan fail at execution?</summary>

Two world states may demand different moves while producing the same local history. The driver needs a distinguishing observation or a message before choosing.

</details>

<details>
<summary>2. What changes if the hub may forward instantly?</summary>

Two spokes can then exchange information within one round. The round hides two serial operations, so its duration must include both.

</details>

<details>
<summary>3. How many deliveries do five agents make in three complete exchanges?</summary>

Each sends to four others. Five times four times three gives 60 deliveries, separate from the 20 generation calls including initial answers.

</details>

<details>
<summary>4. Why include a sampling baseline?</summary>

The LaMDA comparison shows that extra paths alone can improve a vote. Matching the sampling budget helps isolate the contribution of reading peers.

</details>

<details>
<summary>5. What breaks the fixed packet calculation?</summary>

If every call reads the entire thread, a packet incurs repeated charges in later rounds. Sum the actual context lengths for each recipient and step.

</details>

## References

1. <a id="ref-1"></a>Frans A. Oliehoek and Christopher Amato. [A Concise Introduction to Decentralized POMDPs](https://www.ccs.neu.edu/home/camato/publications/OliehoekAmato16book.pdf). Springer (2016), chapter 2.
2. <a id="ref-2"></a>Daniel S. Bernstein, Robert Givan, Neil Immerman and Shlomo Zilberstein. [The Complexity of Decentralized Control of Markov Decision Processes](https://cics.umass.edu/~immerman/pub/bgiz.pdf). Mathematics of Operations Research 27 (2002), 819–840.
3. <a id="ref-3"></a>Qingyun Wu et al. [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155). arXiv:2308.08155 (2023).
4. <a id="ref-4"></a>Shunyu Yao et al. [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629). arXiv:2210.03629 (2022).
5. <a id="ref-5"></a>Xuezhi Wang et al. [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://arxiv.org/abs/2203.11171). ICLR (2023).
6. <a id="ref-6"></a>Yilun Du et al. [Improving Factuality and Reasoning in Language Models through Multiagent Debate](https://proceedings.mlr.press/v235/du24e.html). ICML (2024).
7. <a id="ref-7"></a>Seyed Mahmoud Sajjadi Mohammadabadi. [PACE: More Agents, More Samples, or More Thinking? Untangling Coordination, Ensembling, and Test-Time Compute in Multi-Agent LLMs](https://arxiv.org/abs/2611.17610). arXiv:2611.17610 (2026).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
