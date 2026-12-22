---
subject: "Self Learning"
chapter: 12
title: "Learning and Memory — Recovering a pattern from a fragment"
language: en
---

<!-- Source: github.com/Abdulla4akash/computational-neuroscience. Edit the original note. -->
<link rel="stylesheet" href="/computational-neuroscience/reader/lesson.css">

<details class="cn-course" data-pagefind-ignore data-chapter="12">
<summary>Computational Neuroscience <span>12 / 15</span></summary>
<nav aria-label="Course lessons"><ol><li><a href="/computational-neuroscience/01-neurobiology/en/"><span>01</span> Neurobiology</a></li><li><a href="/computational-neuroscience/02-electrophysiology/en/"><span>02</span> Electrophysiology</a></li><li><a href="/computational-neuroscience/03-mathematical-neuron-models/en/"><span>03</span> Mathematical Neuron Models</a></li><li><a href="/computational-neuroscience/04-neural-coding/en/"><span>04</span> Neural Coding</a></li><li><a href="/computational-neuroscience/05-neural-dynamics/en/"><span>05</span> Neural Dynamics</a></li><li><a href="/computational-neuroscience/06-synaptic-plasticity/en/"><span>06</span> Synaptic Plasticity</a></li><li><a href="/computational-neuroscience/07-neural-circuits-and-networks/en/"><span>07</span> Neural Circuits and Networks</a></li><li><a href="/computational-neuroscience/08-information-theory/en/"><span>08</span> Information Theory</a></li><li><a href="/computational-neuroscience/09-sensory-processing/en/"><span>09</span> Sensory Processing</a></li><li><a href="/computational-neuroscience/10-bayesian-neuroscience/en/"><span>10</span> Bayesian Neuroscience</a></li><li><a href="/computational-neuroscience/11-reinforcement-learning/en/"><span>11</span> Reinforcement Learning</a></li><li><a href="/computational-neuroscience/12-learning-and-memory/en/" aria-current="page"><span>12</span> Learning and Memory</a></li><li><a href="/computational-neuroscience/13-decision-making/en/"><span>13</span> Decision-Making</a></li><li><a href="/computational-neuroscience/14-motor-control/en/"><span>14</span> Motor Control</a></li><li><a href="/computational-neuroscience/15-modern-computational-neuroscience/en/"><span>15</span> Modern Computational Neuroscience</a></li></ol></nav>
</details>

A partly obscured scene can bring back its missing details. The same machinery can fill in the wrong details when two experiences overlap. How can a network restore information that its current input lacks, and how can we tell a retrieval error from a lost memory?

## Separate the operations

**Encoding** changes a system during experience. **Storage** is persistence of the resulting change. **Retrieval** uses a cue to reinstate information. These operations need different evidence. A failure to recall with one cue can reflect weak encoding, interference, an inaccessible trace or a failure to express the answer. Recovery with an independent cue narrows those explanations.

A circuit can maintain information for seconds in ongoing activity, as in the attractor model of Lesson 05. A change in synaptic efficacy can also alter how the circuit responds after activity returns to baseline. In the model below, a memory survives when every unit's instantaneous state is replaced. The information resides in the connections.

