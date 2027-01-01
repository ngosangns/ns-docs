---
name: note-and-push
description: Note the given content into this vault, then commit and push it. Whenever this skill is invoked (for example `/note-and-push <content>`), read the request as "note nội dung vào và commit push" — write the content as a note that follows the vault's note conventions, add it to its folder index and log.md, commit, and push. Also use when the user asks to note, save or record something in ns-docs and commit or push it.
---

# Note and push

Using this skill means "note nội dung vào và commit push": write the content the user gave as a note in this vault, then commit and push it. Do every step below without asking again; ask only when no content was given.

## 1. Write the note

**Place.** Put the note in the existing folder whose notes cover the same kind of thing (for example `Technology/AI/Tools/Agents/` for an agent tool). Use `inbox/` when nothing fits. If a note on the same subject already exists, update that note instead of adding a second one.

**Filename.** English Title Case with spaces: `Cloudflare Computer.md`.

**Frontmatter**, in this key order:

```yaml
---
area: technology # top-level folder, lowercase
domain: ai # the subject, not the category
type: note # note | tool | guide | resource | tutorial | cheatsheet | ...
title: Cloudflare Computer
description: One real sentence that sums up the note; it becomes the index text
timestamp: "YYYY-MM-DDT00:00:00.000Z" # today
tags:
  - technology
  - ai
resource: https://example.com # only when the note is about one link
---
```

Quote `description` when it contains `: `, or the frontmatter will not parse.

**Body.** `# Title` matching `title`, then `##` sections. Keep every fact the user gave and invent none. When the content is a link, read it, say what was checked and on which date, and say what was not verified. Write in the language the content came in. Link other notes in bundle-relative form: `[Title](/Folder/Note Title)`.

## 2. Index and log

- Add the note to its folder's `index.md` under `# Concepts`, in alphabetical order, in the generated form: `- [Title](Folder/Sub%20Folder/Note%20Title.md) - description`.
- Add one line at the top of `log.md`, under today's `## YYYY-MM-DD` heading (create it if missing): `**Creation** <note path> + index: <what was noted and what was checked>.` Use `**Update**` when an existing note changed.

## 3. Check, commit, push

```bash
npm install   # only when node_modules is missing
npx prettier --write "<note>" "<folder>/index.md"   # not log.md: keep its existing layout
npm run frontmatter:validate   # no error may name the new note
```

Stage only the files you wrote. Commit and push on the branch `AGENTS.md` names (by default straight on `main`, pushed to `origin/main`), with the message `docs: add note on <Title>` (`docs: update note on <Title>` for an update). If the push is rejected because `main` moved, run `git pull --rebase origin main` and push again. Report the note's path and the commit.
