import { flushPromises, mount } from '@vue/test-utils'
import ElementPlus from 'element-plus'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { api } from './api'
import { i18n } from './i18n'
import Skills from './views/Skills.vue'

vi.mock('vue-router', () => ({ useRoute: () => ({ query: {} }) }))

const rows = [
  { id: 'b', name: 'Beta', category: 'Zeta', proficiency: 2, experience_years: 0, evidence_count: 10, first_observed_at: '2026-03-01T00:00:00Z', last_observed_at: '2026-04-01T00:00:00Z' },
  { id: 'c', name: 'Gamma', category: 'Alpha', proficiency: null, experience_years: null, evidence_count: 0, first_observed_at: '2026-01-01T00:00:00Z', last_observed_at: '2026-03-01T00:00:00Z' },
  { id: 'a', name: 'Alpha', category: 'Beta', proficiency: 5, experience_years: 1.5, evidence_count: 2, first_observed_at: '2026-02-01T00:00:00Z', last_observed_at: '2026-05-01T00:00:00Z' },
]

describe('skill table sorting', () => {
  let wrapper

  beforeEach(() => {
    i18n.global.locale.value = 'en'
    vi.spyOn(api, 'getSkills').mockResolvedValue(rows)
  })

  afterEach(() => {
    wrapper?.unmount()
    vi.restoreAllMocks()
  })

  async function open() {
    wrapper = mount(Skills, { global: { plugins: [ElementPlus, i18n] } })
    await flushPromises()
  }

  function names() {
    return wrapper.findAll('tbody tr').map((row) => row.get('td:first-child .cell').text())
  }

  it.each([
    ['Skill', ['Alpha', 'Beta', 'Gamma']],
    ['Category', ['Gamma', 'Alpha', 'Beta']],
    ['Proficiency', ['Gamma', 'Beta', 'Alpha']],
    ['Experience', ['Gamma', 'Beta', 'Alpha']],
    ['Activity', ['Gamma', 'Alpha', 'Beta']],
    ['First seen', ['Gamma', 'Alpha', 'Beta']],
    ['Last seen', ['Gamma', 'Beta', 'Alpha']],
  ])('sorts %s in both directions and restores initial order', async (label, ascending) => {
    await open()
    expect(names()).toEqual(['Beta', 'Gamma', 'Alpha'])
    const header = wrapper.findAll('thead th').find((cell) => cell.text() === label)
    expect(header).toBeDefined()
    await header.trigger('click')
    expect(names()).toEqual(ascending)
    await header.trigger('click')
    expect(names()).toEqual([...ascending].reverse())
    await header.trigger('click')
    expect(names()).toEqual(['Beta', 'Gamma', 'Alpha'])
    expect(api.getSkills).toHaveBeenCalledTimes(1)
  })
})
