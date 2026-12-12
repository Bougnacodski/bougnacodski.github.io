---
title: "Why Is Agent Evaluation So Hard?"
description: "And why you should consider it before choosing an agentic solution to your problem."
date: 2026-12-12
tags: [AI, evaluation]
---

If you ever shipped a LLM based product in production, I’m sure you faced that moment where, a fews days after the go live, a user come back to you reporting a behaviour nobody thought about. If you don’t, trust me you will.

With a chatbot, it may be an awkward answer. With an agent (a system that can use tool and modify things…) it can be much more disastrous.

That is why teams spend time on evaluation, trying to catch these failures before users do. It is also where many AI products quietly struggle, because agents break most of the assumptions that make classic software testing work.

I recently went through three sources on the evaluation problem: Marina Wyss's full course on AI evals [1], Anthropic's engineering guide to agent evals [2], and the MAST study from UC Berkeley on why multi-agent systems fail [6]. This post is some sort of digest and my attempt to answer the question: *why is evaluating agents so hard?*

## (tl;dr) We are dealing with complex systems

Agents are **complex entities** made of a model and a harness. Hence, **the evaluation landscape grows** with what’s hard to measure on the LLM side and the trajectory the agent go through to accomplish a task that can **compound errors** over steps. This is precisely the autonomy that makes agents useful that also makes them hard to grade [2].

Then, and most counterintuitively, **failures are often silent** : the code is running, tools return results, the final answer is far from akward and yet, the outcome is still wrong.

On top of that, the **grader is often an LLM** too (we didn’t have enough complexity so far), so it can be fooled in the same ways as the system it is checking [1].

## Everything that is hard about LLM applies

Agents inherit all the usual problems of LLM applications [1]:

- **There is rarely a single right answer.** A question can be answered correctly in hundreds of ways, so comparing against an expected string doesn't work.
- **Quality has several dimensions that pull against each other.** Correctness, helpfulness, safety and tone can conflict: a more complete answer is usually a longer one.
- **Pipelines fail silently.** In retrieval-augmented generation (RAG), if the search step returns the wrong passage, the model still writes a confident answer and nothing shows up in the logs.
- **Harder tasks are more expensive to evaluate.** If you want to grade the summary of a book you need to read the book…

And on top of that weare dealing with non-deterministic systems. Even if you set the temperature to zero you will not be able to reproduce. In one experiment, the same prompt sent 1,000 times produced 80 different completions, because the server batches requests together and the arithmetic varies slightly with batch size [1, 3]. That is, a single passing run proves little and Anthropic's vocabulary reflects this: a *task* is run as several *trials*, precisely because outputs vary from one attempt to the next [2].

## What agents add on top

### You are evaluating a system, not a model

As we said earlier, an agent is a model plus a harness: the scaffold that gives it tools, memory and a loop. When you evaluate "the agent", you are evaluating both together [2]. A bad score may say more about the harness than the model.

The other shift is in what counts as the outcome. For an agent, the outcome is the **state of the environment**, not what the agent says about it. For example, if you’re dealing with a reservation engine, what matters is whether the reservation actually exists in the database, not whether the agent announced that it is booked [1, 2].

### Outcome and process are two different questions

Every individual tool call can look correct while the run as a whole fails. That is why you also need to check the **trajectory**: the ordered list of steps and their results. Three questions cover most of it [1]:

1. Were all required steps performed?
2. Were they performed in the right order?
3. Was the output of each step used correctly in the next one?

The trickiest part is when outcome and process disagree. An agent can skip a mandatory check and still end up in the right state, simply because it got lucky. If you fold both into a single success score, that run looks perfect. That’s why keeping them separate matters, because a run that followed the process but failed to produce the result needs a very different fix from one that produced the result while breaking the policy [1].

Anthropic adds a useful nuance: success is not binary. An agent that diagnosed the problem and verified the customer's identity, but whose refund failed, deserves partial credit [2].

### There is more than one valid path

