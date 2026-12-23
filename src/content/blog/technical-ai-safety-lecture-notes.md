---
title: "Technical AI Safety - Lecture notes - *In progress*"
description: "My notes on BlueDot Impact's Technical AI Safety course."
date: 2026-12-23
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

### More resources

- Robert Miles, *9 Examples of Specification Gaming* (video)
