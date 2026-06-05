import { beforeAll, describe, expect, test } from 'bun:test';
import * as fs from 'fs';
import * as path from 'path';

const ROOT = path.resolve(import.meta.dir, '..');
const COPILOT_SKILLS_DIR = path.join(ROOT, '.copilot', 'skills');

const SUPPORTED_SKILLS = [
  'gstack-careful',
  'gstack-freeze',
  'gstack-guard',
  'gstack-office-hours',
  'gstack-plan-eng-review',
  'gstack-review',
  'gstack-cso',
];

const DEFERRED_RUNTIME_SKILLS = [
  'gstack-browse',
  'gstack-qa',
  'gstack-qa-only',
  'gstack-pair-agent',
  'gstack-open-gstack-browser',
];

function readSkill(skill: string): string {
  return fs.readFileSync(path.join(COPILOT_SKILLS_DIR, skill, 'SKILL.md'), 'utf-8');
}

function frontmatter(content: string): { name: string; description: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  expect(match).toBeTruthy();
  const fm = match![1];
  const name = fm.match(/^name:\s*(.+)$/m)?.[1]?.trim() || '';
  const descriptionMatch = fm.match(/^description:\s*\|\n([\s\S]*)$/m);
  const description = descriptionMatch
    ? descriptionMatch[1].split('\n').map(line => line.replace(/^  /, '')).join('\n').trim()
    : fm.match(/^description:\s*(.+)$/m)?.[1]?.trim() || '';
  return { name, description };
}

beforeAll(() => {
  const result = Bun.spawnSync(['bun', 'run', 'scripts/gen-skill-docs.ts', '--host', 'copilot'], {
    cwd: ROOT,
    stdout: 'pipe',
    stderr: 'pipe',
  });
  expect(result.exitCode, result.stderr.toString()).toBe(0);
});

describe('Copilot host generation', () => {
  test('generates only the Copilot v1 portable skill set', () => {
    const generated = fs.readdirSync(COPILOT_SKILLS_DIR)
      .filter(entry => fs.existsSync(path.join(COPILOT_SKILLS_DIR, entry, 'SKILL.md')))
      .sort();

    expect(generated).toEqual([...SUPPORTED_SKILLS].sort());
  });

  test('generated skills use Copilot skill layout and valid frontmatter', () => {
    for (const skill of SUPPORTED_SKILLS) {
      const skillPath = path.join(COPILOT_SKILLS_DIR, skill, 'SKILL.md');
      expect(fs.existsSync(skillPath)).toBe(true);

      const { name, description } = frontmatter(readSkill(skill));
      expect(name).toMatch(/^[a-z][a-z0-9-]{0,63}$/);
      expect(description.length).toBeGreaterThan(0);
      expect(description.length).toBeLessThanOrEqual(1024);
    }
  });

  test('deferred browser and runtime skills are not generated for Copilot v1', () => {
    for (const skill of DEFERRED_RUNTIME_SKILLS) {
      expect(fs.existsSync(path.join(COPILOT_SKILLS_DIR, skill, 'SKILL.md'))).toBe(false);
    }
  });

  test('portable skills do not depend on the shared gstack runtime root', () => {
    for (const skill of SUPPORTED_SKILLS) {
      const content = readSkill(skill);
      expect(content).not.toContain('~/.copilot/skills/gstack/bin');
      expect(content).not.toContain('$GSTACK_BIN');
      expect(content).not.toContain('browse/dist');
      expect(content).not.toContain('browser-backed gstack command');
    }
  });

  test('review companion markdown files are bundled with gstack-review', () => {
    for (const file of ['checklist.md', 'greptile-triage.md', 'TODOS-format.md']) {
      expect(fs.existsSync(path.join(COPILOT_SKILLS_DIR, 'gstack-review', file))).toBe(true);
    }
  });
});
