---
layout: post
title: "Organisational Convection | Where Do Seniors Come From When Agents Do the Junior Work?"
categories: [leadership, ai, hiring]
tags: [hiring, junior engineers, senior engineers, team composition, talent pipeline, ai]
description: "Engineering organizations are quietly cutting junior hiring because agents can do 'junior work'. It looks efficient. It's a slow-motion talent crisis. Here's how heat actually moves through an engineering org."
keywords: ["junior engineers AI", "engineering hiring", "talent pipeline", "team composition", "senior engineers", "organizational design", "engineering leadership"]
draft_notes: |
  Series: AI & the engineering org (#6). Rebuilt from the 2022 "Organisational Convection" draft (it was title-only).
  Builds on Splitting Hives + Team Composition posts.
  TODO: the convection metaphor is yours. Check that it lands the way you originally intended.
  TODO: add your own hiring ratios / experiences from scaling teams (Uplight, MediaValet etc.) if you're comfortable.
---

I started a post with this title in 2022. It was going to be about a fairly ordinary question: given your development needs, when should you hire junior engineers and when should you hire seniors?

It sat in my drafts for four years. In that time the question went from ordinary to one of the most contentious in engineering leadership. Agents now do much of what we used to call "junior work", and many organizations have concluded, quietly or openly, that they don't need to hire juniors anymore.

I think that's one of the most expensive mistakes our industry is currently making. To explain why, I need the metaphor I had in 2022.

## Convection

Convection is how heat moves through a fluid. Warm material rises, cools, sinks and gets heated again. The circulation is what keeps the system alive. Stop the flow and you get layers: hot at the top, cold at the bottom, nothing moving between them.

Healthy engineering organizations circulate too:

- **Juniors** arrive with energy, fresh perspective and few assumptions. They take on well-defined work and build skill through repetition and feedback.
- **Mid-level engineers** take on ambiguity, own components, and start to teach.
- **Seniors and staff** carry judgement and context. They shape systems and, critically, *heat up the people below them*: mentoring, reviewing, explaining why.
- Over time, the people who were juniors *become* the seniors. The cycle continues.

Every level both receives and transfers heat. That's how culture, context and judgement move through an organization. As I wrote in [Splitting Hives]({% link _posts/2022-11-23-Splitting Hives | The key way to grow engineering organisations while maintaning culture.md %}), growth that preserves culture depends on new people joining an existing context, not on building new teams from scratch.

## What happens when you remove the bottom layer

Hiring only seniors and backfilling the junior work with agents looks great on a spreadsheet:

- higher output per head
- less mentoring overhead
- fewer onboarding costs
- no "wasted" time on work an agent does in minutes

For about two to three years, it probably *is* more efficient.

Then the bill arrives:

**No one is rising.** Seniors aren't hired, they're grown. Every staff engineer you'll need in 2030 is someone who should be learning the fundamentals right now. If they aren't in your organization, they're in someone else's, or they aren't anywhere.

**Seniors stop transferring heat.** Teaching is how seniors sharpen and articulate their judgement. A team of seniors with no one to teach becomes a set of individuals with deep but unexamined context, and that context leaves when they do.

**The market gets tighter for everyone.** If the whole industry stops hiring juniors, the supply of seniors in five years shrinks for *everyone*. It's a collective-action problem, and organizations that keep investing will have a structural advantage.

**Your agents lose their best teacher.** The people who know how to direct agents well are the people who understand the fundamentals the agent is automating. Skip the fundamentals and you get engineers who can prompt but can't evaluate.

## So when do you hire junior, and when senior?

The 2022 version of this post would have said: it depends on your development needs. That's still true, but the inputs have changed.

**Hire senior when:**
- you're entering a new domain with no internal context to draw on
- the work is mainly judgement: architecture, risk, ambiguity, cross-team trade-offs
- you need to raise the bar on review and comprehension (see [Generation Is Cheap, Comprehension Is Expensive](#)) <!-- TODO: link once published -->
- you're about to split a hive and need leadership coverage

**Hire junior when:**
- you have seniors with the capacity and inclination to teach. This is the precondition. Without it, don't.
- you have a stable domain where people can build depth
- you're planning for where your organization needs to be in three to five years, not three to five quarters
- you want fresh eyes on how your team works with AI. Juniors often adopt new workflows faster than anyone.

## The junior role changes. It shouldn't disappear.

The "junior work" agents now handle (boilerplate, simple CRUD, straightforward bug fixes) was never the *point* of being junior. It was the vehicle for learning. If agents take the vehicle, we need a new one.

Some things I've seen work, or would try:

<!-- EDIT: replace or ground these with your own experience. -->

1. **Juniors as reviewers, not just authors.** Reviewing agent output with a senior alongside teaches judgement faster than writing boilerplate ever did.
2. **Deliberate "no-agent" reps on fundamentals.** Like a musician practising scales. Not as a rule for production work, but as structured learning.
3. **Ownership of small, real systems.** Judgement is built through consequences. Give juniors something small that's genuinely theirs, including the pager.
4. **Make teaching part of the senior role's measured outcomes.** If seniors aren't measured on growing people, convection stops, whatever your hiring plan says.

## The long game

[Team composition]({% link _posts/2023-08-09-Team Composition | What team compositions should I be using to achieve my goals?.md %}) has always been about matching the team to what you need to achieve. What's changed is how far ahead you have to look.

An organization that only hires seniors is optimizing for this year's output with next decade's capability. Agents make that trade more tempting than ever. Keep the heat moving.
