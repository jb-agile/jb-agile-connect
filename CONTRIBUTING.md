# Contributing

## Work items

Work items live in this repository's GitHub Issues (rule K1). Link the issue from the pull request. A change small enough for one session may use its pull request as the work item (rule K2).

## Git policy

This repository follows the latest accepted version of the [agent Git guidelines](https://github.com/jawadbokhari/agent-git-guidelines/blob/main/agent-git-guidelines.md), for people and AI agents alike. Section 0 is the one-page summary; the [playbook](https://github.com/jawadbokhari/agent-git-guidelines/blob/main/agent-git-playbook.md) has the templates and commands.

Exceptions last checked against: v3.5. Before the first Git write in a session, compare this with the version in the [guidelines README](https://github.com/jawadbokhari/agent-git-guidelines#readme). If the README is newer, follow the newer rules, read section 22 (Changes), and update the exceptions and this version in your next pull request. If an exception no longer fits, ask the repository owner.

Exceptions for this repository, with the reason the guideline requires:

| Rule | Exception | Reason |
|---|---|---|
| A1, L3 (independent review) | O1 applies: the owner may approve their own agent's PR after reading the diff separately | Solo repository |
| E2 (required checks) | The host requires a PR and blocks force-pushes, but requires no checks | No CI yet. Run `npm run build` before opening a PR |
| L2 (code owners) | No code-owners file | One owner |

Pull requests are merged with **Squash and merge**. Put the `Assisted-by:` line at the end of the PR description, and check that the squash message still ends with it before you confirm.
