---
title: "Human Compatible - Lecture notes - *In progress*"
description: "My chapter-by-chapter notes on Stuart Russell's Human Compatible."
date: 2026-12-19
updated: 2026-12-22
tags: [AI safety, reading notes]
---

In this work-in-progress post, I share my reading notes on *Human Compatible* by Stuart Russell. For now, they are only notes organised by chapter, and I will write an overall synthesis at the end.

*Disclaimer: I take handwritten notes, which I scan so that Claude can digitise them and give them a first structure.*

## Chapter 1: If We Succeed

### The central idea

The classical definition of intelligence, applied to machines, leads to a problem: a more intelligent machine is not necessarily a good thing for us. Russell proposes to redefine what we expect from machines.

### A timeline of AI

| Date | Milestone |
| --- | --- |
| 1956 | Birth of the field: John McCarthy and Marvin Minsky organise a summer programme, with Claude Shannon |
| 1960 | First boom |
| 1980 | Peak, followed by a slump |
| 1990 | A lot of mathematics enters the field, new upswing |
| 2011 | Rise of deep learning |
| 2016–2017 | DeepMind and AlphaGo |
| Today | Steeply rising curve |

### The parallel with nuclear physics

- 1933, Rutherford: "Anyone who looks for a source of power in the transformation of the atoms is talking moonshine."
- 24 hours later, Szilard imagines a nuclear chain reaction.
- 1939: first patent for a nuclear weapon filed in France.
- Lesson: the shift from "impossible" to "feasible" can be sudden. We should not bet on a breakthrough not happening.

### A current example: content selection algorithms

- They are not particularly intelligent, but they are in a position to influence billions of people (the case of click-through rate optimisation).
- To maximise clicks, they end up changing users' minds to make them more predictable.

### Key definitions

**Intelligence (standard model)**

> "Humans are intelligent to the extent that our actions can be expected to achieve our objectives."

In this framework, if we replace "humans" with "machines", more intelligence is not necessarily a good thing: the machine pursues its own objectives, which are not necessarily ours.

**Beneficial machines (Russell's proposal)**

Starting question: are the machines' objectives the same as our objectives?

> "Machines are beneficial to the extent that their actions can be expected to achieve our objectives."

### References cited

- Norbert Wiener, *Some Moral and Technical Consequences of Automation* (1960)

### Key takeaways

1. AI progresses in waves, and the recent acceleration is strong.
2. As with nuclear physics, a breakthrough can come much sooner than expected.
3. Even systems that are not very intelligent can have a massive impact.
4. The real issue is not making machines more intelligent, but making sure their actions serve our objectives.

## Chapter 2: Intelligence in Humans and Machines

*Notes in progress.*

### The central idea

The way AI defines success is flawed. Russell starts from what intelligence is in living beings to show where the standard model of AI comes from, and what its limits are.

### Defining intelligence

> "[...] an entity is intelligent to the extent that what it does is likely to achieve what it wants, given what it has perceived."

- What matters is competence, not consciousness.
- As for consciousness, nobody really knows what it is.

### Intelligence and evolution

- In humans, maximising rewards makes it more likely that one's genes are passed on.
- Learning speeds up evolution: this is the Baldwin effect. Learning is an evolutionary shortcut.
- This shortcut is accelerated even further by an organised civilisation, able to pass information on.

### Rationality

- Is being rational the same as maximising utility? (Bernoulli)
- Utility has to be inferred from preferences.

> "A rational agent acts so as to maximize expected utility."

Open question: whose utility? A single human's? A family's? A tribe's?

### Several agents: game theory

- Utility works for an agent acting alone. With more actors, game theory comes into play.
- Game theory extends the notion of rationality to multiple agents.
- The most important notion is no longer maximum utility, but the Nash equilibrium.
- This can make cooperation the best strategy, but sometimes the "players" choose mutual destruction.

### Computers

- Universality: Turing, 1936.
- Algorithms must be implemented as programs, in a programming language.
- The limit of computers is not hardware, it is software: running a poorly designed algorithm on a faster machine doesn't help, it just gives you the wrong answer faster.
- There are physical limits on hardware, but this doesn't mean there are limits on creating AI.

### Connecting the dots

*My own associations, when an idea in the book reminds me of another one. These are not Russell's ideas.*

- Software rather than hardware as the limit: this reminds me of today's discussions about the harness in AI.

### References cited

- Daniel Bernoulli, expected utility
- The Baldwin effect (James Mark Baldwin)
- John Nash, the Nash equilibrium
- Alan Turing, universality of computers (1936)
