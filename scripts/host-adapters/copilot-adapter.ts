/**
 * GitHub Copilot CLI host adapter.
 *
 * Copilot v1 support is intentionally portable: generated skill folders contain
 * SKILL.md plus small companion markdown files only. No shared gstack runtime,
 * browse daemon, hook scripts, or telemetry binaries are installed.
 */

import type { HostConfig } from '../host-config';

export function transform(content: string, _config: HostConfig): string {
  let result = content;

  result = result.replace(
    /^> \*\*Safety Advisory:\*\*.*\n\n/m,
    [
      '> **Copilot v1 portability note:** This skill is advisory in GitHub Copilot CLI.',
      '> gstack hook scripts are not installed for Copilot v1, so enforce these checks',
      '> by pausing, explaining the risk, and asking before unsafe commands or edits.',
      '',
      '',
    ].join('\n')
  );

  result = result.replace(
    'Safety mode is now **active**. Every bash command will be checked for destructive\npatterns before running. If a destructive command is detected, you\'ll be warned\nand can choose to proceed or cancel.',
    'Safety mode is now **active** as an advisory workflow. Before running a destructive command, pause, explain the risk, and ask the user whether to proceed.'
  );

  result = result.replace(
    'Lock file edits to a specific directory. Any Edit or Write operation targeting\na file outside the allowed path will be **blocked** (not just warned).',
    'Lock file edits to a specific directory. Treat edits outside the allowed path as disallowed unless the user explicitly changes or removes the boundary.'
  );

  result = result.replace(
    'Activates both destructive command warnings and directory-scoped edit restrictions.\nThis is the combination of `/careful` + `/freeze` in a single command.',
    'Activates both destructive command warnings and directory-scoped edit restrictions as an advisory Copilot workflow. This is the combination of `/careful` + `/freeze` in a single command.'
  );

  result = result.replaceAll('Use AskUserQuestion', 'Ask the user directly');
  result = result.replaceAll('Use ask the user directly', 'Ask the user directly');
  result = result.replaceAll('use AskUserQuestion', 'ask the user directly');
  result = result.replaceAll('AskUserQuestion', 'a direct question in chat');

  result = result.replaceAll(
    'eval "$(~/.copilot/skills/bin/gstack-paths)"',
    'STATE_DIR="${GSTACK_HOME:-$HOME/.gstack}"'
  );
  result = result.replaceAll(
    'eval "$(~/.copilot/skills/gstack/bin/gstack-paths)"',
    'STATE_DIR="${GSTACK_HOME:-$HOME/.gstack}"'
  );
  result = result.replaceAll(
    'eval "$(.github/skills/bin/gstack-paths)"',
    'STATE_DIR="${GSTACK_HOME:-$HOME/.gstack}"'
  );

  result = result.replace(/~\/\.copilot\/skills\/(?:gstack\/)?bin\/gstack-[\w-]+[^\n]*/g, '# Copilot v1: gstack runtime command deferred.');
  result = result.replace(/\.github\/skills\/bin\/gstack-[\w-]+[^\n]*/g, '# Copilot v1: gstack runtime command deferred.');
  result = result.replace(/bun run bin\/gstack-[\w-]+[^\n]*/g, '# Copilot v1: gstack runtime command deferred.');
  result = result.replace(
    /```bash\n(?:(?!```).)*# Copilot v1: gstack runtime command deferred\.(?:(?!```).)*```/gs,
    [
      '```text',
      'Copilot v1: skip this gstack runtime step. Use the surrounding workflow',
      'instructions and local repository evidence instead.',
      '```',
    ].join('\n')
  );
  result = result.replace(/^STATE_DIR="\$GSTACK_STATE_ROOT"\n/gm, '');

  result = result.replaceAll(
    'Read the `/office-hours` skill file at `$GSTACK_ROOT/office-hours/SKILL.md` using the Read tool.',
    'Review the `gstack-office-hours` skill if it is installed and relevant.'
  );
  result = result.replaceAll(
    'Follow the format in `.github/skills/gstack-review/TODOS-format.md`.',
    'Follow the TODO format in `.copilot/skills/gstack-review/TODOS-format.md` when installed; otherwise use concise one-action-per-item TODOs.'
  );

  result = result.replaceAll('`.github/skills/gstack-review/checklist.md`', '`.copilot/skills/gstack-review/checklist.md`');
  result = result.replaceAll('`.github/skills/gstack-review/greptile-triage.md`', '`.copilot/skills/gstack-review/greptile-triage.md`');
  result = result.replaceAll('`.github/skills/gstack-review/TODOS-format.md`', '`.copilot/skills/gstack-review/TODOS-format.md`');

  result = result.replaceAll('`$B ', '`browser-backed gstack command ');

  return result;
}
