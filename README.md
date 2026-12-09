# blog.prignano.ai

Source for [blog.prignano.ai](https://blog.prignano.ai): adventures in vibe
coding and overcoming self-imposed boundaries.

It's a static [Astro](https://astro.build) site. Cloudflare builds it and
deploys it whenever something is merged to `main`.

## Add a post

1. Create a branch.
2. Add a Markdown file to `src/content/posts/`. The file name becomes the URL,
   so `src/content/posts/fslogix-sizing.md` is published at
   `https://blog.prignano.ai/posts/fslogix-sizing/`. Use lowercase words
   joined by hyphens.
3. Start the file with this front matter:

   ```markdown
   ---
   title: "Sizing FSLogix profile containers"
   description: "One or two sentences. Shown on the home page, in search results and in LinkedIn previews."
   date: 2026-10-20
   tags: [avd, fslogix]
   ---

   The post starts here.
   ```

   | Field         | Required | Notes                                                                      |
   | ------------- | -------- | -------------------------------------------------------------------------- |
   | `title`       | yes      |                                                                            |
   | `description` | yes      | Up to 200 characters.                                                      |
   | `date`        | yes      | `YYYY-MM-DD`. Posts are listed newest first.                               |
   | `updated`     | no       | `YYYY-MM-DD`, shown as "Updated" on the post.                              |
   | `tags`        | no       | Lowercase, hyphens for spaces: `azure-virtual-desktop`, not `Azure VD`.    |
   | `draft`       | no       | `true` keeps the post off the live site; it still shows in `npm run dev`.  |
   | `image`       | no       | The post's banner image, relative to the post: `./fslogix-sizing/banner.png`. It replaces the line art at the top of the post and on the home page card, and is cropped to 1200x630 for the social card. Without it, the post gets line art and a generated card. Don't also put it in the post body. |

4. Add the banner image. Generate it with ElevenLabs (16:9) in the same step
   as writing the post, not after it's published, save it as
   `src/content/posts/<file-name>/banner.png` with its metadata stripped, and
   set `image:` to it. The image is the banner; leave it out of the post body.
5. Open a pull request. The **Build** check fails if the front matter is
   missing or malformed, so a broken post can't reach the live site. Cloudflare
   also posts a preview link for the branch, if preview builds are on (see
   below).
6. Merge. The post is live a minute or two later.

### Writing tips

- Fence code with its language for highlighting: ` ```hcl `, ` ```powershell `,
  ` ```bash `, ` ```json `, ` ```yaml `. Every code block gets a Copy button.
- Put images next to the post, e.g. `src/content/posts/fslogix-sizing/diagram.png`,
  and reference them relatively: `![Diagram](./fslogix-sizing/diagram.png)`.
- Without an `image`, the LinkedIn preview image is generated from the title, date and tags. Check
  it at `/og/posts/<file-name>.png` in a preview build.
- First tag sets the color of the post's line art. Colors for common tags are
  in `TAG_HUES` in `src/site.ts`.

### Before you publish

This repo is public. Don't commit secrets, tenant or subscription IDs, or the
names of employers or customers. Use placeholders such as
`00000000-0000-0000-0000-000000000000` and `contoso`.

The Leak check workflow enforces this on every pull request. It runs
[gitleaks](https://github.com/gitleaks/gitleaks) for secrets, then
`scripts/leak-check.mjs`, which fails on:

- any GUID other than the all-zero placeholder,
- any email address outside prignano.ai and the example domains,
- any image that still has EXIF or XMP metadata, which can hold the GPS
  location, camera and author (strip it with `exiftool -all= <file>`), and
- any term in the `LEAK_DENYLIST` repository secret: employer, partner and
  customer names, plus private details such as your street address, phone
  number, birthdate and family members' names. Put terms on separate lines
  (commas also separate terms). Matching is whole words in any case, and in a
  number such as a phone number or date any separators match.

It reads posts, front matter, image metadata and the pull request's commits,
but not text drawn inside an image. To run it locally:

```sh
LEAK_DENYLIST="name one, name two" npm run leak-check
```

The Post review workflow then has Claude read the posts and images a pull
request adds or changes, and fail the check on employer leaks and
oversharing: internal tools or processes, customer or partner details,
confidential or unreleased work, opinions about the employer, anything that
reads as speaking for it, IDs, hostnames or other people's details in text
or screenshots, and personal privacy risks such as where you live, family
members, your routine or travel, and answers to security questions. That
includes what a photo shows, which the leak check can't read. It needs the
`ANTHROPIC_API_KEY` repository secret, and reads the optional
`POST_REVIEW_CONTEXT` secret for private background, such as who the
employer is, family names, and topics to stay away from. Because this repo is
public, the check shows only the file, line and category. To read Claude's
notes, run it locally against your branch:

```sh
ANTHROPIC_API_KEY=... POST_REVIEW_CONTEXT="..." npm run post-review
```

## Comments

Each post ends with a comment form. It posts to prignano.ai's Worker (`commentEndpoint` in `src/site.ts`), which screens the comment for spam the same way as the prignano.ai contact form and emails it to Nick. Nothing is published automatically. The email has Approve, Reply publicly and Reject links; approving keeps the comment on the Worker, and each post page fetches its approved comments from `commentEndpoint?post=<post>` in the browser, so no rebuild is needed. As a fallback, the entry at the end of the email can go in `src/content/comments/<post>.json` (format in `src/content/comments/README.md`), optionally with a `"reply"`; those are built into the page. Commenters' email addresses never go in this repo. Clearing `turnstileSiteKey` in `src/site.ts` hides the form.

## Run it locally

Needs Node 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321, drafts included
npm run build    # what CI and Cloudflare run: checks front matter and types, then builds to dist/
npm run preview  # serves dist/
```

## Where things are

| Path                         | What                                                        |
| ---------------------------- | ----------------------------------------------------------- |
| `src/content/posts/`         | Posts                                                       |
| `src/content.config.ts`      | Front matter rules                                          |
| `src/site.ts`                | Site title, description, links, posts per page, tag colors |
| `src/pages/about.astro`      | About page                                                  |
| `src/scripts/line-art.ts`    | The animated line art (same family as prignano.ai)          |
| `src/lib/og.ts`              | LinkedIn / Open Graph preview images                        |
| `src/styles/global.css`      | The blog's layout styles                                    |
| `prignano-theme` (npm)       | Colors, dark mode and header shared with prignano.ai        |

To pick up a new version of the shared theme, run
`npm install https://codeload.github.com/nickprignano/prignano-theme/tar.gz/refs/tags/<tag>`
in a pull request.

RSS is at `/rss.xml`, the sitemap at `/sitemap-index.xml`.

## Hosting setup (one time)

The site runs on Cloudflare as a Worker that serves static files, in the same
account as prignano.ai.

### 1. Connect the repo

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a
   repository** → pick `nickprignano/blog-prignano-ai`.
2. Project name `blog-prignano-ai`, production branch `main`, deploy command
   `npx wrangler deploy`. Leave the build command empty: `wrangler.jsonc`
   runs `npm run build` as part of every deploy.
3. Preview links on pull requests: in the Worker's **Settings → Build**,
   **Builds for non-production branches** is on by default. Keep its default
   command, `npx wrangler preview`; the `previews` block in `wrangler.jsonc`
   is what it needs.

### 2. DNS and HTTPS for blog.prignano.ai

prignano.ai's DNS is on Cloudflare (Cloudflare is the registrar), so there are
no records to type in by hand. `wrangler.jsonc` lists `blog.prignano.ai` as a
custom domain, and the first deploy from `main`:

- creates a proxied DNS record for `blog` in the prignano.ai zone (it appears in
  **DNS → Records** with type **Worker**), and
- issues an HTTPS certificate for it.

To check, or to add it by hand if the deploy didn't: Worker → **Settings →
Domains & Routes → Add → Custom domain** → `blog.prignano.ai`. If an older
`blog` CNAME or A record exists in the zone, delete it first; Cloudflare won't
attach the domain over it.

Then in the prignano.ai zone: **SSL/TLS → Edge Certificates → Always Use
HTTPS** on.

### 3. Analytics (optional, cookieless)

Cloudflare Web Analytics, no cookies and no personal data:

1. **Analytics & Logs → Web Analytics → Add a site** → `blog.prignano.ai`,
   and choose automatic setup.
2. If automatic setup isn't offered, choose manual setup, copy the token, and
   add it in the Worker's **Settings → Build → Variables and secrets** as
   `CF_BEACON_TOKEN`. The next build adds the beacon. The token stays in
   Cloudflare, not in this repo.

### 4. Protect main

GitHub → repo **Settings → Rules → Rulesets → New branch ruleset**, target the
default branch, and turn on **Require a pull request before merging** and
**Require status checks to pass** with the `build` check. If you're the only
contributor, leave required approvals at 0: GitHub doesn't let you approve
your own pull requests.

## License

Code, including code samples in posts, is [MIT](LICENSE). Post content is
[CC BY 4.0](LICENSE-CONTENT.md).
