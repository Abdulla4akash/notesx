---
subject: "Self Learning"
chapter: 15
title: "Second Opinions Under Deadlines — Can a better answer arrive too late?"
language: en
---

<!-- Source: github.com/Abdulla4akash/multi-agent-systems. Edit the original note. -->
<link rel="stylesheet" href="/multi-agent-systems/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="15">
<summary>Multi-Agent Systems <span>15 / 18</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/multi-agent-systems/01-agents-and-teams/en/"><span>01</span> Agents and Teams</a></li><li><a href="/multi-agent-systems/02-voting-and-independent-errors/en/"><span>02</span> Voting and Independent Errors</a></li><li><a href="/multi-agent-systems/03-sequential-voting-and-stopping/en/"><span>03</span> Sequential Voting and Stopping</a></li><li><a href="/multi-agent-systems/04-multi-agent-debate/en/"><span>04</span> Multi-Agent Debate</a></li><li><a href="/multi-agent-systems/05-conformity-and-persuasion/en/"><span>05</span> Conformity and Persuasion</a></li><li><a href="/multi-agent-systems/06-verification-and-checked-proofs/en/"><span>06</span> Verification and Checked Proofs</a></li><li><a href="/multi-agent-systems/07-judges-and-reviewers/en/"><span>07</span> Judges and Reviewers</a></li><li><a href="/multi-agent-systems/08-abstract-argumentation/en/"><span>08</span> Abstract Argumentation</a></li><li><a href="/multi-agent-systems/09-quantitative-argumentation/en/"><span>09</span> Quantitative Argumentation</a></li><li><a href="/multi-agent-systems/10-combining-evidence/en/"><span>10</span> Combining Evidence</a></li><li><a href="/multi-agent-systems/11-source-dependence-and-provenance/en/"><span>11</span> Source Dependence and Provenance</a></li><li><a href="/multi-agent-systems/12-revision-and-conflicting-evidence/en/"><span>12</span> Revision and Conflicting Evidence</a></li><li><a href="/multi-agent-systems/13-distributed-information-and-communication/en/"><span>13</span> Distributed Information and Communication</a></li><li><a href="/multi-agent-systems/14-value-of-information/en/"><span>14</span> Value of Information</a></li><li><a href="/multi-agent-systems/15-second-opinions-under-deadlines/en/" aria-current="page"><span>15</span> Second Opinions Under Deadlines</a></li><li><a href="/multi-agent-systems/16-multi-agent-reinforcement-learning/en/"><span>16</span> Multi-Agent Reinforcement Learning</a></li><li><a href="/multi-agent-systems/17-opinion-dynamics-and-simulated-populations/en/"><span>17</span> Opinion Dynamics and Simulated Populations</a></li><li><a href="/multi-agent-systems/18-evaluating-multi-agent-systems/en/"><span>18</span> Evaluating Multi-Agent Systems</a></li></ol></nav>
</details>

A help desk has one inference worker. It answers a ticket correctly, then spends another second asking a critic to confirm the answer. The next ticket misses its deadline while waiting. On another shift the critic catches a mistaken refund and saves a customer a second call. Counting corrections on reviewed tickets ignores the customers behind them.

## A queue from first principles

