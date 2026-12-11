---
layout: post
title: "The State Engine Thesis, 18 Months On"
categories: [technology, saas, ai, strategy]
tags: [ai, saas, agents, state management, systems of record, quote-to-cash]
description: "In May 2025 I argued the SaaS winners of the AI era would be the state engines. Agents have arrived since then. Here's what held up, what I got wrong, and what it means for builders now."
keywords: ["SaaS strategy", "AI agents", "systems of record", "state engines", "MCP", "quote-to-cash", "CPQ", "software architecture"]
draft_notes: |
  Series: AI & the engineering org (#1). Builds on the May 2025 state engines post.
  TODO: tighten the "what I got wrong" section. That's the part that earns trust.
  TODO: one concrete CPQ / quote-to-cash example from your own experience (keep it generic enough to be public).
---

In May 2025 I wrote that [the winners in SaaS would be the state engines]({% link _posts/2025-05-10-SaaS in the age of AI - the winners are going to be the state engines.md %}). Interfaces were going to be commoditized, and the lasting moat would be the authoritative, well-modeled source of truth for a domain.

Eighteen months later the industry has gone from talking about agents to running them in production. It's worth checking the prediction against what actually happened, so here's the honest scorecard.

## What held up

**Interfaces did get cheaper. Much cheaper.**
Teams now generate a competent internal tool, dashboard or admin screen in an afternoon. The screen that used to be a quarter's roadmap item is a prompt and a code review. Nobody's moat survived on "our UI is nicer".

**Agents made the state *more* valuable, not less.**
This is the part I underestimated. I framed state engines as something AI would *highlight*. In practice, agents are *entirely dependent* on them. An agent is a reasoning loop wrapped around tool calls. Those tools read and write state somewhere. If the state is ambiguous, inconsistent or poorly modeled, the agent doesn't fail loudly. It fails confidently.

The more autonomy you give an agent, the more you depend on the system underneath it telling the truth.

**The protocol layer turned state into a product surface.**
With tool protocols like MCP becoming standard plumbing, "what does your system expose to agents, and how safely?" became a buying question. Your API used to be an integration detail. Now it's the interface. The companies with clean domain models are shipping agent-ready surfaces quickly. The companies with twelve years of accreted tables are discovering that the model was the product all along.

## What I got wrong (or under-weighted)

<!-- EDIT: be candid here. Candidates below; keep the ones you actually believe. -->

**I underestimated how much the *write path* matters.**
I talked about state as data. The harder problem turned out to be *state transitions*: who is allowed to change what, under which rules, with what audit trail. Reading state is easy to expose. Letting a non-deterministic actor *change* state safely is the real engineering problem. Validation, permissions, idempotency, reversibility. That's where the moat actually lives.

**I implied the interface stops mattering. It doesn't. It moves.**
The interface didn't disappear. It became conversational, ambient and embedded in other people's products. What matters now is less the pixels and more the *contract*: how your domain is described to a model, what the tool affordances are, how errors are surfaced so an agent can recover.

**"Data is the moat" was too vague.**
Plenty of companies have lots of data and no moat. The moat is *modeled* data: data with semantics, invariants and history that an outsider can't reconstruct by scraping your screens.

## The deterministic core, probabilistic edge pattern

The architecture that seems to be winning looks like this:

- **A deterministic core** that owns the state and enforces the invariants: pricing rules, entitlements, approvals, ledgers, contracts. It never guesses.
- **A probabilistic edge** where models and agents interpret intent, draft, summarize, recommend and orchestrate.
- **A narrow, well-described boundary** between the two, where every write is validated, attributable and reversible where possible.

Quote-to-cash is the clearest example I know. An agent can absolutely help a rep assemble a quote, suggest bundles, draft terms, or chase a stalled approval. But nobody, not the customer, not finance, not the auditors, will accept a *hallucinated price* on a signed contract. The price, the discount guardrails, the revenue schedule: that's the state engine. The agent works *on* it, never *instead of* it.

<!-- EDIT: add a short, public-safe example from CPQ / quote-to-cash work. -->

## What this means for builders now

If you're building SaaS today, the questions have sharpened since 2025:

1. **Is your domain model legible to a machine?** Could you describe your core entities, their relationships and their invariants to an agent in a page? If not, neither can your competitors' agents, and neither can yours.
2. **Is every state change guarded at the core, not the UI?** If your business rules live in front-end validation, an agent will walk straight past them.
3. **Can you explain every change after the fact?** Who or what made it, on whose behalf, with what inputs. Auditability is no longer a compliance checkbox. It's how you debug a fleet of agents.
4. **Are you exposing capabilities, or just endpoints?** "Create quote" is an endpoint. "Create a quote that respects this customer's contract, the discount policy and the approval chain" is a capability. Agents need the second.

## The updated thesis

The 2025 version was "being the source of truth is the ultimate moat".

The 2026 version: **being the source of truth that is *safe for machines to act on* is the moat.** Read access is table stakes. Trusted write access, governed and explainable, is what everyone will connect to.

The state engines are still winning. The bar for what counts as one just went up.
