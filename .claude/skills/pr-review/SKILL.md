---
name: pr-review
description: Review a pull request (or the current branch) with the bug-hunter, performance-reviewer and security-reviewer agents, then merge their findings into one review.
argument-hint: "[pr-number]"
disable-model-invocation: true
---

1. Pick the diff command:
   - `$ARGUMENTS` is a PR number → `gh pr diff $ARGUMENTS`
   - no argument → `git diff main...HEAD`
2. Launch the `bug-hunter`, `performance-reviewer` and `security-reviewer` agents in parallel, in one message. Tell each: "Run `<diff command>` to get the diff, then do a quick review." Don't paste the diff; each agent runs the command itself.
3. Check each finding against the code. Drop any that are wrong, and merge duplicates (same file, line and problem) into one line tagged with every reviewer that found it.
4. Reply with only this, filled in:

   ```
   ## <🔴 Request changes | 🟡 Approve with nits | 🟢 Approve> · <PR #n: title | current branch>

   <One sentence: what blocks the merge, or why it's fine to merge.>

   | Reviewer    | Status | Summary      |
   | ----------- | ------ | ------------ |
   | Bugs        | 🟢     | <one phrase> |
   | Performance | 🟢     | <one phrase> |
   | Security    | 🟢     | <one phrase> |

   ### Findings
   1. 🔴 `file:line` — problem → fix _(bugs, security)_
   ```

   - Verdict: any high → 🔴 Request changes; any medium or low → 🟡 Approve with nits; none → 🟢 Approve.
   - A reviewer's status is the color of its worst surviving finding.
   - Number findings most severe first (🔴 high, 🟡 medium, ⚪ low). With none, replace the section with "No findings."
   - After the template, at most one line per dropped finding: `Dropped: file:line — why`.
