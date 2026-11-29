# Resource files

Hand-maintained study resources. `tools/generate.mjs` reads these and renders
them into the exam pages. One file per certification:
`resources/<vendor>/<slug>.yaml`, plus one optional `resources/<vendor>/_vendor.yaml`
for resources that apply to every exam of that vendor.

```yaml
slug: azure-administrator-associate      # must match the bank slug (not in _vendor.yaml)
checkedAt: 2026-11-30                     # the day every link below was opened
resources:
  - title: Practice Assessment for Exam AZ-104   # the page's own title, not a slogan
    url: https://learn.microsoft.com/...
    kind: official-practice
    by: Microsoft Learn                    # who publishes it
    cost: free                             # free | freemium | paid
    note: 50 questions with explanations and links to the docs.   # one factual sentence, at most 25 words
```

`kind` is one of: `official-practice`, `official-learning`, `official-info`,
`video`, `notes`, `practice-exams`, `book`, `community`, `list`.

Rules for an entry:
- The link opens the thing itself, not a landing or sales page.
- No brain dumps: no site that publishes recalled questions from the real exam.
- `note` states facts a reader can check (length, format, date, what it covers). No praise.
- BytePatterns' own practice exam is added by the generator and labelled as ours. Do not add it here.
