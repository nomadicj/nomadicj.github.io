---
layout: post
title: "Fissile Material and Frontier Models | Is Compute the Chokepoint We Can Still Govern?"
categories: [ai, strategy, governance]
tags: [ai governance, ai safety, compute governance, nonproliferation, frontier models, policy]
description: "Nuclear weapons were hard to proliferate because fissile material was hard to produce. Training frontier models is hard and expensive in the same way. That chokepoint may be our best chance at real AI governance, and it won't stay open for long."
keywords: ["AI governance", "compute governance", "nuclear nonproliferation analogy", "frontier AI", "AI safety", "model weights security", "export controls", "open weights"]
draft_notes: |
  Series: standalone opinion piece. Different register from the engineering-org series; more policy/strategy.
  Source idea: "In the same way small-time terrorists couldn't build nukes because fissile material was stupidly hard to produce, could expensive model training give us the same control point? If we don't act soon, dangerous models will exist, and once they run on home hardware we're in real trouble."
  TODO: decide how strong a position you want to take. The draft argues "yes, and urgently, but the analogy breaks in two important places".
  TODO: fact-check any specifics before publishing (EU AI Act compute threshold, chip export controls). Policy moves fast; cite current sources.
  TODO: consider citing the compute governance literature (e.g. "Computing Power and the Governance of Artificial Intelligence", Sastry, Heim et al., 2024) so it doesn't read as if the idea is new. Your angle is the urgency and the engineer's view.
---

The biggest reason the world didn't fill up with nuclear-armed terrorist groups wasn't that the physics was secret. The basic principles of a fission weapon have been widely understood for decades.

The reason was **fissile material**. Producing enough highly enriched uranium or plutonium needs industrial infrastructure: enrichment cascades, reactors, reprocessing plants. Those facilities are huge, expensive, power-hungry, hard to hide and dependent on specialized equipment that only a few suppliers can make. That gave the world something to govern. The nonproliferation regime (treaties, inspections, export controls, material accounting) works mostly by controlling access to that one hard-to-make ingredient.

The weapons knowledge leaked. The material was the chokepoint.

I've been wondering whether frontier AI has a similar chokepoint, and whether we're about to waste it.

## Compute is the fissile material

Training a frontier model today needs:

- tens of thousands of advanced accelerators
- data centers with enormous power and cooling needs
- a semiconductor supply chain concentrated in a very small number of companies and countries
- capital that only a handful of organizations can raise

That looks a lot like enrichment. It's physical, expensive, visible and concentrated. You can't train a frontier model in a garage, just as you couldn't enrich uranium in one.

Which means, in principle, we can govern it:

- **Know who's training what.** Large training runs are hard to hide. Requiring them to be reported, the way some regulations already set compute thresholds for "systemic risk" models, is the equivalent of declaring your facilities.
- **Control the supply chain.** Advanced chip export controls already exist. They're crude, but they show the lever is real.
- **Know your customer for cloud compute.** If you rent enough compute to train a frontier model, someone should know who you are and what you're doing.
- **Evaluate before release.** Dangerous-capability testing before deployment is the equivalent of inspection.
- **Secure the material.** Treat frontier model weights like fissile material: guarded, accounted for and protected against theft.

The economics that make frontier AI so concentrated, which people rightly worry about for competition and power reasons, also make it *governable*. At the moment, only a handful of organizations could build the most dangerous systems. That won't always be true.

## Where the analogy breaks

This is where it gets uncomfortable, because the analogy fails in exactly the places that make the problem urgent.

**1. Weights are copyable. Fissile material isn't.**
Plutonium is physical. If you steal a kilogram, the owner notices it's gone and you have exactly a kilogram. Model weights are a file. Once a dangerous model is trained, one leak, theft or release produces unlimited perfect copies, for free, for ever. The expensive part (training) only has to happen *once* for the chokepoint to be bypassed for everyone.

With nuclear weapons, every proliferator had to cross the material barrier themselves. With AI, only the first one does.

**2. The cost curve goes down.**
Enrichment hasn't become a thousand times cheaper. AI compute keeps getting cheaper, and algorithmic efficiency gains compound on top. Each generation of hardware and technique brings a given capability closer to consumer reach. Capabilities that need a national-scale data center today may need a server rack in a few years, and eventually a gaming PC or a laptop.

That's your point exactly: **the chokepoint is temporary.** The cost barrier that makes governance possible is shrinking. Once a dangerous capability runs on consumer hardware, governing compute no longer helps. All you can govern then is behavior, at internet scale. Historically, that has gone badly.

**3. The dual-use problem is much broader.**
Enrichment facilities have limited civilian uses beyond power generation. The same accelerators that train frontier models also run drug discovery, climate science and nearly all of modern computing. Controls that are too tight do real harm, and that makes them politically fragile.

## So what follows?

If the window is real and closing, a few things follow:

**Govern at the top while the top is narrow.**
The time to establish reporting, evaluation, security standards and accountability for frontier training is *now*, while only a few organizations can do it. Every year we wait, the number of actors who would need to be included grows.

**Treat weight security as a first-order problem.**
If copyability is what breaks the analogy, protecting the weights of the most capable models is what keeps the analogy working. Weight security isn't an IT hygiene question. It's the core of the nonproliferation equivalent.

**Make release decisions capability-based, not ideological.**
The open-versus-closed debate is often argued as a matter of principle. I'd argue it should be a matter of *capability*. Openness has enormous benefits for models below a dangerous-capability threshold. Above that threshold, releasing the weights is irreversible in the most literal sense. You can't recall a file.

**Accept that it won't be perfect.**
The nonproliferation regime isn't perfect either. States have crossed the line. But it has dramatically slowed and limited proliferation compared with a world without it. "Imperfect but meaningful" is the standard to aim for, not "airtight".

## The counter-arguments

<!-- EDIT: steelman the opposition properly. It strengthens your position. -->

To be fair to the other side:

- **Concentration of power.** A governance regime built around a few labs and governments risks entrenching exactly the actors we should worry about most.
- **Regulatory capture.** Compute thresholds can become a moat for incumbents dressed up as safety.
- **Openness as a safety mechanism.** Open models let more researchers study, test and harden AI systems. Security through obscurity has a poor track record.
- **Geopolitics.** Unilateral controls may simply move development elsewhere.

All of these are real. None of them, I think, removes the core argument. Right now there's a physical, expensive, concentrated bottleneck. It's shrinking. And we'll never have one this tight again.

## The engineer's view

As engineers, we know the difference between a control you build into a system at design time and one you try to bolt on after it's in production with millions of users. The first is hard. The second is usually impossible.

AI governance is still at design time, just about. The fissile material is still hard to make. Once the capability runs on the chip in your laptop, governance becomes a bolt-on.

We should build the controls while there's still a chokepoint to build them around.