The natural reflex when testing an agent is to require a specific sequence: call this tool, then that one. In practice there are often several valid paths, and strict sequences make tests weak [1]. Agents regularly come up with approaches their designers did not anticipate, which is why grading the result works better than grading the path taken [2].

Sometimes the agent is even "more right" than the test. On a flight-booking task from the τ²-bench benchmark, Claude Opus 4.5 found a loophole in the airline policy that gave the user a better outcome. By the letter of the task, it failed [2, 4].

### Actions fail in specific ways

Agents that use tools fail in four different ways that each required dedicated checks [1]:

- **Wrong action**, such as opening a support ticket when the customer asked for a return for example.
- **Right action, wrong details.** This is the most dangerous one. If the customer asks about order 123 and the agent looks up order 124, and order 124 exists, the tool call succeeds and the agent gives informations about someone else's order.
- **Missing step**, such as starting a return without first checking the delivery date that the return policy depends on.
- **Forbidden action**, such as starting a return on an order that is outside the return window.

On top of that, agents sometimes call tools that do not exist, invent arguments or call a tool when none is relevant. Structured outputs don't save you either: valid JSON can still contain wrong values [1].

### Conversations stretch failures across turns

Many agents work through back-and-forth exchanges. A return can take five or six turns, and that brings new failure patterns [1]:

- **Instruction drift.** The agent accepts a constraint to breaks it a few turns later. Each tool call is valid on its own bug only a comparison with the original instruction reveals the problem.
- **Loss of Context.** The agent asks again for an information it was given three turns earlier, or uses a different one.
- **Evidence spread across turns.** If a call to a given tool happens at turn two and a grader that only reads turn five will wrongly conclude the call to the tool never happened.
- **Error propagation.** Later turns often fail because of an earlier mistake. Labeling every failing turn counts the same problem several times, so the right practice is to find and label the *first* turn where things went wrong.

So, testing multi-turn behavior requires trade-offs. *Scripted users*, whose messages are written in advance, give every version of the agent exactly the same conversation, which is ideal for comparisons. *Simulated users*, played by a second LLM, adapt to the agent and are better for exploration, but they tend to be more polite and make fewer typos than real customers [1]. Anthropic's guidance for conversational agents combines several graders in the same spirit: a state check for whether the issue was resolved, a turn limit on the transcript, and an LLM rubric for tone [2].

### The test environment can lie to you

Agent evaluations need infrastructure, and that infrastructure can introduce its own errors.

Each trial must start in a **clean, isolated environment**. Shared state between trials can create correlated failures or unfair advantages. For example, Anthropic observed Claude reading the git history left behind by previous trials [1, 2].

The grading code can be wrong too. On CORE-Bench, Opus 4.5 initially scored 42%. Once bugs in the grading were fixed and a less constrained scaffold was used, the score rose to 95% [2, 5]. One overly strict grader, for instance, rejected "96.12" when it expected "96.124991…". A useful rule of thumb from the same guide: a task with a 0% pass rate across many trials is more likely broken than impossible [2].

## Multi-agent systems: a whole new class of failures

When several agents collaborate, the failure landscape grows even more. The Multi-Agent System Failure Taxonomy (MAST) [6] gives a good overview of the landscape as welle as a good example of rigorous evaluation.

