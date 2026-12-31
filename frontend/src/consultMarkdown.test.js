import { describe, expect, it } from 'vitest'
import { consultToMarkdown } from './consultMarkdown.js'

const labels = { you: 'You', consultant: 'Consultant', formatDateTime: (iso) => `at ${iso}` }

describe('consultToMarkdown', () => {
  it('writes the title, then each message under its sender and time', () => {
    const md = consultToMarkdown(
      'Next steps',
      [
        { role: 'user', content: 'Should I learn Rust?', created_at: 't1' },
        { role: 'assistant', content: 'It depends on your goals.\n\nWhat are they?', created_at: 't2' },
      ],
      labels,
    )
    expect(md).toBe(
      '# Next steps\n\n' +
        '## You — at t1\n\nShould I learn Rust?\n\n' +
        '## Consultant — at t2\n\nIt depends on your goals.\n\nWhat are they?\n',
    )
  })

  it('keeps a multi-line title on one heading line', () => {
    expect(consultToMarkdown('first line\nsecond', [], labels)).toBe('# first line second\n')
  })
})