Let questions arrive according to a Poisson process of rate $\lambda$ per second. Counts in disjoint intervals are independent. The gap between arrivals is exponential with mean $1/\lambda$. An idle worker starts immediately. Otherwise questions wait in arrival order. Service durations are independent exponential draws of rate $\mu$ per second, independent of arrivals. The two M symbols in **M/M/1** refer to memoryless arrival gaps and service times. The final one counts workers.<sup>[1](#ref-1)</sup>

Memorylessness means that, conditional on still being in service, the remaining time has the original distribution. The number $N$ in the system, including the job currently being served, therefore suffices as the state. An arrival increases it by one. When it is positive a completion decreases it by one. In a short interval of length $h$ these events have respective probabilities approximately $\lambda h$ and $\mu h$, with multiple events negligible to first order.

Write $u=\lambda/\mu$ for **utilisation**, the fraction of capacity required by arrivals. For a stationary distribution the rate of crossings from at most $j$ jobs to more than $j$ must equal the reverse rate. With $P_j=P(N=j)$ this requires $\lambda P_j=\mu P_{j+1}$. Iteration and normalisation give

$$
P_j=(1-u)u^j,\qquad u<1.
$$

The worker is idle with probability $1-u$. At or above capacity the geometric series fails to normalise, so a stationary waiting-time prediction is unavailable. A finite simulation can still show a short queue soon after starting empty. Check whether the backlog grows across successive windows.

## The deadline distribution

A Poisson arrival sees the time-average state frequencies because its instantaneous arrival rate is the same in every state. Given $j$ jobs ahead it waits for $j$ completions before service and $j+1$ including its own. The expected number ahead is the mean of the geometric count $u/(1-u)$. Multiplying by mean service duration gives waiting time. Adding one service gives total response time $T$.<sup>[1](#ref-1)</sup>

$$
\mathbb E[W]=\frac{u}{\mu-\lambda},\qquad \mathbb E[T]=\frac{1}{\mu-\lambda}.
$$

With service capacity one per second, raising load from 0.8 to 0.9 doubles mean response from five to ten seconds. Moving from 0.9 to 0.99 multiplies it by ten again. Near saturation a small extra service requirement can dominate a large gain in answer quality.

**Result.** Under these stationary assumptions $P(T\leq d)=1-\exp[-(\mu-\lambda)d]$. Imagine a clock that supplies potential service completions at rate $\mu$ while the tagged job remains. If the clock rings $k$ times by the deadline, the job would still be present precisely when at least $k$ jobs were ahead. That probability is $u^k$. Averaging over a Poisson count of mean $\mu d$ gives $\exp[\mu d(u-1)]$ for the tail. Service memorylessness is especially fragile for generation because tokens already emitted can predict the remaining length.

## Experiment

<figure class="cn-figure" data-figure="15-second-opinions-under-deadlines"><picture><img src="/multi-agent-systems/figures/15-second-opinions-under-deadlines.svg" alt="Eventual accuracy rises with review while timely correct answers fall under a three-second deadline."></picture></figure>

*Figure 1. At 0.4 arrivals per second and half reviewed, about 41.3 answers per hundred are correct within three seconds.*

<div data-cn-labs data-pagefind-ignore></div>

Give the first call a mean duration of one second. A fraction $q$ receives a second call costing another second on average. Reviewed accuracy is 0.8 against 0.7 unreviewed. To keep an analytically soluble queue, replace the mixture by one exponential service distribution with the same mean $1+q$ seconds. Give every job independent success probability $0.7+0.1q$. The effective rate is $1/(1+q)$ per second.

At $q=0.5$ the rate is two thirds and utilisation is 0.6. The deadline exponent is $(2/3-0.4)3=0.8$. About 55.1% arrive in time. Multiplying by 75 correct answers per hundred gives 41.3 timely successes. Without review the corresponding score is $70(1-e^{-1.8})$, about 58.4. The eventual accuracy improvement costs about seventeen timely successes per hundred arrivals in this illustrative approximation.

Increase the deadline until nearly all responses arrive in time at low load. The ranking reverses as eventual accuracy comes to dominate. The sliders keep the queue stable even with every job reviewed. Late jobs continue to occupy the worker. Cancelling unfinished jobs or sending reviews to another server would change the queue.

The exact duration of a reviewed job with two independent exponential stages is a sum of exponentials. It has less relative variability than a single exponential with the same mean. Moreover review can correlate correctness with duration. In production estimate the joint indicator of correctness and timely delivery directly from traces. Multiplying marginal probabilities is justified here only by construction.

There is a useful distinction between waiting and missing a deadline. A ticket arriving to an idle worker has zero waiting time but can still run too long. Conditional on an empty system its chance of finishing within three seconds at the preset service rate is $1-e^{-2}$, about 86.5%. Comparing this with the stationary 55.1% quantifies the extra risk faced by an arbitrary arrival. Benchmarking isolated calls on an idle machine would obscure precisely that difference.

## After a failed check

A controller can stop, retry the same model, switch models or retrieve new evidence. Ask first whether the required premise is present. If the model used Tuesday's row despite a visible Sunday heading, point to the first mistaken selection and retry. Tyen and colleagues separate error localisation from correction. If the Sunday timetable is absent, rereading the same prompt cannot establish it. Search for the missing document or abstain when the deadline leaves no time.<sup>[8](#ref-8)</sup>

A **cascade** starts with a cheap model and escalates selected responses, as in FrugalGPT. A **router** such as RouteLLM can choose a model from the query before generation. The cascade sees evidence about the first answer but has already consumed part of the budget. Compare both on a common arrival trace including time spent scoring the query and reading the first output.<sup>[2](#ref-2), [3](#ref-3)</sup>

A second model is attractive when it repairs the first model's characteristic errors. Yang and colleagues compare mixed Qwen, Llama and Mistral teams with single-family runs as team size varies. Measure overlap of failures and additional queue occupancy separately. Alternating providers with the same missing document can raise service time while leaving the cause intact.<sup>[7](#ref-7)</sup>

## Scheduling with predictions

A scheduler can prioritise short predicted jobs to reduce mean completion time. A poor estimate can repeatedly postpone a long request. Algorithms with predictions distinguish performance under accurate advice from guarantees when advice fails. SkipPredict uses a cheap classification before deciding where to spend more on service-time prediction. A prediction earns its price only if the resulting scheduling improvements exceed its own cost.<sup>[4](#ref-4), [5](#ref-5)</sup>

Orla exposes scheduling decisions across stages of language-agent workflows. An idle model server, a busy retrieval stage and a queue of pending critiques cannot generally be represented by one worker. Trace the critical path and how much shared service each workflow consumes. An operation off one request's critical path can still delay somebody else's work.<sup>[6](#ref-6)</sup>

**Open question.** Does a queue-aware escalation rule beat a fixed review fraction at the same total calls? Replay identical arrivals and candidate service demands. Report timely successes and the worst delays by ticket type to expose systematic deferral.

## Summary

A critic can improve a ticket while delaying the queue. The relevant reward counts correct answers delivered before the deadline. Review policy, service variability and scheduling determine how much accuracy the available capacity can support.

## Active recall

<details>
<summary>1. Why include the job in service in the state?</summary>

It must finish before a new arrival can start. Exponential memorylessness makes its residual duration easy to model.

</details>

<details>
<summary>2. What happens at arrival rate equal to capacity?</summary>

The stationary geometric weights no longer sum to one. A steady-state deadline calculation is invalid.

</details>

<details>
<summary>3. What is mean response at service rate two and arrival rate 1.5 per second?</summary>

The spare rate is 0.5 per second. Its reciprocal is two seconds including service.

</details>

<details>
<summary>4. How would one test the independence approximation?</summary>

Compare the observed timely-and-correct fraction with the product of the two marginal fractions on the same arrivals.

</details>

<details>
<summary>5. Why might another model fail after a missing-premise error?</summary>

It may receive the same incomplete record. Independent decoding cannot supply a verifiable missing observation.

</details>

## References

1. <a id="ref-1"></a>J. Virtamo. [Waiting systems](https://ecs.syr.edu/faculty/fawcett/Handouts/CSE681summer/Lecture10/queueNotes/E_lect10.pdf). Queueing Theory, lecture 10, sections on the M/M/1 queue.
2. <a id="ref-2"></a>Lingjiao Chen, Matei Zaharia and James Zou. [FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance](https://arxiv.org/abs/2305.05176). arXiv:2305.05176 (2023).
3. <a id="ref-3"></a>Isaac Ong et al. [RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665). arXiv:2406.18665 (2024).
4. <a id="ref-4"></a>Michael Mitzenmacher and Sergei Vassilvitskii. [Algorithms with Predictions](https://arxiv.org/abs/2006.09123). arXiv:2006.09123 (2020).
5. <a id="ref-5"></a>Rana Shahout and Michael Mitzenmacher. [SkipPredict: When to Invest in Predictions for Scheduling](https://proceedings.neurips.cc/paper_files/paper/2024/hash/becd02b89259774da2ede23116a80648-Abstract-Conference.html). NeurIPS (2024).
6. <a id="ref-6"></a>Rana Shahout et al. [Orla: A Library for Serving LLM-Based Multi-Agent Systems](https://arxiv.org/abs/2603.13605). arXiv:2603.13605 (2026).
7. <a id="ref-7"></a>Yingxuan Yang et al. [Understanding Agent Scaling in LLM-Based Multi-Agent Systems via Diversity](https://arxiv.org/abs/2602.03794). arXiv:2602.03794 (2026).
8. <a id="ref-8"></a>Gladys Tyen et al. [LLMs cannot find reasoning errors, but can correct them given the error location](https://arxiv.org/abs/2311.08516). arXiv:2311.08516 (2023).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/multi-agent-systems/reader/reading.js"></script>
<script type="module" src="/multi-agent-systems/reader/labs.js"></script>
