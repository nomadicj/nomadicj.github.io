---
layout: post
title: "Buyer Beware | Considerations When Weighing an M&A Opportunity - AI"
categories: [leadership, m&a, ai]
tags: [mergers and acquisitions, due diligence, ai, technical due diligence, model risk, data rights]
description: "Part 5 of the Buyer Beware series. Every target now claims to be 'AI-native'. How to tell real capability from a thin wrapper, and the new risks hiding in AI-heavy codebases, model dependencies and data rights."
keywords: ["AI due diligence", "M&A technical due diligence", "AI acquisition", "model risk", "data rights", "AI-generated code", "engineering leadership"]
draft_notes: |
  Series: Buyer Beware Part 5 (also AI & the engineering org #7).
  TODO: add to the series index page (_posts/2023-09-25-Buyer-Beware-M&A-Series-Index.md) when publishing.
  TODO: careful with anything that could read as commentary on a specific deal you've been part of. Keep it general.
  TODO: match the checklist format of Parts 1–4 if they use a specific style.
---

The [Buyer Beware series]({% link _posts/2023-09-25-Buyer-Beware-M&A-Series-Index.md %}) covered operations, people, technology and integration. That framework still holds. But in the last two years nearly every acquisition target has started describing itself as "AI-powered" or "AI-native", and a new set of questions has become essential to engineering due diligence.

Some of these risks are new versions of old ones. Some are genuinely new. All of them are easy to miss in a data room built to tell a story.

## 1. Capability: what is actually there?

The first question is the simplest and the most commonly fudged: **what does the AI actually do, and what would it take to reproduce it?**

**Questions to ask:**
- Strip away the model calls. What's left? Is there a genuine domain model, proprietary workflow or data asset, or is it a prompt and a UI around a third-party API?
- What would a competent team need to replicate it in 90 days with off-the-shelf models?
- How do they measure quality? Is there an evaluation suite with real test cases and tracked results, or does quality mean "the demo looked good"?
- How has quality changed across model upgrades? Do they have the data to answer that?

**Red flags:**
- No evaluation suite, or an evaluation suite nobody runs
- Accuracy claims with no defined method
- The "AI moat" disappears if you swap the model vendor

**Green flags:**
- A versioned evaluation set grounded in real customer cases
- A clear separation between the deterministic core (data, rules, state) and the model-driven layer
- Defensibility that comes from data and domain modeling, not prompts. (I've written before about why [state engines]({% link _posts/2025-05-10-SaaS in the age of AI - the winners are going to be the state engines.md %}) are where the value lives.)

## 2. Dependency: who do they really depend on?

**Questions to ask:**
- Which model providers do they rely on, and under what terms? Consumer terms, enterprise agreement or committed spend?
- What happens to cost, latency and quality if the primary provider changes pricing, deprecates a model or has an outage?
- How hard is it to switch providers? Has anyone actually tried?
- What does inference cost per customer, and how does that scale with usage? Is the margin story real once you're paying for usage?

**Red flags:**
- Gross margin that only works at current promotional pricing
- Hard-coded dependence on a single model version
- No fallback for provider outages

## 3. Data: what are they allowed to do with it?

This is where I'd spend the most diligence time.

**Questions to ask:**
- What customer data is sent to third-party models? Is that permitted by their customer contracts and privacy commitments?
- Has customer data been used to train or fine-tune anything? With what consent?
- Where does training and evaluation data come from? Is it licensed, scraped, synthetic or customer-derived?
- Can they honour a deletion request across every place data has flowed, including fine-tuned models, embeddings and logs?
- What regulatory regimes apply to their AI features, and what have they actually done to comply?

**Red flags:**
- "We don't train on customer data" with no technical control enforcing it
- Embeddings or fine-tunes built on data the contracts don't clearly allow
- No inventory of where data flows

## 4. The codebase: how was it built?

Many targets now have codebases written largely with AI assistance. That isn't a red flag in itself. Comprehension debt is.

**Questions to ask:**
- Who on the team can explain the core systems end to end, without notes?
- How large are typical PRs, and how thoroughly are they reviewed?
- How does test quality compare with test quantity? Do tests describe behavior, or only confirm what the implementation already does?
- How long does it take to diagnose a production incident? Ask for the last three post-mortems.

**Red flags:**
- Rapid growth in lines of code with a flat team size and no matching growth in tests or documentation
- Key systems that nobody currently on the team built or fully understands
- Very high velocity with incident diagnosis times that keep growing

## 5. People: who holds the judgement?

Part 2 of this series covered key-person risk. AI sharpens it.

**Questions to ask:**
- Who designed the evaluation approach, the prompts, the agent architecture and the data pipelines? Are they staying?
- Is the AI capability concentrated in one or two people?
- Can the wider team operate and improve the AI features, or only use them?

**Red flags:**
- One "AI person" whose departure would freeze the roadmap
- Team members who can't explain why the system behaves as it does

## 6. Integration: what happens on day one?

**Questions to ask:**
- Do their AI data flows meet *your* security, privacy and procurement standards? If not, what has to be turned off at close?
- Do their model providers clash with yours, or with your enterprise agreements?
- Will your customers' contracts allow their AI features to run on your customers' data?

**Red flags:**
- AI features that can't legally or contractually be offered to the acquirer's existing customers
- Integration plans that assume AI features carry over unchanged

## The summary question

If you only ask one question, ask this:

> *If we removed every model call from this product tomorrow, what would we still be buying, and would it be worth the price?*

If the answer is "a strong domain model, valuable data with clean rights, and a team that understands both", the AI is upside. If the answer is "not much", the AI is the whole valuation, and it's sitting on someone else's infrastructure.
