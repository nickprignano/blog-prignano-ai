# Instructions for AI assistants

This is `blog-prignano-ai`, the Astro static site for `blog.prignano.ai` deployed via Cloudflare Workers Assets.

- Never put API keys, account or tenant IDs, domains, IPs, emails, secrets, or employer, customer
  or private-project names in the repo, commits, issues or PR text.
- Never ask for, show or store a secret in chat. The owner runs the step that handles it.
- Propose changes as pull requests. Never change a real account, deployment or spend setting
  without the owner's explicit yes.

## How to make a change

Four rules after the community "Karpathy guidelines" (MIT), reworded for agents that work unattended.

- Say what you assumed. When the ask leaves a detail open, pick the reasonable default, say which,
  and keep going. Stop to ask only when the choice changes the goal, something the owner will
  notice, or a step no one can undo; if no one is there to answer, do the reversible part and leave
  the question in the PR body. If a simpler way exists than the one asked for, say so.
- Write the least code that does the job: no features, options or abstractions nobody asked for,
  and no handling for cases that can't happen.
- Touch only what the task needs and match the style around it. Every changed line should trace
  back to the ask. Mention unrelated dead code instead of deleting it; remove only what your own
  change left unused.
- Before you start, name the check that proves the task is done (a failing test, the "Checks to
  run" below, an expected output), and don't call it done until it passes in front of you.

## Publishing a post

Follow "Add a post" in the README. Every new post gets a banner image from ElevenLabs (or another
image generator), generated in the same turn as the post's pull request, not after it's published.
There's no line-art fallback: the build fails without `image:`. The image is the banner: set
`image:` in the front matter and don't repeat it in the post body. The owner may need to download
the generated file and attach it, if it can't be fetched from where you run.

## Checks to run

```bash
npm run build
npm run leak-check
```
