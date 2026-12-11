---
layout: post
title: "Generation Is Cheap, Comprehension Is Expensive"
categories: [engineering, ai, productivity, methodology]
tags: [code review, theory of constraints, incremental delivery, ai coding, engineering practices]
description: "AI collapsed the cost of writing code. It didn't touch the cost of understanding it. The bottleneck in software delivery has moved, and most teams haven't noticed."
keywords: ["AI code review", "theory of constraints", "developer productivity", "comprehension debt", "incremental delivery", "AI coding agents", "pull request size"]
draft_notes: |
  Series: AI & the engineering org (#4). Sequel to Making Big Leaps with Small Steps.
  TODO: add a real (anonymized) number: PR size, review wait time, or queue growth from a team you've seen.
  TODO: decide if "comprehension debt" is your term to coin or credit someone else's usage.
---

For most of the history of software, writing code was the expensive part. That's what we estimated, staffed for and optimized for. Our processes (sprints, story points, velocity) were built around the scarcity of code.

That scarcity is gone. A competent engineer with a good agent can produce in an hour what used to take a week.

The trouble is that writing the code was never the only cost. Something has to happen between "the code exists" and "the code is safely running in production and the team understands it". That part hasn't gotten meaningfully cheaper. In some ways it's become more expensive.

## The constraint moved

Anyone who's read *The Goal* knows the core idea of the theory of constraints. A system's throughput is set by its bottleneck. Optimizing anything that isn't the bottleneck doesn't make the system faster. It just builds a bigger pile of inventory in front of the bottleneck.

For decades the bottleneck in most teams was *writing code*. AI blew that open. So where did the constraint go?

In the teams I talk to, it has moved to some combination of:

- **Review.** Someone has to read it, understand it and take responsibility for it.
- **Verification.** Tests that actually test behavior, not tests generated to agree with the implementation.
- **Product decisions.** When building is cheap, the slowest step becomes deciding *what* to build.
- **Integration and deployment.** Merging, sequencing and releasing safely.
- **Operational understanding.** When it breaks at 2am, someone has to know how it works.

The tell-tale signs: PRs are bigger, review queues are longer, "LGTM" arrives faster, and incidents take longer to diagnose because nobody holds a complete model of the code anymore.

<!-- EDIT: add an anonymized metric or anecdote here. -->

## Comprehension debt

We have a name for the cost of shortcuts in code: technical debt. We need one for the cost of shortcuts in *understanding*.

**Comprehension debt** is the gap between the code that exists in your system and the code your team actually understands.

It grew slowly when every line was written by a human who at least understood it at the time. It can now grow at the speed of generation. Like technical debt, it doesn't hurt when you take it on. It hurts later, during the incident, the migration, the security review or the moment you need to change something and realize nobody knows why it works.

## Why small steps matter more now

In [Making Big Leaps with Small Steps]({% link _posts/2025-05-24-Making Big Leaps with Small Steps - A Practical Guide for the Modern Engineer.md %}) I argued that small, frequent, independently shippable increments are the most reliable way to deliver. With AI, that argument gets *stronger*, not weaker.

When code was expensive, there was a natural limit on change size: you could only write so much in a day. That limit is gone. The only thing keeping changes reviewable now is discipline.

A 2,000-line PR generated in twenty minutes is not twenty minutes of work. It's twenty minutes of generation and several hours of comprehension that someone either does properly or skips. Most of the time, they skip it.

## Moving the effort to where the constraint is

If comprehension is the bottleneck, the work should be designed around it:

**1. Cap the size of change, not the speed of generation.**
Agree a review-able size and hold it. If the agent produced more, split it before you ask for review.

**2. Review the intent before the implementation.**
Ask for, or write, a short description of the approach *before* the code. Reviewing a plan is cheap. Reviewing 2,000 lines to reverse-engineer the plan is not.

**3. Make tests the specification, written or reviewed by humans.**
If an agent writes both the code and its tests, you've verified that the code agrees with itself. Humans should own the definition of "correct".

**4. Use AI on the comprehension side too.**
Summarizing a change, tracing its effects and spotting risky areas are all useful. But treat it as an aid to understanding, not a substitute for it.

**5. Measure the queue, not the output.**
Time from PR opened to merged, and review time per line, tell you where the constraint is. Lines generated per engineer tells you nothing.

**6. Protect the deep-understanding roles.**
Every system needs people who know how it really works. Make it someone's explicit job to keep that understanding current, especially for the parts of the system that matter most.

## The new economics

The cost of software has always had two parts: making it and understanding it. For forty years we priced them together because they came together. Now they've split.

The teams that win won't be the ones that generate the most code. They'll be the ones that keep generation and understanding in balance, and treat human comprehension as the scarce resource it has become.
