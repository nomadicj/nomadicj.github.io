---
layout: post
title: "Who Owns the Code Nobody Wrote?"
categories: [leadership, ai, engineering]
tags: [accountability, ownership, ai agents, code review, engineering leadership, incident management]
description: "An agent wrote it, a reviewer approved it, a platform team configured the agent, and it broke in production. Who's accountable? Applying single ownership to AI-authored work."
keywords: ["AI accountability", "code ownership", "AI agents", "engineering leadership", "single point of accountability", "post-mortem", "AI governance"]
draft_notes: |
  Series: AI & the engineering org (#5). Sequel to If Everyone Is Responsible, No One Is Responsible.
  TODO: open with a short real-ish scenario (anonymized) if you have one. The hypothetical works as a fallback.
---

Here's a scenario that's becoming routine.

An engineer asks a coding agent to add retry logic to a payments integration. The agent writes the change and its tests. A second engineer reviews the PR, sees green checks, skims a reasonable-looking diff and approves it. The agent was set up by the platform team with organization-wide instructions. The model behind it was updated by its vendor last week.

Three days later, a retry storm double-charges a few hundred customers.

In the post-mortem, someone asks the question: *who owns this?*

## The old problem in a new shape

In [If Everyone Is Responsible, No One Is Responsible]({% link _posts/2024-12-15-If-Everyone-Is-Responsible-No-One-Is-Responsible.md %}) I argued that diffused responsibility leads to diffused accountability, and diffused accountability leads to diffused outcomes. The fix was clear single ownership: one named person accountable for each outcome, even when many people contribute.

AI doesn't change that principle. It makes it far easier to violate without noticing, because it adds a participant who *looks like* a contributor but can't be accountable.

Look at the scenario again. There are five candidates for blame:

- the engineer who prompted it
- the reviewer who approved it
- the platform team who configured the agent
- the vendor who changed the model
- the agent itself

That's a perfect recipe for diffusion. Everyone has a reasonable story about why it was really someone else's call.

## The agent is not a team member

We casually talk about agents as "teammates". It's a useful shorthand for how we collaborate with them. It's a terrible model for accountability.

An agent can't be on call. It can't be coached, can't feel the weight of a post-mortem, and has no reputation at stake. It doesn't learn from this incident in any way you control. "The AI did it" is not a root cause. It's a description of *which tool* a human used.

**Principle: every change has a human owner, and it's the person who merged it.**

## Clarifying the roles

Single ownership doesn't mean only one person contributes. It means each *responsibility* has exactly one owner. For AI-authored work, I'd draw the lines like this:

**The author owns the change.**
Whoever directed the agent and opened the PR is the author, full stop. If you put it up for review, you're asserting that you understand it and believe it's correct. If you can't explain a line, you're not ready to open the PR.

**The reviewer owns the approval.**
Approval means "I understood this and I'm comfortable it's safe", not "the checks are green". When generation is cheap, review is where most of the real engineering judgement happens. Reviewers should feel free to reject work purely because it's too large to understand.

**The platform team owns the tooling's defaults.**
If the organization-wide agent configuration encourages unsafe patterns, skips tests or has excessive permissions, that's a platform defect and it has an owner. But it's a contributing factor, not a transfer of the change's ownership.

**The service owner owns the outcome.**
Whoever owns the payments service owns the fact that customers were double-charged. That doesn't change because of who, or what, typed the code.

**Leadership owns the incentives.**
If the organization rewards PR count, celebrates "AI-generated percentage" or under-staffs review, leadership owns the predictable result. Pressure to ship fast and approve faster is a system cause, not an individual one.

## Practical guardrails

A few things that make this ownership real rather than theoretical:

1. **Record agent involvement, don't hide it.** A simple PR label or commit trailer shows where AI was involved. Not to blame anyone, but so you can learn from patterns.
2. **Scale the review to the blast radius.** A docs change and a money-movement change shouldn't get the same level of scrutiny, whoever wrote them.
3. **Constrain agent permissions like any other actor's.** Least privilege applies to agents. An agent that can merge its own PRs to a payments service is a governance decision someone made. Make sure it was deliberate.
4. **Ask in post-mortems: "What did the human believe when they approved this?"** That gets to the real failure, which is usually a gap in understanding, incentives or tooling. "The AI got it wrong" leads nowhere.
5. **Make "I don't understand this" a safe thing to say.** If reviewers feel pressure to approve generated work they can't follow, you've built a system that guarantees comprehension failures.

## The short version

Agents can write code. They can't own it.

The more of the typing we hand to machines, the more important it becomes that a named human stands behind every change and every outcome. When everyone is responsible, no one is. When *the AI* is responsible, it's the same problem with better tooling.