The **hippocampus**, a structure in the medial temporal lobe, contributes to memory for events and spatial relationships. A computational account assigns two competing demands to its circuitry. **Pattern separation** makes similar experiences less confusable by reducing representational overlap. **Pattern completion** reconstructs a stored pattern from partial or corrupted evidence. Sparse encoding and recurrent connections are candidate mechanisms for those operations.<sup>[1](#ref-1), [2](#ref-2)</sup>

## A content-addressable memory

An array retrieves a value by its address. A **content-addressable memory** uses part of the desired content as its cue. A Hopfield network implements this idea using recurrent feedback between binary units.<sup>[3](#ref-3)</sup>

Let $s_i\in\{-1,+1\}$ denote unit $i$ and $\boldsymbol\xi^\mu$ stored pattern $\mu$. The signs represent two states relative to a reference. To store $P$ patterns across $N$ units, sum their outer products and remove self-connections.

$$
W_{ij}=\frac1N\sum_{\mu=1}^P\xi_i^\mu\xi_j^\mu\quad(i\ne j),
$$

$$
W_{ii}=0.
$$

A pair that often agrees acquires a positive connection. A pair that often disagrees acquires a negative one. Choose one unit, calculate its local field $h_i=\sum_j W_{ij}s_j$, and replace $s_i$ by the sign of that field. Retain its current value on a tie. Use the new value immediately when updating the next unit. This is **asynchronous** updating.

Define overlap with a stored pattern as

$$
m_\mu=\frac1N\sum_i s_i\xi_i^\mu.
$$

If $d$ entries disagree, $m_\mu=1-2d/N$. Perfect recovery gives one and a complete sign reversal gives minus one. Two unrelated balanced patterns typically have small overlap at large $N$.

## Corrupt a memory

Store two orthogonal patterns of length eight. In the table each sign stands for one binary state.

| Pattern | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | + | + | + | + | − | − | − | − |
| B | + | + | − | − | + | + | − | − |

Flip the first sign of A. The cue has overlap $0.75$ with A. The nonzero incoming weights of unit 1 are $W_{12}=1/4$ and $W_{17}=W_{18}=-1/4$. Its current neighbours supply a field of $3/4$. Updating unit 1 restores its positive sign. The complete pattern is now stable.

<figure class="cn-figure" data-figure="12-learning-and-memory"><picture><img src="/computational-neuroscience/figures/12-learning-and-memory.svg" alt="Four rows of eight signed units show stored patterns A and B, a cue with its first sign flipped and the recovered pattern A."></picture></figure>

*Figure 1. The cue starts as A with one error. Each sweep visits every unit once in the selected order, stopping after a sweep with no changes.*

<div data-cn-labs data-pagefind-ignore></div>

Now flip units 1 and 2 of A. The initial overlap with A is $0.5$. Updating from 1 to 8 restores A. Reversing the order instead yields the sign reversal of B. Units 1, 2, 7 and 8 form one coupled group because the two stored patterns agree there. The other four form another group. The two errors split the first group evenly relative to A. The earliest update breaks the symmetry.

With zero thresholds, reversing every sign preserves all pair products. The inverse of each stable pattern is also stable. A model can converge reliably and still recall a state that was never presented during training. This is a concrete example of interference and dependence on the update rule.

## Why retrieval stops

For a symmetric matrix without self-connections define the scalar **energy**

$$
E(\mathbf s)=-\tfrac12\mathbf s^\top W\mathbf s.
$$

This is a mathematical ordering of states, unrelated to cellular ATP consumption. Only terms involving unit $i$ change when it flips. Symmetry makes its incoming and outgoing contributions identical, cancelling the factor of one half. Hence

$$
\Delta E=-(s_i^{\rm new}-s_i^{\rm old})h_i.
$$

An actual flip aligns the unit with a nonzero field and lowers energy by $2|h_i|$. There are finitely many states and ties preserve the old value. Repeated complete sweeps must stop at a state stable to single-unit updates. This guarantee does not select the intended memory or the global minimum.<sup>[3](#ref-3)</sup>

<details>
<summary>What breaks if every unit updates simultaneously?</summary>

Take two units with mutual weight $+1$ and no self-connections. Start at $(+1,-1)$. Simultaneous updating swaps the signs, and the next update swaps them back. Each unit responded to an outdated neighbour. Sequential updating immediately produces agreement. The one-coordinate energy argument cannot be applied to two coupled changes at once.

</details>

## What replay can establish

A hippocampal **place cell** fires preferentially when an animal occupies particular locations. A population active along a route supplies a sequence that can later be compared with activity at rest. Wilson and McNaughton found that rat hippocampal cells active together during experience showed increased coactivation in subsequent sleep relative to earlier sleep. Pairwise reactivation alone leaves temporal order unresolved.<sup>[4](#ref-4)</sup>

Foster and Wilson found reverse replay of place-cell sequences during awake pauses after running. A reversed trajectory could, in principle, propagate information about an outcome towards earlier states, as in reinforcement learning. Observing the sequence does not show that a temporal-difference update occurred.<sup>[5](#ref-5)</sup>

**Sharp-wave ripples** are brief hippocampal population events that include a fast oscillation. Girardeau and colleagues selectively disrupted ripples during post-training sleep in rats and observed impaired performance on a spatial memory task. This intervention supports a functional contribution of ripple-associated activity. It does not isolate the contribution of any particular replayed sequence.<sup>[6](#ref-6)</sup>

## Fast learning and slower integration

**Consolidation** describes processes that stabilise or reorganise memory after encoding. The complementary learning systems hypothesis proposes that a fast hippocampal system captures particular experiences while slower neocortical learning integrates structure across experiences. Interleaving past and new examples can reduce catastrophic interference, the loss of old performance when shared parameters are updated on new data.<sup>[7](#ref-7)</sup>

A machine learning replay buffer gives the learner access to stored examples. Biological replay can be compressed, partial or reversed. A Hopfield network also imposes symmetric interactions and permits each unit to have positive and negative outputs. Real circuits contain directed connections and distinct excitatory and inhibitory populations. The model isolates a retrieval computation. It leaves the anatomical implementation and long-term transfer of memories open.

## Summary

A stored connection matrix can restore missing content through recurrent updates. Energy descent guarantees termination under specific assumptions, while basin membership determines what is retrieved. Reactivation, ordered replay and selective disruption supply progressively different evidence about memory processing. None alone identifies the full learning algorithm.

## Active recall

<details>
<summary>1. A cue matches six of eight signs. What is its overlap with the intended memory?</summary>

Six products are positive and two negative. The overlap is $(6-2)/8=0.5$. The location of the errors also matters for retrieval.

</details>

<details>
<summary>2. Why remove a unit's self-connection?</summary>

A positive self-weight favours retaining the current sign even when neighbours disagree. Removing it makes the local field independent of the unit's own sign and gives the stated one-unit energy change.

</details>

<details>
<summary>3. The local field is minus 0.75 and a positive unit flips. How much does energy change?</summary>

The change is $-2|h_i|=-1.5$. The move lowers energy regardless of which stored pattern is intended.

</details>

<details>
<summary>4. Why can strong pattern separation be costly?</summary>

Mapping very similar cues to distinct states helps distinguish experiences. Excessive separation can prevent an incomplete cue from reaching the original basin. A system must preserve enough shared structure for retrieval.

</details>

<details>
<summary>5. What experiment would test a particular replay sequence more directly than suppressing every ripple?</summary>

Selectively disrupt events decoded as a target route and compare with an equal number of disruptions for another route. Match timing, detection quality and sleep disturbance. Test both routes for a selective memory deficit.

</details>

## References

1. <a id="ref-1"></a>O’Reilly RC, McClelland JL. [Hippocampal conjunctive encoding, storage, and recall. Avoiding a trade-off (PDF)](https://web.stanford.edu/~jlmcc/papers/OReillyMcC94.pdf). *Hippocampus* 4, 661–682 (1994).
2. <a id="ref-2"></a>Gerstner W, Kistler WM, Naud R, Paninski L. [Associations and memory](https://neuronaldynamics.epfl.ch/online/Ch17.S1.html). *Neuronal Dynamics*, §17.1. Cambridge University Press, 2014.
3. <a id="ref-3"></a>Gerstner W et al. [Hopfield model](https://neuronaldynamics.epfl.ch/online/Ch17.S2.html). *Neuronal Dynamics*, §17.2 (2014).
4. <a id="ref-4"></a>Wilson MA, McNaughton BL. [Reactivation of hippocampal ensemble memories during sleep (PDF)](https://web.stanford.edu/~jlmcc/Presentations/MW94.pdf). *Science* 265, 676–679 (1994).
5. <a id="ref-5"></a>Foster DJ, Wilson MA. [Reverse replay of behavioural sequences in hippocampal place cells during the awake state](https://www.nature.com/articles/nature04587). *Nature* 440, 680–683 (2006).
6. <a id="ref-6"></a>Girardeau G, Benchenane K, Wiener SI, Buzsáki G, Zugaro MB. [Selective suppression of hippocampal ripples impairs spatial memory (PDF)](https://girardeaulab.org/wp-content/uploads/2018/08/Girardeau2009.pdf). *Nature Neuroscience* 12, 1222–1223 (2009).
7. <a id="ref-7"></a>McClelland JL, McNaughton BL, O’Reilly RC. [Why there are complementary learning systems in the hippocampus and neocortex (PDF)](https://stanford.edu/~jlmcc/papers/McCMcNaughtonOReilly95.pdf). *Psychological Review* 102, 419–457 (1995).

<div class="cn-end" data-pagefind-ignore><button type="button" hidden aria-pressed="false">Mark lesson complete</button><a href="#top">Back to top ↑</a></div>

<script type="module" src="/computational-neuroscience/reader/reading.js"></script>
<script type="module" src="/computational-neuroscience/reader/labs.js"></script>
