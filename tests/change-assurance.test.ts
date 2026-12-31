import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('change assurance routes resolve to the skill and both guides', () => {
  const dir = '.agents/skills/change-assurance'
  for (const route of ['README.md', 'AGENTS.md']) {
    expect(readFileSync(route, 'utf8')).toContain(dir + '/SKILL.md')
  }
  const skill = readFileSync(dir + '/SKILL.md', 'utf8')
  for (const guide of ['checks.md', 'investigation.md']) {
    expect(skill).toContain('(' + guide + ')')
    expect(readFileSync(dir + '/' + guide, 'utf8').trim()).toBeTruthy()
  }
})

test('the three formal methods counterexamples still reproduce', () => {
  const examples = 'docs/formal-methods/counterexamples.mjs'
  expect(readFileSync('README.md', 'utf8')).toContain(examples)
  const report = execFileSync(process.execPath, ['--test', '--test-reporter=tap', examples], { encoding: 'utf8' })
  expect(report).toMatch(/^# pass 3$/m)
})
