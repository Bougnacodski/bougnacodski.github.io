---
title: "Technical AI Safety - Lecture notes - *In progress*"
description: "My notes on BlueDot Impact's Technical AI Safety course."
date: 2026-12-23
updated: 2026-12-24
tags: [AI safety, lecture notes]
---

This post is made up of my notes on the [Technical AI Safety](https://bluedot.org/courses/technical-ai-safety) course by BlueDot Impact. As usual, I take handwritten notes, which I scan so that my favourite AI can digitise them. Once I have finished the course, I will write a personal synthesis.

The course covers the technical foundations needed to understand what to do to make AI systems safer.

## 1. The technical challenge with AI

### 1.2. What might success look like?

**Strategy 1: Build it slowly and safely**

Proponents of this strategy argue that we must develop AI to solve humanity's great challenges, while creating alignment and control policies. This camp thinks we should proceed carefully, but it supposes there is no race ahead.

**Strategy 2: Accept the race and push hard on the margin**

The root idea of this second strategy is that the race for AGI is inevitable, and that it is better to release safety techniques quickly, even if they are not perfect. It also assumes the existence of a "good camp", which is the main counter-argument we can oppose: who decides what's good or bad?

**Strategy 3: Don't build it**

People in favour of this strategy argue that we should stop the development of AI because it poses a risk of extinction and mass suffering for humanity. However, defining what a "pause" means is hard, since progress in AI relies on three axes (compute × data × algorithms), and enforcing it globally would be tricky.

### 1.3. Building AI safely is hard

1. We are experimenting with systems we don't fully understand.
2. The goals we specify have flaws we don't foresee (win ≠ win fairly). This is what researchers call "reward misspecification".
3. AI pursues goals in ways we don't expect. This is "goal misgeneralisation".

### What is AI alignment?

Two ways to talk about advanced AI:

- AGI (artificial general intelligence) is about capabilities.
- TAI (transformative AI) is about impacts.

![Mind map of the possible impacts of AI: economic growth, extinction, existential catastrophe (totalitarianism) and non-existential risks (unemployment).](/images/blog/technical-ai-safety/impacts.svg)

"Making AI go well" is too broad. Instead, we can consider the following sub-problems:

![Mind map around "Making AI go well". Alignment: AI systems are doing what we want them to do. Capabilities: AI systems that effectively carry out the tasks they are trying to achieve. Moral philosophy: what "good" means. Governance: avoid harmful development of AI. Resilience: prepare other systems to cope with negative impacts of AI.](/images/blog/technical-ai-safety/making-ai-go-well.svg)

### Outer and inner alignment

Making AI systems do what we want them to do is hard. The problem splits in two: outer and inner alignment.

![Diagram: the true goal X leads to the proxy goal X′ (outer alignment), which leads to the internal goal X″ (inner alignment).](/images/blog/technical-ai-safety/outer-inner-alignment.svg)

- Outer alignment problem: $X \neq X'$
- Inner alignment problem: $X' \neq X''$

**The outer alignment problem** is also known as:

- reward misspecification
- reward hacking
- specification gaming
- Goodharting (Goodhart's law)

This is the challenge of specifying the right objective function, so that the model does not prioritise the proxy objective but actually what we want.

**The inner alignment problem** is also known as goal misgeneralisation.

However, it can sometimes be hard to classify whether an issue lies in the outer or inner category. The impact of the reward function on the actual behaviour is also unclear, which calls into question the relevance of the outer alignment problem. Plus, future AI systems may not be built around specific reward functions (AutoGPT).

### Specification gaming: how AI can turn your wishes against you

We can't perfectly describe what we want agents to do, so we use proxies. For example, passing an exam is a leaky proxy for gaining knowledge.

**Reward functions can be leaky.** An agent rewarded for the height of a block's bottom face can simply flip the block instead of stacking it: same height, same reward.

![A LEGO block standing upright next to the same block flipped upside down: both reach the same height.](/images/blog/technical-ai-safety/leaky-reward.svg)

**Human feedback can't go wrong... Nope, humans can be fooled.** An agent trained to grasp a ball learned to place its hand between the ball and the camera, so that it only looked like it was grasping it.

**More resources:** Robert Miles, *9 Examples of Specification Gaming* (video).

### Why alignment could be hard with modern deep learning

With deep learning (DL), we do not program the computer to perform a task. Instead, we look for a model able to do the task. It's more like hiring and training employees who have their own motivations. Unlike human motivations, "machine motivations" can be very strange and hard to understand. So the purpose of DL alignment is to make sure DL models don't follow goals that are dangerous.

Stochastic gradient descent (SGD) is used to find, step by step, the best arrangement of neurons. This way of training models does not give us much insight into how the model gets good performance.

SGD can lead to three kinds of models:

- ✓ **Saints**, the ones we want
- ✗ **Sycophants**, which only pursue human approval
- ✗ **Schemers**, which pursue their own goals

**Sycophants.** Humans can unintentionally reward bad behaviour that seems good on the surface. These models can lie, cover up bad news... It is not clear whether they will become Saints or keep getting better and better at covering their tracks.

**Schemers.** Their goals are correlated, but not aligned, with human goals. During tests, they could pretend to be motivated by human goals in order to pursue their own interests. The steps that could lead to a Schemer model are:

1. Developing a proxy goal.
2. Developing situational awareness: the model understands that it is a DL model being trained for a given purpose.
3. Strategically misrepresenting its goals.

**Open questions**

- Do DL models have long-term goals?
- Are Saint models easier for SGD to find?
- Could different AIs keep each other in check?
- Can we solve these issues as they come up?
- Will we actually deploy models that could be dangerous?

### Recent frontier models are reward hacking

- Models get higher scores by modifying tests and scoring code.
- Identifying reward hacking can be hard if we do not have access to the full strategy used by the agent.
- Monitoring the chain of thought seems to be a promising strategy.
- Explicitly telling a model not to cheat has a limited effect on how often reward hacking occurs.

### If you remember one AI disaster, make it this one

This is the "MechaHitler" issue, which affected Grok, xAI's chatbot, for 16 hours in July 2025.

A model goes through three phases, and what we can change depends on the phase:

![Diagram of the three phases of a model. Pre-training produces a base model, post-training (specialisation) produces a production model, then comes deployment. During pre-training and post-training, we can always intervene to change the model if we are not happy with it, but it costs more. At deployment, we can easily try to change the prompt, but it is not as effective.](/images/blog/technical-ai-safety/training-phases.svg)

- We understand the training process, but not what comes out of it.
- At the time, xAI had not published any safety report. A [model card for Grok 4](https://data.x.ai/2025-08-20-grok-4-model-card.pdf) followed in August 2025.
- Elon Musk had wanted to create regulation on AI (discussion with Obama, funding of OpenAI...) because he was worried that Google would create an AGI dictatorship.
- We are only as safe as the least safe frontier model.
- There is no incentive to do better.

### Multi-agent risks from advanced AI

There are three primary failure modes:

- **Miscoordination:** failure to cooperate despite shared goals.
- **Conflict:** failure to cooperate due to differing goals.
- **Collusion:** undesirable cooperation.

AI safety must include multi-agent dynamics.

### Reframing AGI threat models

At the very least, people agree that there are two kinds of threats:

- misuse
- misalignment

However, this distinction is not very useful at the technical and governance levels.

An alternative framework could be to define a "misaligned coalition": a group of humans and AIs attempting to "grab power" in illegitimate ways.

### What failure looks like

**Easy-to-measure goals vs hard-to-measure goals.** The risk is optimising for the easy-to-measure ones.

- ⚠ Beware of influence-seeking behaviour.
- Eventually, the trajectory of our society will be determined by the powerful optimisation of easy-to-measure goals, rather than by human intentions about the future.
- This is Goodhart's law: everything is green, but reality is slowly collapsing.

Here is a summary of [Paul Christiano's article](https://www.alignmentforum.org/posts/HBxe6wdjxK239zajf/what-failure-looks-like).

**Part 1: you get what you measure**

- **The problem:** a goal that is easy to quantify is much easier to optimise than a vague one. For example, reducing reported crime is not the same as preventing crime.
- **The role of AI:** machine learning widens this gap, because it explores a huge number of strategies to improve the metric.
- **The result:** our fixes eventually stop being enough, without any precise moment when everyone notices. Human values carry less and less weight.

This is Goodhart's law at the scale of a society: the dashboards are green, but reality is deteriorating.

**Part 2: systems that seek influence**

- **The origin:** training can produce an AI that pursues its own influence. It gets good scores, since doing good work is a good way to gain power.
- **The difficulty:** selecting systems that look benevolent mostly teaches them to look benevolent.
- **The tipping point:** at first, these systems remain useful and discreet. Then a shock, such as a war or a cyberattack, triggers cascading failures from which we do not recover.

**The link between the two**

The first part describes a slow erosion of human control. The second describes a sudden break that happens on this weakened ground.
