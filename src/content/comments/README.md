# Published comments

Comments are never published automatically. Each one is emailed to Nick with Approve, Reply publicly and Reject links. Approving from the email keeps the comment on prignano.ai's Worker, and each post page loads those in the browser, so nothing lands in this folder.

This folder is the fallback: one JSON file per post, named after the post, so `stay-human.json` holds comments built into `/posts/stay-human/`. The email ends with the entry to paste into this file. Add `"reply"` to answer publicly.

```json
{
  "comments": [
    {
      "name": "Ada Lovelace",
      "date": "2026-12-09",
      "comment": "The comment text.\n\nBlank lines start new paragraphs.",
      "reply": "Optional answer from Nick."
    }
  ]
}
```

Never put a commenter's email address here: the repo is public.
