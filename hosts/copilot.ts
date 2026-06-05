import type { HostConfig } from '../scripts/host-config';

const copilot: HostConfig = {
  name: 'copilot',
  displayName: 'GitHub Copilot CLI',
  cliCommand: 'copilot',
  cliAliases: [],

  globalRoot: '.copilot/skills',
  localSkillRoot: '.github/skills',
  hostSubdir: '.copilot',
  usesEnvVars: true,

  frontmatter: {
    mode: 'allowlist',
    keepFields: ['name', 'description'],
    descriptionLimit: null,
  },

  generation: {
    generateMetadata: false,
    includeSkills: [
      'careful',
      'freeze',
      'guard',
      'office-hours',
      'plan-eng-review',
      'review',
      'cso',
    ],
    skipSkills: ['codex'],
  },

  pathRewrites: [
    { from: '.claude/skills/review', to: '.copilot/skills/gstack-review' },
    { from: '~/.claude/skills/review', to: '~/.copilot/skills/gstack-review' },
    { from: '~/.claude/skills/gstack', to: '~/.copilot/skills' },
    { from: '.claude/skills/gstack', to: '.github/skills' },
    { from: '.claude/skills', to: '.github/skills' },
  ],

  suppressedResolvers: [
    'PREAMBLE',
    'BROWSE_SETUP',
    'SLUG_EVAL',
    'SLUG_SETUP',
    'LEARNINGS_SEARCH',
    'LEARNINGS_LOG',
    'DESIGN_OUTSIDE_VOICES',
    'DESIGN_MOCKUP',
    'DESIGN_SKETCH',
    'ADVERSARIAL_STEP',
    'CODEX_SECOND_OPINION',
    'CODEX_PLAN_REVIEW',
    'REVIEW_DASHBOARD',
    'PLAN_FILE_REVIEW_REPORT',
    'PLAN_COMPLETION_AUDIT_REVIEW',
    'REVIEW_ARMY',
    'CROSS_REVIEW_DEDUP',
    'GBRAIN_CONTEXT_LOAD',
    'GBRAIN_SAVE_RESULTS',
  ],

  runtimeRoot: {
    globalSymlinks: [],
    globalFiles: {
      'gstack-review': ['checklist.md', 'greptile-triage.md', 'TODOS-format.md'],
    },
  },

  install: {
    prefixable: false,
    linkingStrategy: 'symlink-generated',
  },

  adapter: 'scripts/host-adapters/copilot-adapter.ts',
  coAuthorTrailer: 'Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>',
  learningsMode: 'basic',
};

export default copilot;
