# Contributing

## Suggesting a study resource

- One resource per pull request.
- Add it to `resources/<vendor>/<slug>.yaml` for one certification, or to `resources/<vendor>/_vendor.yaml` if it covers every exam of that vendor. Create the file if it does not exist.
- Use the format in [resources/SCHEMA.md](resources/SCHEMA.md): `title`, `url`, `kind`, `by`, `cost` and `note`. Set the file's `checkedAt` to the day you opened the link.
- Run `node tools/generate.mjs <bank-certs-folder>`; it stops and names the file and field if an entry does not match the schema.

A resource is accepted when:

- The link opens the resource itself, not a landing or sales page.
- It is not a brain dump: no site that publishes recalled questions from the real exam.
- The note is one factual sentence of at most 25 words that a reader can check (length, format, date, what it covers). No praise.
- It is maintained, or it covers material that does not go out of date.
- Any affiliation with the resource or its publisher is stated in the pull request.

Links are checked with `node tools/check-links.mjs` before a pull request is merged.

## Exam facts

Exam facts, domains and the suggested order come from the BytePatterns question bank and are regenerated from it; edits to `exams/`, `exams.json`, `README.md` or `ROADMAP.md` are overwritten. To correct a fact, open an issue with the certification and a link to the official page that shows the current fact.
