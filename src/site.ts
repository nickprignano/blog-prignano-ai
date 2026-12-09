// Site-wide settings. Edit these rather than the layouts.
export const SITE = {
  url: "https://blog.prignano.ai",
  title: "Nick Prignano",
  description:
    "Adventures in vibe coding and overcoming self-imposed boundaries.",
  author: "Nick Prignano",
  // Shown in the header, as on prignano.ai.
  bio: "Wow everything is computer",
  avatar: "https://github.com/nickprignano.png?size=112",
  repo: "https://github.com/nickprignano/blog-prignano-ai",
  // Posts per page on the home and tag pages. Further pages load as you scroll.
  pageSize: 10,
  // The comment form under each post posts here (prignano.ai's Worker), which
  // screens each comment and emails it to Nick. Nothing is published until he
  // approves it; GET <endpoint>?post=<post> lists the approved ones.
  commentEndpoint: "https://prignano.ai/api/comment",
  // Cloudflare Turnstile site key, shared with the prignano.ai contact form.
  // Public. Empty hides the comment form.
  turnstileSiteKey: "0x4AAAAAAFb1XVIpzEYjE7C9",
  links: [
    { label: "GitHub", href: "https://github.com/nickprignano" },
    { label: "Website", href: "https://prignano.ai" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nickprignano" },
  ],
};

// Color of a tag page's line art. Tags not listed here get a color picked
// from the tag. Posts pick their own colors (see artFor in src/lib/posts.ts).
export const TAG_HUES: Record<string, number> = {
  "vibe-coding": 285,
  boundaries: 25,
  ai: 175,
  nerdio: 160,
  avd: 205,
  azure: 210,
  terraform: 265,
  packer: 195,
  powershell: 225,
};
