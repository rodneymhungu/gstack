# GitHub Copilot CLI Support

gstack supports GitHub Copilot CLI as a minimal portable host in Phase B v1.
This is not full Claude Code parity: Copilot v1 installs standalone skill
folders, not the shared gstack runtime, browser daemon, hook scripts, or
sidebar-agent features.

## Install

From the gstack repo:

```bash
./setup --host copilot
```

This generates Copilot-format skills under `.copilot/skills/` in the checkout
and copies the supported skill folders to:

```text
~/.copilot/skills/<skill-name>/SKILL.md
```

Copilot also supports project skill locations:

```text
.github/skills/<skill-name>/SKILL.md
.agents/skills/<skill-name>/SKILL.md
.claude/skills/<skill-name>/SKILL.md
```

For team use, copy the generated folders from `.copilot/skills/` into
`.github/skills/` or `.agents/skills/` and commit them.

## Verify Discovery

In an active Copilot CLI session:

```text
/skills reload
/skills info careful
/skills info review
```

You can also ask Copilot what skills are available, or invoke a specific skill
with a slash command such as `/review`.

## Supported In V1

- `careful`
- `freeze`
- `guard`
- `office-hours`
- `plan-eng-review`
- `review`
- `cso`

The generated folders are named with the normal gstack prefix, for example
`~/.copilot/skills/gstack-review/SKILL.md`, while the frontmatter name remains
the invocation name, such as `review`. Each skill is one folder with one
`SKILL.md` in one location. Copilot CLI may offer the skill under both the
folder name (`/gstack-review`) and the frontmatter name (`/review`). Both point
at the same single skill. This is an alias in the slash menu, not a second copy
on disk.

## Discovery Inside A gstack Checkout

Copilot CLI reads project skill locations in addition to the global install. When
you run Copilot from inside a gstack checkout, it also discovers skills under
`.github/skills/`, `.agents/skills/` and `.claude/skills/` if those folders exist.
A gstack checkout generates Claude and Codex format skills into `.agents/skills/`,
so deferred skills such as `qa`, `qa-only`, `pair-agent` and `open-gstack-browser`
can appear in the Copilot slash menu while you are working inside the repo.

This is project discovery, not the Copilot v1 install. Those deferred skills are
never copied into `~/.copilot/skills`. Invoking them through Copilot is unsupported
in v1: they assume the gstack browser daemon and runtime binaries, which the v1
install does not provide, so they will not work end to end.

The exclusion guarantee in this contribution is scoped to the install target. The
test in `test/copilot-host.test.ts` checks that the Copilot generation step (the
source that `./setup --host copilot` copies into `~/.copilot/skills`) produces only
the seven portable skills and none of the deferred ones. It does not, and cannot,
control what Copilot discovers from a repo's own project skill folders.

## Deferred

Browser-backed and runtime-backed skills are intentionally deferred:

- `browse`
- `qa`
- `qa-only`
- `pair-agent`
- `open-gstack-browser`
- sidebar-agent features

These require the gstack browser daemon, runtime binaries, authentication and
token handling, or browser-side state. Phase B v1 keeps Copilot support small
and portable before adding those moving parts.
