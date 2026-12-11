---
layout: post
title: "Simple Sabotage: The AI Adoption Edition"
categories: [leadership, ai, engineering]
tags: [ai adoption, engineering leadership, organizational design, sabotage, change management]
description: "The 1944 Simple Sabotage Field Manual, updated for the way organizations quietly destroy their own AI adoption, with the counter to every tactic."
keywords: ["AI adoption", "engineering leadership", "simple sabotage field manual", "AI mandates", "developer productivity", "change management"]
draft_notes: |
  Series: AI & the engineering org (#3). Companion to The Anti-Sabotage Field Manual. Same three-part structure.
  TODO: link to the Anti-Sabotage Field Manual once you've settled the final URL (permalink is /2026/the-anti-sabotage-field-manual/).
  TODO: cut to the strongest 5–6 per section. I erred on more so you have choices.
---

In [The Anti-Sabotage Field Manual](/2026/the-anti-sabotage-field-manual/) I took the OSS's 1944 *Simple Sabotage Field Manual* and inverted it for engineering organizations. The uncomfortable conclusion was that most organizations carry out the manual's tactics on themselves, by accident, every quarter.

AI adoption has given them a whole new set of opportunities.

Nobody sets out to sabotage it. Every tactic below is well-intentioned. Each one *feels* like leadership, governance or rigor. Together, they produce the most common outcome I see: a company that bought the tools, announced the strategy, and changed almost nothing about how work gets done.

Same structure as before: decisions, leadership and individual contributors. Each tactic comes with its counter.

---

## Part I: Decisions and Governance

**Sabotage: Form an AI Council.**
Make it cross-functional, with at least nine members, monthly meetings and a remit covering "strategy, policy, ethics and tooling". Make sure no one on it is currently shipping software.

**Counter: Small group, hard deadline, written output.**
Two or three people who use the tools daily, a fixed date and a published policy at the end. Revise it quarterly. A policy that's 80% right and live beats a perfect one in its fourth draft.

**Sabotage: Run the pilot forever.**
Pick a "representative" team, give them licenses and ask for a report. When the report comes in, extend the pilot to gather more data.

**Counter: Pilots have exit criteria.**
Decide upfront what result means "roll out", what means "stop" and what means "change approach". Then make the call on the date.

**Sabotage: Ban it, then act surprised.**
Prohibit the tools pending a security review. Don't resource the security review. Discover six months later that half the company is pasting code into personal accounts.

**Counter: Provide a sanctioned path that's easier than the unsanctioned one.**
Shadow AI is a demand signal, not a discipline problem. The fastest way to reduce risk is a well-governed tool people actually *want* to use.

**Sabotage: Wait for the technology to settle.**
"Let's see where things land before we commit."

**Counter: Default to the reversible move.**
Tools change every few months. That's an argument for cheap, reversible experiments, not for standing still. The skill you're building is *adaptation*, and you can only build it by doing.

---

## Part II: Leadership

**Sabotage: Measure adoption by usage.**
Track licenses activated, prompts sent, suggestions accepted and tokens consumed. Put it on a dashboard. Celebrate when the line goes up.

**Counter: Measure outcomes you already cared about.**
Lead time, change failure rate, time to restore, customer-facing throughput, and how often engineers are blocked. If AI is helping, those move. If only the usage chart moves, you've measured enthusiasm, not value. Usage targets also teach people to perform adoption rather than practice it.

**Sabotage: Mandate it from the top, with a percentage.**
"By Q3, 50% of code will be AI-generated."

**Counter: Direct the mission, not the mechanics.**
Set the outcome and let teams find where the tools actually help. A percentage-of-code target rewards generating code, which is the one thing you already had too much of.

**Sabotage: Announce the headcount savings before you've found them.**
Tell the board what AI will save, then backfill the evidence.

**Counter: Find the leverage first, then decide what to do with it.**
Nothing kills honest experimentation faster than engineers believing that being productive will make them redundant. If people think the tool is there to replace them, they won't show you where it works.

**Sabotage: Leave the process untouched.**
Give everyone an agent but keep the same sprint ceremonies, the same review process, the same approval gates and the same release train.

**Counter: Find the new bottleneck and attack it.**
If code arrives four times faster and review capacity is unchanged, you haven't sped up. You've built a queue. AI moves the constraint, usually to review, testing, product decisions and deployment. Leadership's job is to follow it.

**Sabotage: Make it someone's side project.**
Appoint an "AI champion" with no time, no budget and no authority.

**Counter: Make enablement a real team.**
An enabling team with a mandate to build the shared prompts, context, tooling and guardrails, and to measure how much faster its consumers ship.

---

## Part III: Individual Contributors

**Sabotage: Accept everything.**
Ship whatever the agent produced, because it compiled and the tests it wrote passed.

**Counter: You own what you merge.**
If you can't explain it, you can't approve it. "The AI wrote it" is not a root cause anyone will accept in a post-mortem.

**Sabotage: Reject everything.**
Try it once on the gnarliest legacy problem you have. Declare it useless. Never try again.

**Counter: Find the 30% where it's excellent.**
Tests, migrations, boilerplate, exploration, first drafts and reading unfamiliar code. Start where the leverage is obvious and expand from there.

**Sabotage: Hoard the tricks.**
Keep your prompts, workflows and context files to yourself. It's your edge.

**Counter: Write it down where the team can find it.**
The shared context, conventions and workflows are what separate a team that uses AI well from a collection of individuals who each use it a bit.

**Sabotage: Generate the 2,000-line PR.**
It was so easy to write. Surely someone can review it this afternoon.

**Counter: Small steps still win.**
The cost of code has dropped. The cost of *understanding* it hasn't. Keep changes small enough for a human to genuinely review.

---

## A Final Note

The original manual worked because every tactic looked like reasonable behavior. These do too. Councils look like governance, usage dashboards look like accountability, and pilots look like prudence.

The tell is the same as it was in 1944: **activity is rising and outcomes aren't moving.** If that describes your AI program, check the list.
