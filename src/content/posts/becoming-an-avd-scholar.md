---
title: "Becoming an AVD Scholar"
description: "avd-ops is now nine public repos and a question I want to answer properly. From here on I'm treating it as a research program, with PhD-level rigor."
date: 2026-12-09
tags: [avd-ops, research, euc]
image: ./becoming-an-avd-scholar/banner.png
---

![An open book drawn in glowing orange lines, its pages rising into a line chart of data points, between blue networks of desktops and servers](./becoming-an-avd-scholar/banner.png)

avd-ops started as one landing zone repo. It's now a family of nine public repos, and somewhere along the way it stopped being a toolkit to me and turned into a question I want to answer properly.

So I'm changing how I work on it. From here on, I'm treating avd-ops as a research program, with the kind of rigor you'd expect from a PhD. I'm serious about pursuing this at an academic level.

This post is the plan, and the method I'm borrowing to get there.

## What rigor means here

Building in public taught me a lot. It also let me get away with "it worked on my lab subscription."

Rigor means I stop getting away with that. Every claim the project makes needs:

- **A stated thesis.** What do I actually believe this system proves?
- **Hypotheses with a measure and a way to fail.** If I can't say what result would prove me wrong, it isn't a hypothesis yet.
- **Evidence.** A run record or a test behind every status, not a memory of a demo that went well.
- **A write-up that could survive review** by someone who doesn't know me and doesn't owe me anything.

## The method I'm borrowing

I'm going the independent route: no program, no advisor, just publishing the work and having it reviewed by peers. I didn't want to invent that path from scratch, and it turns out I don't have to. Cinzia, who runs the YouTube channel Lady of the Library, has a great video called [How to Become an Independent Scholar and Researcher](https://www.youtube.com/watch?v=iM5yNU9lHhM). It's written from a humanities point of view, but almost all of it carries over. Go watch it. Here's my summary of her method.

Her starting point: anyone can do independent research, whatever their degree, or however long it's been since they were in school. A degree mostly gives you structured time and one-on-one feedback. The skills themselves can be learned on your own schedule. And scholarship isn't the same as a personal reading list. It means writing and adding something new to a field.

From there, she lays out five steps.

1. **Read the real literature.** Popular non-fiction is a fine primer, but it gets away with broad generalizations and emotional storytelling. Peer-reviewed work, the kind university presses publish, is what a scholar has to engage with and cite.
2. **Get into the libraries.** National and university libraries, their databases, and their librarians, who are glad to help. If you're far from one, a paid subscription to a journal database is worth more than another streaming service.
3. **Follow the academics and show up.** Follow working scholars, join the subject mailing lists, and attend conferences, many of which stream for free. Turn your camera on, come back regularly, and ask good questions.
4. **Learn to write academically and find feedback.** Study guides, a writing tutor (often a PhD student), and eventually reviews from scholars you've built a real relationship with. Never with entitlement, and never during their grading season.
5. **Find your niche and start publishing.** Read the recent work to find the gap nobody has covered. Then start a blog or newsletter and write on a steady schedule. Without a university behind your name, that body of work is your credential, and you can build it around a job and a family.

## How it maps onto avd-ops

Here's how each of her steps translates to AVD.

| Her step | What it means for avd-ops | Where I am |
| --- | --- | --- |
| 1. Read the real literature | AVD has no shelf of university press books. There are a few self-published community books, but most of the serious writing is vendor and Microsoft whitepapers, plus what community experts have written and shared. That part is already cataloged in the [avd-ops standards library](https://avd-ops.dev/standards/): 269 sources and 1,093 claims. The new work is the peer-reviewed computer science literature on topics like remote display protocols, VM placement, infrastructure drift and self-adaptive systems, from places like ACM, IEEE and USENIX. | Half done |
| 2. Get into the libraries | Every source in the standards library is pinned, so a claim always points at the exact version I read. The next step is extending that bibliography into the academic journal databases. | Extending it |
| 3. Follow the experts and show up | The EUC community: twenty years of answering other people's problems, and now leading the World of EUC Chicago chapter. | Already doing it |
| 4. Find feedback | Peer review from other subject matter experts in EUC and AVD. Build the relationship first, respect their time, and never treat a free review as owed. | New work |
| 5. Find the gap and publish | The gaps in that literature are where avd-ops can add something. [avd-ops.dev](https://avd-ops.dev/) is the dedicated site for the research. | Starting now |

The research itself starts from three theses: a foundation thesis (deploy, see, detect, recover), a map thesis (what an environment should be), and an intelligence thesis (agents that help run it). I'm testing them in that order on purpose. Self-healing means nothing until I can prove detection and recovery work, so the intelligence work waits. You can read the [full thesis draft](https://github.com/avd-ops/avd-ops/blob/main/docs/thesis/thesis.md) and the [research design](https://github.com/avd-ops/avd-ops/blob/main/docs/thesis/research-design.md), with its measures and falsifiers, in the avd-ops repo.

## Keeping myself honest

The biggest weakness in this plan is me. The same person who builds the deployer also writes the checks that say it worked. That's circular, and a reviewer would catch it in five minutes.

Some guardrails are already built in. Every rule in the assessment has to cite a published source or be marked as a known gap. And evidence that only shows my design agrees with itself never counts as validation. Only measured runs do. Two more fixes are in the plan:

- **Someone else replicates the foundation.** If it only works for me, it doesn't work.
- **Two people score the oversight rubric**, and I report how often they agree.

If you run AVD and want to try breaking my results, I'd love the help. [Get in touch](https://prignano.ai/contact?topic=project).

## What's still open

- **The targets.** Every hypothesis still needs a confirmed target before its status means anything.
- **The first replicated runs.** The foundation has to pass more than once before I call anything a result.
- **The literature review.** A systematic pass through the academic sources, not just the ones I already know.
- **Outside eyes.** An independent replication and a second scorer on the rubric.

The research itself will live on the [avd-ops blog](https://avd-ops.dev/blog/index.html), next to the code it's about: literature reviews, method notes, results, and replications. That blog also carries automated engineering updates, but I'm aiming for a long-form research note there every two weeks, and I'll point to each one from here.