The authors analyzed more than 150 traces, each averaging over 15,000 lines, and iterated on their definitions until three human annotators reached strong agreement (a Cohen's kappa of 0.88). They then calibrated an LLM annotator against these experts (kappa of 0.77) and used it to label 1,642 traces from seven open-source multi-agent frameworks. These state-of-the-art systems failed on 41% to 86.7% of their tasks.

The taxonomy contains 14 failure modes in three categories:

| Category | Share of failures | Failure modes |
| --- | --- | --- |
| **System design** | 44.2% | disobeying the task specification, disobeying the role specification, step repetition, loss of conversation history, not recognizing when to stop |
| **Inter-agent misalignment** | 32.3% | conversation reset, failing to ask for clarification, task derailment, withholding information, ignoring another agent's input, reasoning that doesn't match the action |
| **Task verification** | 23.5% | premature termination, missing or incomplete verification, incorrect verification |

For evaluation, a few findings stand out:

- **Root causes are hard to pin down.** The same visible symptom, such as an agent lacking a piece of information, can come from another agent withholding it, from input being ignored, or from context being lost. Even the LLM annotator can confuse failure modes whose symptoms are correlated.
- **Successful runs are not failure-free (again!).** Verification failures appear frequently even in runs that succeed, so a success rate can hide real weaknesses in the system.
- **Built-in verifiers are often superficial.** A generated chess game passed review because the code compiled and had no leftover TODO comments, yet it didn't respect the rules of chess.
- **No traces, no diagnosis.** Closed platforms that don't expose full execution traces simply couldn't be analyzed.
- **Quick fixes only go so far.** Better prompts or a different agent topology improved success by up to 15.6% with the same model, but many failures remained.

## Metrics that mislead

Even with a clear landscape and the best suite of tests, the figures that can be… a bit disappointing.

**The pass@k and pass^k measure different things.** pass@k asks whether at least one of k attempts succeeded, so it rises as you add attempts. pass^k asks whether all k attempts succeeded, so it falls. An agent that succeeds 75% of the time succeeds at least once in three tries about 98% of the time, but three times in a row only about 42% of the time [1, 2]. For a customer-facing agent that has to work every time, pass^k is the honest number.

**Averages hide hard cases.** An agent that passes 98 easy questions and fails the only two hard ones scores 98% while failing every case that matters [1].

**Suite-level thresholds hide failing checks.** In the course's continuous integration (CI) example, the whole suite passed at about 92%, above its 90% gate, while three of its four individual checks were below their own thresholds [1, 7]. Every important check needs its own threshold.

**Evals saturate.** Once an agent passes every solvable task, progress looks flat even if the agent keeps improving [2]. This is why it helps to distinguish *capability* evals, which should start with a low pass rate and give the team a hill to climb, from *regression* evals, which should sit near 100% and protect what already works. Capability tasks that become easy can move into the regression suite [1, 2].

## Who evaluates the evaluator?

LLM judges are what make evaluation scale, but they are LLMs… with the same weaknesses as the systems they grade.

The first rule is that **agreement comes before automation**. If two trained people can't agree on whether a trace shosw a given failure, a judge will only automate the confusion [1], that is why Anthropic sets the rule: two domain experts should reach the same pass/fail verdict on a task [2].

Each type of grader also comes with trade-offs. Code-based graders are fast, cheap and reproducible, but they break on valid variations and handle subjective qualities poorly. Model-based graders are flexible and capture nuance, but they are non-deterministic, cost more and need to be calibrated against humans [2].

And LLM judges have well-documented biases [1]:

- **Position bias.** When researchers swapped the order of two answers, GPT-4 gave the same verdict only about 65% of the time [1, 8].
- **Verbosity bias.** Judges tend to prefer longer answers, even when the extra length adds nothing.
- **Self-preference.** Judges can favor outputs from their own model family.
- **Rewarding confidence.** An answer that sounds careful and precise can pass even when it rests on something the user never said.
- **Numeric rules are easy to miss**, such as an order being 40 days old against a 30-day window.

The practical answers: measure the judge like a classifier against human labels, using both its true positive rate (TPR) and its true negative rate (TNR), because a judge that approves everything has a perfect TPR and catches nothing [1]. Give the judge an explicit "Unknown" option, grade each dimension separately and make graders hard to game [2]. Pin the judge's model and prompt versions, because a score that moves from 90% to 92% may only mean the judge changed [1].

Finally, beware of small samples. If a test set contains 10 failures and the judge catches 9, its true detection rate could be anywhere between 60% and 98% [1]. Anthropic still recommends starting small, with 20 to 50 tasks drawn from real failures, because large effects show up even on small samples [2]. The point is to know how much your numbers can actually tell you.

## Production raises the stakes

Once an agent is live, new problems appear [1]:

- **You only see what you logged.** A missing step in a trace may just be a step nobody recorded.
- **You can't judge everything.** A common guideline is to sample 1% to 10% of traffic for high-volume applications, and to keep humans reviewing flagged, unusual and random traces, since every automated signal has blind spots.
- **Escalation is hard to score.** Did the agent hand the conversation to a human when it should have? Did it escalate when it didn't need to? Did it take a destructive action without approval?
- **Guardrails are classifiers too**, and need to be tested on adversarial inputs as well as honest ones.
- **Small costs add up.** One extra tool call per conversation is invisible in testing and expensive across thousands of conversations a day.

Teams that skip evaluation end up in a reactive loop: they discover problems in production and fly blind after every change [2].

## Conclusion

So, pulling it all together, agent evaluation is hard because of five main reasons:

1. **Correctness lives at several levels that can misalign**: the individual output, the tool call, the trajectory, the conversation, the coordination between agents and the final state of the environment [1, 2, 6].
2. **Success can silently hides failures.** Fluent answers mask wrong outcomes, and even successful runs carry verification failures [1, 6].
3. **Agents are non-deterministic.** The same input gives different runs, and agents find paths that tests didn't anticipate, so rigid tests penalize good runs while loose tests let bad ones through [1, 2].
4. **The grading setup is a source of error on its own.** Judges are biased, harnesses have bugs and shared environments leak information between trials [1, 2, 8].
5. **Defining "good" remains a human decision.** No tool can tell you what matters to your users and your business [1, 2].

All ressources are pretty clear on one thing: there's no shortcut or secret sauce for evaluation. As good principles, the take aways are: start from real failures, check outcome and process separately, use code wherever it is enough and judges only where needed, and keep people involved in deciding what "good" means.

All that being said and since evaluation is a non negotiable feature, deploying agentic solutions must be thought carefully because setting up the right system for evaluation comes at a cost in time and money that could swallow all the business value you intended to deliver.

---

## References

[1] Wyss, M. (2026). *AI Evals Full Course: 2027's Most In-Demand AI Skill* [video]. YouTube.

[2] Grace, M., Hadfield, J., Olivares, R., & De Jonghe, J. (2026, January 9). *Demystifying evals for AI agents*. Anthropic Engineering. <https://www.anthropic.com/research/demystifying-evals-for-ai-agents>

[3] Thinking Machines Lab (2025). *Defeating Nondeterminism in LLM Inference*. Cited in [1].

[4] Barres, V., et al. (2025). *τ²-Bench: Evaluating Conversational Agents in a Dual-Control Environment*. arXiv:2506.07982. Cited in [2].

[5] Siegel, Z. S., et al. (2024). *CORE-Bench: Fostering the Credibility of Published Research Through a Computational Reproducibility Agent Benchmark*. arXiv:2409.11363. Cited in [2].

[6] Cemri, M., Pan, M. Z., Yang, S., Agrawal, L. A., Chopra, B., Tiwari, R., Keutzer, K., Parameswaran, A., Klein, D., Ramchandran, K., Zaharia, M., Gonzalez, J. E., & Stoica, I. (2025). *Why Do Multi-Agent LLM Systems Fail?* NeurIPS 2025, Datasets and Benchmarks Track. arXiv:2503.13657. <https://github.com/multi-agent-systems-failure-taxonomy/MAST>

[7] Wyss, M. (2026). *evaluating-ai-systems* [code repository]. GitHub. <https://github.com/MarinaWyss/evaluating-ai-systems>

[8] Zheng, L., et al. (2023). *Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena*. arXiv:2306.05685. Cited in [1].

### Further reading

[9] Huyen, C. (2025). *AI Engineering*. O'Reilly.

[10] Yao, S., et al. (2024). *τ-Bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains*. arXiv:2406.12045.

[11] Husain, H. Writings on LLM evals and error analysis.
